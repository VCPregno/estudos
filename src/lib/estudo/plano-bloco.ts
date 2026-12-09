/**
 * O que fazer num bloco de teoria, conforme o tempo que o Meu Dia deu para ele.
 *
 * - Bloco curto (< 40 min) num tópico novo não cabe vídeo e questões juntos:
 *   - Português: direto às questões (interpretação se aprende fazendo);
 *   - demais matérias: só o vídeo hoje, sem marcar a teoria; o tópico volta
 *     no próximo turno da matéria e aí entram as questões.
 * - Vídeo já visto: resumo rápido e questões.
 * - Bloco de 40 min ou mais: cabe tudo.
 */

export const BLOCO_CURTO_MIN = 40;
/** minutos de uma aula do Gran em 1,5x/2x */
export const MINUTOS_VIDEO = 20;

export type ModoBloco =
  | "so-video" // bloco curto, tópico novo: vídeo hoje, questões na próxima
  | "direto-questoes" // bloco curto em Português
  | "resumo-e-questoes" // vídeo já visto (ou bloco curto sem vídeo útil)
  | "completo"; // bloco longo

export interface PlanoBloco {
  modo: ModoBloco;
  minutos: number;
  /** minutos que sobram para questões */
  minutosQuestoes: number;
  /** meta de questões para o bloco; 0 = questões ficam para a próxima vez */
  questoes: number;
  /** minutos por questão usados no cálculo */
  porQuestao: number;
}

export function minutosPorQuestao(disciplina: string) {
  return disciplina === "Língua Portuguesa" ? 2 : 1.5;
}

export function planejarBloco(p: {
  minutos: number;
  disciplina: string;
  videoVisto: boolean;
  temAulaNoCurso: boolean;
}): PlanoBloco {
  const porQuestao = minutosPorQuestao(p.disciplina);
  const portugues = p.disciplina === "Língua Portuguesa";
  const curto = p.minutos < BLOCO_CURTO_MIN;
  const m = Math.max(0, Math.round(p.minutos));

  let modo: ModoBloco;
  let minutosQuestoes: number;
  if (curto && portugues) {
    modo = "direto-questoes";
    minutosQuestoes = m;
  } else if (curto && !p.videoVisto && p.temAulaNoCurso) {
    modo = "so-video";
    minutosQuestoes = 0;
  } else if (curto) {
    modo = "resumo-e-questoes";
    minutosQuestoes = Math.max(m - 5, 0);
  } else {
    modo = "completo";
    // vídeo (se ainda não viu) + resumo 10 + lei seca 10; o resto é questão
    const antes =
      (p.videoVisto || portugues ? 0 : MINUTOS_VIDEO) +
      10 +
      (portugues ? 0 : 10);
    minutosQuestoes = Math.max(m - antes, 15);
  }

  const questoes =
    minutosQuestoes === 0
      ? 0
      : Math.max(5, Math.floor(minutosQuestoes / porQuestao));
  return { modo, minutos: m, minutosQuestoes, questoes, porQuestao };
}

/** Lê o ?min= da URL; null se ausente ou absurdo. */
export function lerMinutos(v: string | string[] | undefined): number | null {
  const s = Array.isArray(v) ? v[0] : v;
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) && n >= 5 && n <= 600 ? Math.round(n) : null;
}
