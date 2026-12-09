import "server-only";
import { type Resumo, resumoDoTopico } from "@/content/resumos";
import { supabaseConfigurado } from "@/lib/env";
import { type ArtigoRecortado, acharLei, lerReferencia, recortar } from "@/lib/leis/recorte";
import { lerQuestoesExternas, NOTA_VIDEO_VISTO } from "@/lib/questoes/externas";
import { usuarioAtual } from "@/lib/supabase/server";
import { indiceDeCor } from "./painel";

export interface DadosEstudar {
  topico: {
    id: string;
    titulo: string;
    pai: string | null;
    teoria: boolean;
    disciplinaId: string;
    disciplina: string;
    cor: number;
  };
  resumo: Resumo | null;
  /** lei seca do tópico; null quando o tópico não cita lei */
  leiSeca: {
    lei: { id: string; titulo: string; sigla: string | null } | null;
    artigos: ArtigoRecortado[];
    /** explica por que não há artigos (lei não cadastrada, lei inteira longa demais...) */
    aviso: string | null;
  } | null;
  questoesNoBanco: number;
  /** questões feitas fora do app (Gran Questões) e registradas neste tópico */
  questoesExternas: { feitas: number; certas: number };
  /** já marcou "Vi o vídeo" neste tópico */
  videoVisto: boolean;
}

export async function carregarEstudo(topicoId: string): Promise<DadosEstudar | null> {
  if (!supabaseConfigurado()) return null;
  const { supabase, user } = await usuarioAtual();
  if (!user) return null;

  const { data: t } = await supabase
    .from("topicos_ementa")
    .select("id, titulo, parent_id, teoria_concluida, disciplina_id, disciplinas(nome, cor)")
    .eq("id", topicoId)
    .maybeSingle();
  if (!t) return null;

  const disc = (Array.isArray(t.disciplinas) ? t.disciplinas[0] : t.disciplinas) as { nome: string; cor: string | null } | null;
  const [{ data: pai }, { data: leis }, { count }, { data: externas }, { count: videos }] = await Promise.all([
    t.parent_id
      ? supabase.from("topicos_ementa").select("titulo").eq("id", t.parent_id).maybeSingle()
      : Promise.resolve({ data: null as { titulo: string } | null }),
    supabase.from("leis").select("id, titulo, sigla"),
    supabase.from("questoes").select("id", { count: "exact", head: true }).eq("topico_id", t.id),
    supabase.from("sessoes_estudo").select("notas").eq("topico_id", t.id).eq("tipo", "questoes").like("notas", "qexterno:%"),
    supabase
      .from("sessoes_estudo")
      .select("id", { count: "exact", head: true })
      .eq("topico_id", t.id)
      .eq("tipo", "livre")
      .eq("notas", NOTA_VIDEO_VISTO),
  ]);
  const questoesExternas = { feitas: 0, certas: 0 };
  for (const s of externas ?? []) {
    const q = lerQuestoesExternas(s.notas);
    if (q) {
      questoesExternas.feitas += q.feitas;
      questoesExternas.certas += q.certas;
    }
  }

  const tituloPai = pai?.titulo ?? null;
  let leiSeca: DadosEstudar["leiSeca"] = null;
  const ref = lerReferencia(t.titulo, tituloPai);
  if (ref) {
    const lei = acharLei(ref.lei, leis ?? []);
    if (!lei) {
      leiSeca = { lei: null, artigos: [], aviso: "A lei deste tópico ainda não está nas suas Leis secas. Adicione por lá e ela aparece aqui recortada." };
    } else {
      const { data: comTexto } = await supabase.from("leis").select("texto").eq("id", lei.id).maybeSingle();
      const artigos = comTexto ? recortar(comTexto.texto, ref.intervalos) : null;
      leiSeca = {
        lei: { id: lei.id, titulo: lei.titulo, sigla: lei.sigla },
        artigos: artigos ?? [],
        aviso:
          artigos === null
            ? "O tópico cobra a lei inteira e ela é longa demais para mostrar aqui. Abra no leitor completo."
            : artigos.length === 0
              ? "Não encontrei esses artigos no texto cadastrado. Confira no leitor completo."
              : null,
      };
    }
  }

  return {
    topico: {
      id: t.id,
      titulo: t.titulo,
      pai: tituloPai,
      teoria: t.teoria_concluida,
      disciplinaId: t.disciplina_id,
      disciplina: disc?.nome ?? "",
      cor: indiceDeCor(disc?.cor, 0),
    },
    resumo: resumoDoTopico(t.titulo),
    leiSeca,
    questoesNoBanco: count ?? 0,
    questoesExternas,
    videoVisto: (videos ?? 0) > 0,
  };
}
