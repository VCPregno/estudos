/**
 * Sugestão de filtro para bancos de questões (Gran Questões e outros). Os
 * bancos têm a própria árvore de assuntos, que não bate com o texto do edital;
 * aqui sai só o núcleo do tópico, para procurar o assunto mais parecido.
 */

/** Nome da disciplina no Gran Questões, quando difere do edital. */
const DISCIPLINA_NOS_BANCOS: Record<string, string> = {
  "Matemática e Raciocínio Lógico": "Matemática ou Raciocínio Lógico",
  Atualidades: "Atualidades e Conhecimentos Gerais",
  "Legislação Especial": "qualquer uma (busque pela palavra-chave)",
};

export function disciplinaNosBancos(disciplina: string) {
  return DISCIPLINA_NOS_BANCOS[disciplina] ?? disciplina;
}

export function assuntoParaBusca(titulo: string, disciplina = ""): string {
  if (/^Tomo\s+I\b/i.test(titulo)) return "Normas da Corregedoria (NSCGJ)";
  if (disciplina === "Atualidades" && !/Lei|Estatuto/i.test(titulo))
    return "Atualidades";
  if (/interpreta[çc][ãa]o/i.test(titulo) && /texto/i.test(titulo))
    return "Interpretação de textos";
  // "Artigos 1º a 13 ... da Lei n.º 13.146/2015 – Estatuto da Pessoa com Deficiência, ..."
  const nomeDepoisDoTraco = titulo.match(/^Artigos?\b.*?[–—-]\s*([^,.(]+)/);
  if (nomeDepoisDoTraco) return nomeDepoisDoTraco[1].trim();

  let t = titulo.replace(/\s*\([^)]*\)\s*\.?$/, "").trim();
  if (t.includes(":")) t = t.split(":")[0];
  else if (t.length > 45 && t.includes(",")) t = t.split(",")[0];
  return t.replace(/\.$/, "").trim();
}
