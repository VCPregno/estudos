/**
 * Resumos esquematizados por tópico, escritos uma vez e guardados no código
 * (não dependem da IA na hora de estudar). Cada um bate com o título do tópico
 * na ementa; o texto aceita **negrito**.
 */
import { DIREITO_CIVIL } from "./direito-civil";
import { DIREITO_CONSTITUCIONAL_ADMINISTRATIVO } from "./direito-constitucional-administrativo";
import { DIREITO_PENAL } from "./direito-penal";
import { LEGISLACAO_ESPECIAL } from "./legislacao-especial";
import { LINGUA_PORTUGUESA } from "./lingua-portuguesa";
import { PROCESSO_CIVIL } from "./processo-civil";
import { PROCESSO_PENAL } from "./processo-penal";

export interface BlocoResumo {
  titulo: string;
  itens: string[];
}

export interface Resumo {
  /** título do tópico na ementa (comparado sem acentos, caixa e pontuação) */
  topico: string;
  /** a ideia central em uma ou duas frases */
  ideia: string;
  blocos: BlocoResumo[];
  /** o que a Vunesp costuma trocar nas alternativas */
  pegadinhas: string[];
}

export const RESUMOS: readonly Resumo[] = [
  ...PROCESSO_CIVIL,
  ...PROCESSO_PENAL,
  ...DIREITO_PENAL,
  ...DIREITO_CIVIL,
  ...DIREITO_CONSTITUCIONAL_ADMINISTRATIVO,
  ...LEGISLACAO_ESPECIAL,
  ...LINGUA_PORTUGUESA,
];

export function normalizarTitulo(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const PORTITULO = new Map(RESUMOS.map((r) => [normalizarTitulo(r.topico), r]));

export function resumoDoTopico(titulo: string): Resumo | null {
  const n = normalizarTitulo(titulo);
  return PORTITULO.get(n) ?? RESUMOS.find((r) => n.startsWith(normalizarTitulo(r.topico).slice(0, 45))) ?? null;
}
