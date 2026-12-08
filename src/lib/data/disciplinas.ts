import "server-only";
import { supabaseConfigurado } from "@/lib/env";
import { usuarioAtual } from "@/lib/supabase/server";
import { indiceDeCor } from "./painel";

export interface OpcaoDisciplina {
  id: string;
  nome: string;
  cor: number;
  topicos: { id: string; titulo: string }[];
}

/** Disciplinas do edital ativo, com os tópicos em ordem (para selects de disciplina e tópico). */
export async function carregarDisciplinasComTopicos(): Promise<OpcaoDisciplina[]> {
  if (!supabaseConfigurado()) return DISCIPLINAS_DEMO;
  const { supabase, user } = await usuarioAtual();
  if (!user) return [];
  const [{ data: ativo }, { data: editais }] = await Promise.all([
    supabase.from("cronogramas").select("edital_id").eq("ativo", true).maybeSingle(),
    supabase.from("editais").select("id").order("created_at", { ascending: false }).limit(1),
  ]);
  const editalId = ativo?.edital_id ?? editais?.[0]?.id;
  const [{ data: todas }, discs, tops] = await Promise.all([
    supabase.from("disciplinas").select("id, nome, cor").order("nome"),
    editalId
      ? supabase.from("edital_disciplinas").select("disciplina_id, ordem").eq("edital_id", editalId).order("ordem")
      : Promise.resolve({ data: [] as { disciplina_id: string; ordem: number }[] }),
    editalId
      ? supabase.from("topicos_ementa").select("id, disciplina_id, parent_id, titulo, ordem").eq("edital_id", editalId).order("ordem")
      : Promise.resolve({ data: [] as { id: string; disciplina_id: string; parent_id: string | null; titulo: string; ordem: number }[] }),
  ]);
  const ordem = new Map((discs.data ?? []).map((d, i) => [d.disciplina_id, i]));
  const topicos = tops.data ?? [];
  const porId = new Map(topicos.map((t) => [t.id, t]));
  return (todas ?? [])
    .filter((d) => !editalId || ordem.has(d.id))
    .sort((a, b) => (ordem.get(a.id) ?? 999) - (ordem.get(b.id) ?? 999) || a.nome.localeCompare(b.nome))
    .map((d, i) => ({
      id: d.id,
      nome: d.nome,
      cor: indiceDeCor(d.cor, ordem.get(d.id) ?? i),
      topicos: topicos
        .filter((t) => t.disciplina_id === d.id)
        .sort((a, b) => {
          const oa = a.parent_id ? (porId.get(a.parent_id)?.ordem ?? 0) * 1000 + a.ordem : a.ordem * 1000;
          const ob = b.parent_id ? (porId.get(b.parent_id)?.ordem ?? 0) * 1000 + b.ordem : b.ordem * 1000;
          return oa - ob;
        })
        .map((t) => ({ id: t.id, titulo: t.parent_id ? `${porId.get(t.parent_id)?.titulo ?? ""} › ${t.titulo}` : t.titulo })),
    }));
}

const DISCIPLINAS_DEMO: OpcaoDisciplina[] = [
  { id: "d-ti", nome: "Tecnologia da Informação", cor: 1, topicos: [{ id: "t-scrum", titulo: "Métodos Ágeis" }] },
  { id: "d-adm", nome: "Direito Administrativo", cor: 3, topicos: [{ id: "t-9784", titulo: "Processo administrativo (Lei 9.784/1999)" }] },
];
