"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { hojeEmSaoPaulo, montarFilaTeoria, registrarEstudoNoCiclo } from "@/lib/ciclo";
import { carregarCicloAtivo } from "@/lib/data/dashboard";
import { supabaseConfigurado } from "@/lib/env";
import { NOTA_VIDEO_VISTO, notaQuestoesExternas } from "@/lib/questoes/externas";
import { usuarioAtual } from "@/lib/supabase/server";

const SessaoSchema = z.object({
  inicio: z.iso.datetime(),
  fim: z.iso.datetime(),
  segundosLiquidos: z.number().int().min(0).max(24 * 3600),
  pausas: z.number().int().min(0),
  contexto: z.object({
    tipo: z.enum(["teoria", "questoes", "flashcards", "revisao", "lei_seca", "livre"]),
    rotulo: z.string(),
    disciplinaId: z.string().optional(),
    topicoId: z.string().optional(),
    revisaoId: z.string().nullable().optional(),
    turno: z.number().int().optional(),
    minutosPlanejados: z.number().optional(),
    cronogramaItemId: z.string().optional(),
  }),
});

export type ResultadoSalvarSessao =
  | { ok: true; demo: boolean; conquistas: { titulo: string; descricao: string }[] }
  | { ok: false; erro: string };

/** Sessões com menos de 1 minuto líquido não são gravadas. */
const MINIMO_SEGUNDOS = 60;

export async function salvarSessao(dados: unknown): Promise<ResultadoSalvarSessao> {
  const parsed = SessaoSchema.safeParse(dados);
  if (!parsed.success) return { ok: false, erro: "Dados da sessão inválidos." };
  const s = parsed.data;

  if (s.segundosLiquidos < MINIMO_SEGUNDOS) return { ok: true, demo: false, conquistas: [] };
  if (!supabaseConfigurado()) return { ok: true, demo: true, conquistas: [] };

  const { supabase, user } = await usuarioAtual();
  if (!user) return { ok: false, erro: "Sessão expirada. Entre de novo para salvar." };

  const uuid = z.uuid();
  const disciplinaId = uuid.safeParse(s.contexto.disciplinaId).success ? s.contexto.disciplinaId : null;
  const topicoId = uuid.safeParse(s.contexto.topicoId).success ? s.contexto.topicoId : null;
  const cronogramaItemId = uuid.safeParse(s.contexto.cronogramaItemId).success ? s.contexto.cronogramaItemId : null;

  // O ciclo é lido ANTES de gravar a sessão: o trigger soma minutos ao tópico,
  // e o avanço precisa da fila como estava quando o bloco foi planejado.
  const ciclo = s.contexto.tipo === "teoria" && s.contexto.turno !== undefined ? await carregarCicloAtivo(supabase) : null;

  const { error } = await supabase.from("sessoes_estudo").insert({
    tipo: s.contexto.tipo,
    disciplina_id: disciplinaId,
    topico_id: topicoId,
    cronograma_item_id: cronogramaItemId,
    inicio: s.inicio,
    fim: s.fim,
    segundos_liquidos: s.segundosLiquidos,
    pausas: s.pausas,
    notas: s.contexto.rotulo,
  });
  if (error) return { ok: false, erro: `Não deu para salvar a sessão: ${error.message}` };

  if (ciclo && s.contexto.turno !== undefined) {
    const fila = montarFilaTeoria(ciclo.disciplinas, ciclo.topicos, ciclo.config, ciclo.estado);
    const novo = registrarEstudoNoCiclo(ciclo.estado, { turno: s.contexto.turno, minutos: Math.round(s.segundosLiquidos / 60) }, fila);
    if (novo !== ciclo.estado) {
      await supabase
        .from("cronogramas")
        .update({ posicao_ciclo: novo.posicao, minutos_no_turno: novo.minutosNoTurno })
        .eq("id", ciclo.cronogramaId);
    }
  }

  if (cronogramaItemId) {
    await supabase
      .from("cronograma_itens")
      .update({ status: "concluido", minutos_realizados: Math.round(s.segundosLiquidos / 60), concluido_em: s.fim })
      .eq("id", cronogramaItemId);
  }

  if (s.contexto.tipo === "revisao" && s.contexto.revisaoId && uuid.safeParse(s.contexto.revisaoId).success) {
    await supabase.from("revisoes_programadas").update({ status: "feita" }).eq("id", s.contexto.revisaoId);
    // a agenda junta as revisões vencidas do mesmo tópico numa só; feita esta, as outras também estão
    if (s.contexto.topicoId && uuid.safeParse(s.contexto.topicoId).success) {
      await supabase
        .from("revisoes_programadas")
        .update({ status: "feita" })
        .eq("topico_id", s.contexto.topicoId)
        .eq("status", "pendente")
        .lt("data_alvo", hojeEmSaoPaulo());
    }
  }

  const { data: novas } = await supabase.rpc("verificar_conquistas");
  refresh();
  return {
    ok: true,
    demo: false,
    conquistas: ((novas ?? []) as { titulo: string; descricao: string }[]).map(({ titulo, descricao }) => ({ titulo, descricao })),
  };
}

