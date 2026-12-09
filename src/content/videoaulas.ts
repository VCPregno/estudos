/**
 * Videoaula de cada tópico. Primeiro o curso grátis do Gran para Oficial de
 * Justiça do TJ-SP (aulas conferidas na área do aluno em 09/12/2026; o acesso
 * grátis vale 31 dias a partir da inscrição, até ~09/01/2027). Quando o curso
 * não tem aula do tópico, sai uma busca no YouTube com o professor que o Gran
 * usa para a matéria, para você ver o mesmo rosto do começo ao fim.
 */

export const CURSO_GRAN_URL =
  "https://www.grancursosonline.com.br/aluno/curso/s/curso-gratuito-tj-sp-tribunal-de-justica-do-estado-de-sao-paulo-oficial-de-justica?c=nNZ6SGRkXc0%3D";

export interface Aula {
  n: number;
  titulo: string;
  /** "mm:ss" ou "h:mm:ss" */
  duracao: string;
}

export interface AulasNoCurso {
  /** disciplina e tópico como aparecem no curso, para achar lá */
  disciplina: string;
  topico: string;
  professor: string;
  aulas: Aula[];
  /** o curso cobre só parte do tópico do edital */
  parcial?: boolean;
}

const a = (n: number, titulo: string, duracao: string): Aula => ({
  n,
  titulo,
  duracao,
});

