/** Sessões que só registram questões feitas fora do app (Gran Questões etc.) guardam "qexterno:feitas:certas" em notas. */
export const MARCA_QUESTOES_EXTERNAS = "qexterno";

export function notaQuestoesExternas(feitas: number, certas: number) {
  return `${MARCA_QUESTOES_EXTERNAS}:${feitas}:${certas}`;
}

export function lerQuestoesExternas(notas: string | null | undefined): { feitas: number; certas: number } | null {
  const m = notas?.match(/^qexterno:(\d+):(\d+)$/);
  return m ? { feitas: Number(m[1]), certas: Number(m[2]) } : null;
}

/** Sessão "livre" de 0 s que só marca que o vídeo do tópico já foi visto. */
export const NOTA_VIDEO_VISTO = "video:visto";