/** Marca a teoria de um tópico como concluída (o banco agenda as revisões). */
export async function concluirTeoria(topicoId: string): Promise<{ ok: boolean; erro?: string }> {
  if (!supabaseConfigurado()) return { ok: true };
  const { supabase, user } = await usuarioAtual();
  if (!user) return { ok: false, erro: "Sessão expirada." };
  const { error } = await supabase.from("topicos_ementa").update({ teoria_concluida: true }).eq("id", topicoId);
  if (error) return { ok: false, erro: error.message };
  refresh();
  return { ok: true };
}

const QuestoesExternasSchema = z
  .object({
    topicoId: z.uuid(),
    disciplinaId: z.uuid(),
    feitas: z.number().int().min(1).max(500),
    certas: z.number().int().min(0).max(500),
  })
  .refine((v) => v.certas <= v.feitas, { message: "Acertos maiores que o total." });

/**
 * Questões resolvidas fora do app: entram no progresso do dia (gráfico de
 * acertos, questões da semana) e ficam ligadas ao tópico para o aproveitamento.
 */
export async function registrarQuestoesExternas(dados: unknown): Promise<{ ok: true } | { ok: false; erro: string }> {
  const parsed = QuestoesExternasSchema.safeParse(dados);
  if (!parsed.success) return { ok: false, erro: parsed.error.issues[0]?.message ?? "Números inválidos." };
  if (!supabaseConfigurado()) return { ok: false, erro: "Precisa do Supabase configurado." };
  const { supabase, user } = await usuarioAtual();
  if (!user) return { ok: false, erro: "Sessão expirada. Entre de novo." };
  const { topicoId, disciplinaId, feitas, certas } = parsed.data;

  const agora = new Date().toISOString();
  const { error } = await supabase.from("sessoes_estudo").insert({
    tipo: "questoes",
    disciplina_id: disciplinaId,
    topico_id: topicoId,
    inicio: agora,
    fim: agora,
    segundos_liquidos: 0,
    notas: notaQuestoesExternas(feitas, certas),
  });
  if (error) return { ok: false, erro: `Não deu para registrar: ${error.message}` };
  const { error: e2 } = await supabase.rpc("somar_progresso", {
    p_user: user.id,
    p_dia: hojeEmSaoPaulo(),
    p_questoes: feitas,
    p_certas: certas,
  });
  if (e2) return { ok: false, erro: `Registrado no tópico, mas não no gráfico do dia: ${e2.message}` };
  refresh();
  return { ok: true };
}

const VideoVistoSchema = z.object({
  topicoId: z.uuid(),
  disciplinaId: z.uuid(),
  visto: z.boolean(),
});

/** Marca (ou desmarca) que o vídeo do tópico já foi visto, para a página abrir no passo certo quando ele voltar. */
export async function marcarVideoVisto(dados: unknown): Promise<{ ok: true } | { ok: false; erro: string }> {
  const parsed = VideoVistoSchema.safeParse(dados);
  if (!parsed.success) return { ok: false, erro: "Dados inválidos." };
  if (!supabaseConfigurado()) return { ok: false, erro: "Precisa do Supabase configurado." };
  const { supabase, user } = await usuarioAtual();
  if (!user) return { ok: false, erro: "Sessão expirada. Entre de novo." };
  const { topicoId, disciplinaId, visto } = parsed.data;

  if (visto) {
    const agora = new Date().toISOString();
    const { error } = await supabase.from("sessoes_estudo").insert({
      tipo: "livre",
      disciplina_id: disciplinaId,
      topico_id: topicoId,
      inicio: agora,
      fim: agora,
      segundos_liquidos: 0,
      notas: NOTA_VIDEO_VISTO,
    });
    if (error) return { ok: false, erro: `Não deu para salvar: ${error.message}` };
  } else {
    const { error } = await supabase
      .from("sessoes_estudo")
      .delete()
      .eq("topico_id", topicoId)
      .eq("tipo", "livre")
      .eq("notas", NOTA_VIDEO_VISTO);
    if (error) return { ok: false, erro: `Não deu para salvar: ${error.message}` };
  }
  return { ok: true };
}