/** Chave: título do tópico sem a referência entre parênteses do fim. */
const TABELA: Record<string, AulasNoCurso> = {
  // Língua Portuguesa
  "Análise, compreensão e interpretação de diversos tipos de textos verbais, não verbais, literários e não literários.":
    {
      disciplina: "Língua Portuguesa",
      topico: "Tópico 1 – Compreensão e Interpretação de Texto",
      professor: "Vânia Araújo",
      aulas: [
        a(3, "Elementos de comunicação", "31:31"),
        a(4, "Elementos de comunicação II", "29:09"),
      ],
      parcial: true,
    },
  "Ponto de vista do autor.": {
    disciplina: "Língua Portuguesa",
    topico: "Tópico 1 – Compreensão e Interpretação de Texto",
    professor: "Vânia Araújo",
    aulas: [
      a(1, "Citação do discurso alheio (citação direta, indireta)", "35:02"),
      a(2, "Modalização discursiva", "31:32"),
    ],
  },
  "Classes de palavras: emprego e sentido que imprimem às relações que estabelecem: substantivo, adjetivo, artigo, numeral, pronome, verbo, advérbio, preposição e conjunção.":
    {
      disciplina: "Língua Portuguesa",
      topico: "Tópico 2 – Gramática",
      professor: "Claiton Natal",
      aulas: [
        a(1, "Funcionamento da Gramática (Introdução)", "29:07"),
        a(2, "Classes de Palavras I (Área dos Nomes)", "31:12"),
        a(3, "Classes de Palavras II (Área dos Verbos)", "28:40"),
        a(4, "Classes de Palavras III", "29:04"),
        a(5, "Classes de Palavras IV", "25:25"),
        a(6, "Classes de Palavras V", "32:06"),
      ],
    },
  // Direito Penal
  Homicídio: {
    disciplina: "Direito Penal",
    topico: "Tópico 1 – 121; 129; 150; 154",
    professor: "Érico Palazzo",
    aulas: [
      a(1, "Art. 121 - Homicídio", "27:50"),
      a(2, "Art. 121 - Homicídio II", "32:21"),
      a(3, "Art. 121 - Homicídio III", "30:24"),
      a(4, "Art. 121 - Homicídio IV", "31:47"),
      a(5, "Art. 121 - Homicídio V", "20:19"),
    ],
  },
  "Lesão corporal": {
    disciplina: "Direito Penal",
    topico: "Tópico 1 – 121; 129; 150; 154",
    professor: "Érico Palazzo",
    aulas: [a(6, "Art. 129 - Lesão Corporal", "27:11")],
  },
  "Falsificação de papéis públicos e falsidade documental": {
    disciplina: "Direito Penal",
    topico: "Tópico 2 – 293 a 305; 307; 308; 311-A",
    professor: "Érico Palazzo",
    aulas: [
      a(1, "Crimes Contra a Fé Pública - Arts. 293 a 295", "26:24"),
      a(2, "Crimes Contra a Fé Pública - Arts. 296 e 297", "28:13"),
      a(3, "Crimes Contra a Fé Pública - Arts. 297 e 298", "25:03"),
      a(4, "Art. 299 – Falsidade Ideológica", "39:05"),
    ],
    parcial: true,
  },
  "Crimes de funcionário público contra a administração: peculato, concussão, corrupção passiva, prevaricação e conceito de funcionário":
    {
      disciplina: "Direito Penal",
      topico: "Tópico 3 – 312 a 317; 319 a 333; …",
      professor: "Érico Palazzo",
      aulas: [
        a(
          1,
          "Crimes Contra Administração Pública - Introdução e Art. 327",
          "37:23",
        ),
        a(2, "Peculato - Art. 312", "26:22"),
        a(3, "Peculato - Art. 312 II e 313", "35:41"),
        a(
          4,
          "Crimes Contra Administração Pública - Art. 313-A a Art. 315",
          "34:05",
        ),
        a(5, "Concussão - Art. 316", "30:51"),
        a(6, "Corrupção Passiva - Art. 317", "33:27"),
        a(7, "Prevaricação - Art. 319 e 319-A", "26:57"),
      ],
    },
  // Direito Processual Civil
  "Normas fundamentais do processo civil": {
    disciplina: "Direito Processual Civil",
    topico: "Tópico 1 – Código de Processo Civil",
    professor: "Lídia Marangon",
    aulas: [
      a(1, "Direito Processual Civil - Apresentação", "4:49"),
      a(
        2,
        "Direito Processual Civil Contemporâneo e Normas Fundamentais do Processo Civil",
        "40:46",
      ),
      a(3, "Normas Fundamentais do Processo Civil II", "33:58"),
      a(4, "Normas Fundamentais do Processo Civil III", "31:50"),
      a(5, "Aplicação das Normas Processuais", "31:27"),
    ],
  },
  "Jurisdição, ação, limites da jurisdição nacional e cooperação internacional":
    {
      disciplina: "Direito Processual Civil",
      topico: "Tópico 1 – Código de Processo Civil",
      professor: "Lídia Marangon",
      aulas: [a(6, "Jurisdição", "35:47")],
      parcial: true,
    },
  // Direito Constitucional
  "Princípios fundamentais": {
    disciplina: "Direito Constitucional",
    topico: "Tópico 1 – Constituição Federal",
    professor: "Aragonê Fernandes",
    aulas: [
      a(1, "Princípios Fundamentais", "34:25"),
      a(2, "Princípios Fundamentais II", "42:42"),
    ],
  },
  "Direitos e deveres individuais e coletivos, remédios constitucionais": {
    disciplina: "Direito Constitucional",
    topico: "Tópico 1 – Constituição Federal",
    professor: "Aragonê Fernandes",
    aulas: [
      a(3, "Teoria Geral dos Direitos Fundamentais", "29:36"),
      a(4, "Teoria Geral dos Direitos Fundamentais II", "24:44"),
      a(5, "Direitos e Deveres Individuais e Coletivos", "29:05"),
      a(6, "Direitos e Deveres Individuais e Coletivos II", "20:08"),
    ],
    parcial: true,
  },
  // Direito Administrativo
  "Estatuto dos Funcionários Públicos de SP: conceitos, cargos e provimento": {
    disciplina: "Direito Administrativo",
    topico: "Tópico 1 – Estatuto dos Funcionários Públicos (Lei 10.261/68)",
    professor: "Marcos Girão",
    aulas: [
      a(1, "Estatuto dos Funcionários Públicos Civis de SP", "37:06"),
      a(2, "Estatuto dos Funcionários Públicos Civis de SP II", "31:31"),
    ],
  },
  "Estatuto de SP: posse, exercício e demais artigos do edital": {
    disciplina: "Direito Administrativo",
    topico: "Tópico 1 – Estatuto dos Funcionários Públicos (Lei 10.261/68)",
    professor: "Marcos Girão",
    aulas: [
      a(1, "Estatuto dos Funcionários Públicos Civis de SP", "37:06"),
      a(2, "Estatuto dos Funcionários Públicos Civis de SP II", "31:31"),
    ],
  },
  "Estatuto de SP: deveres, proibições e penalidades": {
    disciplina: "Direito Administrativo",
    topico: "Tópico 1 – Estatuto dos Funcionários Públicos (Lei 10.261/68)",
    professor: "Marcos Girão",
    aulas: [a(2, "Estatuto dos Funcionários Públicos Civis de SP II", "31:31")],
  },
  "Improbidade administrativa: enriquecimento ilícito e declaração de bens": {
    disciplina: "Direito Administrativo",
    topico: "Tópico 2 – Lei de Improbidade Administrativa",
    professor: "Vandré Amorim",
    aulas: [a(1, "Lei 8.429/92 – artigos 9º e 13", "36:38")],
  },
  // Direito Civil
  Mandato: {
    disciplina: "Direito Civil",
    topico: "Tópico 1 – 653 a 666",
    professor: "Dicler Ferreira",
    aulas: [
      a(1, "Contrato de Mandato", "32:08"),
      a(2, "Contrato de Mandato II", "29:20"),
      a(3, "Contrato de Mandato III", "29:38"),
    ],
  },
  "Posse: conceito e classificação": {
    disciplina: "Direito Civil",
    topico: "Tópico 2 – 1.196 a 1.203",
    professor: "Dicler Ferreira",
    aulas: [
      a(1, "Introdução ao Direito das Coisas", "36:35"),
      a(2, "Posse", "42:44"),
      a(3, "Posse II", "45:49"),
      a(4, "Posse III", "35:59"),
      a(5, "Posse IV", "36:29"),
    ],
  },
  "Tutela, curatela e responsabilidade da herança pelas dívidas": {
    disciplina: "Direito Civil",
    topico: "Tópico 3 – 1.997",
    professor: "Dicler Ferreira",
    aulas: [
      a(1, "Direito das Sucessões - Inventário e Partilha", "33:42"),
      a(2, "Direito das Sucessões - Inventário e Partilha II", "29:31"),
    ],
    parcial: true,
  },
  // Legislação Especial
  "Lei n.º 6.830/1980": {
    disciplina: "Legislação Especial",
    topico: "Tópico 1 – Lei n.º 6.830/1980",
    professor: "Weslei Machado",
    aulas: [
      a(1, "Lei nº 6.830/1980 (arts. 1º; 2º; 7º; 8º; 11; 37)", "17:35"),
      a(2, "Lei nº 6.830/1980 (parte 2)", "18:11"),
      a(3, "Lei nº 6.830/1980 (parte 3)", "18:34"),
    ],
  },
  "Resolução n.º 354/2020 do Conselho Nacional de Justiça": {
    disciplina: "Legislação Especial",
    topico: "Tópico 1 – Lei n.º 6.830/1980",
    professor: "Weslei Machado",
    aulas: [a(4, "Resolução nº 354/2020 do CNJ (arts. 1º, 8º a 10)", "14:39")],
  },
  "Lei n.º 11.608, de 29/12/2003": {
    disciplina: "Legislação Especial",
    topico: "Tópico 1 – Lei n.º 6.830/1980",
    professor: "Weslei Machado",
    aulas: [
      a(5, "Lei nº 11.608, de 29/12/2003", "32:30"),
      a(6, "Lei nº 11.608, de 29/12/2003 (parte 2)", "19:36"),
    ],
  },
  // Matemática e Raciocínio Lógico
  "Razão e proporção.": {
    disciplina: "Matemática e Raciocínio Lógico",
    topico: "Tópico 1 – Razão e proporção",
    professor: "Marcelo Leite",
    aulas: [
      a(1, "Razão e Proporção - Teoria", "27:26"),
      a(2, "Razão e Proporção - Questões", "30:13"),
      a(3, "Divisão Proporcional - Teoria", "31:47"),
      a(4, "Divisão Proporcional - Questões", "30:33"),
    ],
  },
  "Regra de três simples e composta.": {
    disciplina: "Matemática e Raciocínio Lógico",
    topico: "Tópico 2 – Regra de três simples e composta",
    professor: "Marcelo Leite",
    aulas: [
      a(1, "Regra de Três Simples", "25:19"),
      a(2, "Regra de Três Composta", "28:59"),
    ],
  },
  "Média aritmética simples e ponderada.": {
    disciplina: "Matemática e Raciocínio Lógico",
    topico: "Tópico 3 – Média aritmética simples e ponderada",
    professor: "Marcelo Leite",
    aulas: [
      a(1, "Média Aritmética Simples e Ponderada", "27:49"),
      a(2, "Média Aritmética - Questões de Concursos", "33:56"),
    ],
  },
  "Relação entre grandezas: tabelas e gráficos.": {
    disciplina: "Matemática e Raciocínio Lógico",
    topico: "Tópico 4 – Relação entre grandezas: tabelas e gráficos",
    professor: "Marcelo Leite",
    aulas: [
      a(1, "Gráficos e Tabelas - Teoria", "22:47"),
      a(2, "Gráficos e Tabelas - Questões de Concursos", "26:21"),
    ],
  },
  // Atualidades
  "Questões relacionadas a fatos políticos, econômicos, sociais e culturais, nacionais e internacionais, divulgados a partir do 1º semestre de 2026 na mídia local e/ou nacional":
    {
      disciplina: "Atualidades",
      topico: "Tópico 1 – Fatos a partir do 1º semestre de 2026",
      professor: "Rebecca Guimarães",
      aulas: [
        a(1, "Meios de Transportes", "36:18"),
        a(2, "Meios de Transportes II", "34:28"),
        a(3, "Fontes de Energia", "32:13"),
        a(4, "Fontes de Energia II", "30:37"),
      ],
      parcial: true,
    },
  // Informática
  "MS-Windows 10 ou superior": {
    disciplina: "Informática",
    topico: "Tópico 1 – MS-Windows 10 ou superior",
    professor: "Fabricio Melo",
    aulas: [
      a(1, "Windows 11", "28:02"),
      a(2, "Windows 11 II", "27:04"),
      a(3, "Windows 11 III", "30:18"),
    ],
  },
  "MS-Teams": {
    disciplina: "Informática",
    topico: "Tópico 2 – MS-Teams",
    professor: "Fabricio Melo",
    aulas: [
      a(1, "Microsoft Teams", "31:49"),
      a(2, "Microsoft Teams II", "34:16"),
      a(3, "Microsoft Teams III", "16:27"),
    ],
  },
};

/**
 * Professor de cada matéria no Gran (curso grátis; Processo Penal, que não está
 * no grátis, é a professora do curso pago). Usado na busca do YouTube.
 */
const PROFESSOR: Record<string, string> = {
  "Direito Penal": "Érico Palazzo",
  "Direito Processual Penal": "Geilza Diniz",
  "Direito Processual Civil": "Lídia Marangon",
  "Direito Constitucional": "Aragonê Fernandes",
  "Direito Administrativo": "Marcos Girão",
  "Direito Civil": "Dicler Ferreira",
  "Matemática e Raciocínio Lógico": "Marcelo Leite",
  Informática: "Fabricio Melo",
};

/** Português: interpretação e sentido com a Vânia; gramática com o Claiton. */
function professorDePortugues(titulo: string) {
  return /texto|inferên|ponto de vista|significa|sinônim|sentido|coesão/i.test(
    titulo,
  )
    ? "Vânia Araújo"
    : "Claiton Natal";
}

function normalizar(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function semReferencia(titulo: string) {
  return titulo.replace(/\s*\([^()]*\)\s*$/, "");
}

const INDICE = new Map(
  Object.entries(TABELA).map(([k, v]) => [normalizar(k), v]),
);

function buscar(titulo: string) {
  return (
    INDICE.get(normalizar(semReferencia(titulo))) ??
    INDICE.get(normalizar(titulo)) ??
    null
  );
}

/** Aulas do curso grátis do Gran para o tópico; subtópico sem entrada usa o pai. */
export function aulasNoCurso(
  titulo: string,
  pai?: string | null,
): AulasNoCurso | null {
  return buscar(titulo) ?? (pai ? buscar(pai) : null);
}

/** Soma das durações, arredondada em minutos. */
export function minutosTotais(aulas: Aula[]): number {
  const s = aulas.reduce((acc, { duracao }) => {
    const p = duracao.split(":").map(Number);
    const seg = p.reduce((t, x) => t * 60 + x, 0);
    return acc + seg;
  }, 0);
  return Math.round(s / 60);
}

export interface BuscaVideo {
  rotulo: string;
  url: string;
}

const YT = "https://www.youtube.com/results?search_query=";

/**
 * Buscas no YouTube: primeiro com o professor da matéria (mesmo rosto do curso),
 * depois uma geral voltada ao TJ-SP/Vunesp, caso o professor não tenha vídeo.
 */
export function buscasNoYoutube(
  assunto: string,
  disciplina: string,
  titulo: string,
): BuscaVideo[] {
  const prof =
    disciplina === "Língua Portuguesa"
      ? professorDePortugues(titulo)
      : PROFESSOR[disciplina];
  const termos: string[] = [];
  if (prof) termos.push(`${assunto} ${prof}`);
  termos.push(`${assunto} TJSP Vunesp`);
  return termos.map((t) => ({
    rotulo: t,
    url: YT + encodeURIComponent(t),
  }));
}
