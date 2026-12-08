/**
 * Tópico do edital do TJ-SP (Oficial de Justiça) → disciplina e assuntos com o
 * nome EXATO da árvore do QConcursos (conferidos no site em 08/12/2026).
 * "Pai › Filho" quando o assunto certo é um subassunto. Tópicos sem
 * equivalente conferido ficam de fora: a página cai na palavra-chave.
 */

const PP = "Direito Processual Penal";
const PE = "Direito Penal";
const PC =
  "Direito Processual Civil - Novo Código de Processo Civil - CPC 2015";
const CO = "Direito Constitucional";
const AD = "Direito Administrativo";
const CI = "Direito Civil";
const PT = "Português";

export interface AssuntoNoBanco {
  disciplina: string;
  assuntos: string[];
}

/** Chave: o título do tópico até o parêntese da referência (ou inteiro), normalizado. */
const TABELA: Record<string, AssuntoNoBanco> = {
  // Direito Processual Penal
  "Ação penal: titularidade, representação, queixa, renúncia, perdão e perempção":
    { disciplina: PP, assuntos: ["Ação Penal"] },
  "Extinção da punibilidade no processo e ação civil ex delicto": {
    disciplina: PP,
    assuntos: ["Da Ação Civil"],
  },
  "Competência pelo lugar da infração e pelo domicílio do réu": {
    disciplina: PP,
    assuntos: ["Competência no Processo Penal › Competência territorial"],
  },
  "Impedimento e suspeição de serventuários e funcionários da justiça": {
    disciplina: PP,
    assuntos: [
      "Das Questões e Processos Incidentes › Suspeição e impedimento",
      "Do juiz, do ministério público, do acusado e defensor, dos assistentes e auxiliares da justiça › Peritos, intérpretes, serventuários ou funcionários da Justiça",
    ],
  },
  "Medidas assecuratórias: sequestro de bens": {
    disciplina: PP,
    assuntos: ["Sequestro de Bens imóveis › Sequestro"],
  },
  "Prova: ônus, interrogatório e testemunhas": {
    disciplina: PP,
    assuntos: [
      "Das Provas › Ônus da prova",
      "Das Provas › Interrogatório",
      "Das Provas › Prova testemunhal",
    ],
  },
  "Busca e apreensão": {
    disciplina: PP,
    assuntos: ["Das Provas › Busca e apreensão"],
  },
  "Prisão: disposições gerais, mandado e cumprimento, medidas cautelares": {
    disciplina: PP,
    assuntos: [
      "Da Prisão e da Liberdade Provisória › Medidas cautelares pessoais: normas fundamentais, pressupostos e fundamentos",
      "Da Prisão e da Liberdade Provisória › Prisões cautelares: definição e espécies",
    ],
  },
  "Prisão em flagrante": {
    disciplina: PP,
    assuntos: ["Da Prisão e da Liberdade Provisória › Da Prisão em Flagrante"],
  },
  "Citações e intimações no processo penal": {
    disciplina: PP,
    assuntos: ["Das Citações e Intimações"],
  },
  "Resposta à acusação e júri: resposta, função do jurado e votação": {
    disciplina: PP,
    assuntos: [
      "Procedimento Penal › Procedimento comum ordinário",
      "Procedimento Penal › Procedimento especial dos crimes de competência do Tribunal do Júri",
    ],
  },
  "Crimes de responsabilidade dos funcionários públicos: procedimento": {
    disciplina: PP,
    assuntos: [
      "Procedimento Penal › Procedimento especial dos crimes praticados por servidores públicos contra a administração em geral",
    ],
  },
  Nulidades: { disciplina: PP, assuntos: ["Nulidades no Processo Penal"] },
  "Apelação e habeas corpus": {
    disciplina: PP,
    assuntos: [
      "Recursos Criminais › Apelação no Processo Penal",
      "Meios Autônomos de Impugnação › Habeas Corpus no Processo Penal",
    ],
  },
  "Juizados Especiais Criminais: disposições gerais, competência, citação e intimação":
    {
      disciplina: PP,
      assuntos: [
        "Procedimento Penal › Procedimento comum sumaríssimo - Lei nº 9.099 de 1995 - Lei dos Juizados Especiais Criminais - JECRIM",
      ],
    },

  // Direito Penal
  "Aplicação da lei penal: anterioridade, lei no tempo e no espaço, tempo e lugar do crime, contagem de prazo":
    {
      disciplina: PE,
      assuntos: [
        "Noções Fundamentais › Lei penal no tempo",
        "Noções Fundamentais › Lei penal no espaço",
      ],
    },
  "Ação penal pública e privada, representação, queixa, renúncia e perdão": {
    disciplina: PE,
    assuntos: ["Ação penal"],
  },
  "Extinção da punibilidade e prescrição": {
    disciplina: PE,
    assuntos: ["Causas de extinção da punibilidade"],
  },
  Homicídio: { disciplina: PE, assuntos: ["Crimes contra a vida › Homicídio"] },
  "Lesão corporal": { disciplina: PE, assuntos: ["Lesões corporais"] },
  "Violação de domicílio e violação do segredo profissional": {
    disciplina: PE,
    assuntos: [
      "Crimes contra a inviolabilidade do domicílio",
      "Crimes contra a inviolabilidade de segredos",
    ],
  },
  "Falsificação de papéis públicos e falsidade documental": {
    disciplina: PE,
    assuntos: [
      "Crimes contra a fé pública › Falsidade de títulos e outros papéis públicos",
      "Crimes contra a fé pública › Falsidade de documento público",
      "Crimes contra a fé pública › Falsidade de documento particular",
      "Crimes contra a fé pública › Falsidade ideológica",
    ],
  },
  "Falsa identidade, uso de documento alheio e fraudes em certames": {
    disciplina: PE,
    assuntos: [
      "Crimes contra a fé pública › Outras falsidades",
      "Crimes contra a fé pública › Fraudes em certames de interesse público",
    ],
  },
  "Crimes de funcionário público contra a administração: peculato, concussão, corrupção passiva, prevaricação e conceito de funcionário":
    {
      disciplina: PE,
      assuntos: [
        "Crimes contra a administração pública › Peculato",
        "Crimes contra a administração pública › Concussão e Excesso de Exação",
        "Crimes contra a administração pública › Corrupção passiva",
        "Crimes contra a administração pública › Prevaricação",
      ],
    },
  "Crimes de particular contra a administração: resistência, desobediência, desacato, tráfico de influência, corrupção ativa":
    {
      disciplina: PE,
      assuntos: [
        "Crimes contra a administração pública › Resistência",
        "Crimes contra a administração pública › Desobediência",
        "Crimes contra a administração pública › Desacato",
        "Crimes contra a administração pública › Tráfico de influência",
        "Crimes contra a administração pública › Corrupção ativa",
      ],
    },
  "Crimes contra a administração da justiça: denunciação caluniosa, falso testemunho, coação no curso do processo, fraude processual e outros":
    {
      disciplina: PE,
      assuntos: [
        "Crimes contra a administração pública › Denunciação caluniosa",
        "Crimes contra a administração pública › Falso Testemunho ou Falsa Perícia. Corrupção Ativa de Testemunha ou Perito",
        "Crimes contra a administração pública › Coação no curso do processo",
        "Crimes contra a administração pública › Fraude processual",
      ],
    },

  // Direito Processual Civil
  "Normas fundamentais do processo civil": {
    disciplina: PC,
    assuntos: ["Princípios Gerais do Processo"],
  },
  "Jurisdição, ação, limites da jurisdição nacional e cooperação internacional":
    {
      disciplina: PC,
      assuntos: [
        "Aplicação das Normas Processuais",
        "Jurisdição",
        "Ação",
        "Competência no Processo Civil › Conceito / Competência Internacional",
        "Processos de Competência Originária dos Tribunais › Homologação de Decisão Estrangeira e Concessão do Exequatur à Carta Rogatória",
      ],
    },
  "Competência, incompetência e conflito de competência": {
    disciplina: PC,
    assuntos: [
      "Competência no Processo Civil › Critérios de Competência",
      "Competência no Processo Civil › Modificação de Competência",
      "Processos de Competência Originária dos Tribunais › Conflito de Competência",
    ],
  },
  "Partes: capacidade processual, deveres, litigância de má-fé, despesas e honorários":
    {
      disciplina: PC,
      assuntos: [
        "Sujeitos da Relação Processual › Das Partes e dos Procuradores",
      ],
    },
  "Gratuidade da justiça e sucessão das partes": {
    disciplina: PC,
    assuntos: [
      "Sujeitos da Relação Processual › Das Partes e dos Procuradores",
    ],
  },
  "Intervenção de terceiros: denunciação da lide, chamamento ao processo e desconsideração da personalidade jurídica":
    {
      disciplina: PC,
      assuntos: [
        "Intervenção de Terceiro › Denunciação da Lide",
        "Intervenção de Terceiro › Chamamento ao Processo",
        "Intervenção de Terceiro › Incidente de Desconsideração da Personalidade Jurídica",
      ],
    },
  "Poderes, deveres e responsabilidade do juiz": {
    disciplina: PC,
    assuntos: ["Sujeitos da Relação Processual › Do Juiz"],
  },
  "Auxiliares da justiça: escrivão, chefe de secretaria e oficial de justiça, depositário e administrador":
    {
      disciplina: PC,
      assuntos: ["Sujeitos da Relação Processual › Dos Auxiliares da Justiça"],
    },
  "Ministério Público, Advocacia Pública, Defensoria e forma dos atos processuais, inclusive eletrônicos":
    {
      disciplina: PC,
      assuntos: [
        "Sujeitos da Relação Processual › Ministério Público no Processo Civil",
        "Sujeitos da Relação Processual › Advocacia Pública no Processo Civil",
        "Sujeitos da Relação Processual › Defensoria Pública no Processo Civil",
        "Atos Processuais › Da Forma dos Atos Processuais",
      ],
    },
  "Pronunciamentos do juiz, atos do escrivão, tempo e lugar dos atos e prazos":
    {
      disciplina: PC,
      assuntos: [
        "Atos Processuais › Noções Gerais e Classificação dos Atos Processuais",
        "Atos Processuais › Do Tempo e do Lugar dos Atos Processuais",
        "Atos Processuais › Dos Prazos",
      ],
    },
  "Comunicação dos atos processuais: citação e cartas": {
    disciplina: PC,
    assuntos: [
      "Da Comunicação dos Atos Processuais › Citação no Processo Civil",
      "Da Comunicação dos Atos Processuais › Cartas: Precatória, Rogatória e de Ordem",
    ],
  },
  Intimações: {
    disciplina: PC,
    assuntos: ["Da Comunicação dos Atos Processuais › Intimações"],
  },
  "Prova testemunhal e coisa julgada": {
    disciplina: PC,
    assuntos: [
      "Provas em Espécie › Prova Testemunhal",
      "Coisa Julgada no Processo Civil",
    ],
  },
  "Cumprimento de sentença: alimentos, Fazenda Pública, obrigação de fazer e de entregar coisa":
    {
      disciplina: PC,
      assuntos: [
        "Cumprimento de Sentença › Exigibilidade da Obrigação de Alimentos",
        "Cumprimento de Sentença › Cumprimento de Sentença em Face da Fazenda Pública",
        "Cumprimento de Sentença › Exigibilidade das Obrigações de Fazer e Não Fazer",
        "Cumprimento de Sentença › Exigibilidade da Obrigação de Entregar Coisa",
      ],
    },
  "Procedimentos especiais: possessórias, inventário, ações de família e herança jacente":
    {
      disciplina: PC,
      assuntos: [
        "Procedimentos Especiais de Jurisdição Contenciosa › Ações Possessórias",
        "Procedimentos Especiais de Jurisdição Contenciosa › Inventário e Partilha no Processo Civil",
        "Procedimentos Especiais de Jurisdição Contenciosa › Ações de Família",
        "Procedimentos Especiais de Jurisdição Voluntária › Da Herança Jacente",
      ],
    },
  "Execução: atos do oficial de justiça, responsabilidade patrimonial e entrega de coisa certa":
    {
      disciplina: PC,
      assuntos: [
        "Processo de Execução › Disposições Gerais Aplicáveis às Diversas Espécies de Execução",
        "Processo de Execução › Responsabilidade Patrimonial e Fraudes do Devedor",
        "Processo de Execução › Processo de Execução da Obrigação de Entregar Coisa e das Obrigações de Fazer e Não Fazer",
      ],
    },
  "Execução por quantia certa: citação, arresto e penhora": {
    disciplina: PC,
    assuntos: [
      "Processo de Execução › Processo de Execução da Obrigação de Pagar Quantia Certa",
    ],
  },
  "Avaliação dos bens penhorados": {
    disciplina: PC,
    assuntos: [
      "Processo de Execução › Processo de Execução da Obrigação de Pagar Quantia Certa",
    ],
  },
  "Recursos: cabimento, prazo, apelação, agravo de instrumento e embargos de declaração":
    {
      disciplina: PC,
      assuntos: [
        "Recursos › Teoria Geral dos Recursos",
        "Recursos › Apelação no Processo Civil",
        "Recursos › Agravo de Instrumento",
        "Recursos › Embargos de Declaração",
      ],
    },
  "Juizados Especiais Cíveis: partes, citação e intimação": {
    disciplina: PC,
    assuntos: ["Juizado Especial › Juizado Especial Cível"],
  },

  // Direito Constitucional
  "Princípios fundamentais": {
    disciplina: CO,
    assuntos: ["Princípios Fundamentais da República"],
  },
  "Direitos e deveres individuais e coletivos, remédios constitucionais": {
    disciplina: CO,
    assuntos: [
      "Direitos Individuais",
      "Direitos Individuais - Remédios Constitucionais e Garantias Processuais",
    ],
  },
  "Direitos sociais": { disciplina: CO, assuntos: ["Direitos Sociais"] },
  "Nacionalidade e direitos políticos": {
    disciplina: CO,
    assuntos: ["Direitos da Nacionalidade", "Direitos Políticos"],
  },
  "Organização político-administrativa": {
    disciplina: CO,
    assuntos: ["Organização Político-Administrativa do Estado"],
  },
  "Administração pública e servidores públicos": {
    disciplina: CO,
    assuntos: [
      "Administração Pública – Disposições Gerais e Servidores Públicos",
    ],
  },
  "Poder Judiciário: disposições gerais e tribunais dos estados": {
    disciplina: CO,
    assuntos: [
      "Poder Judiciário",
      "Organização do Poder Judiciário › Tribunais e Juízes dos Estados",
    ],
  },
  "Ministério Público e Defensoria Pública": {
    disciplina: CO,
    assuntos: [
      "Funções Essenciais à Justiça › Ministério Público",
      "Funções Essenciais à Justiça › Defensoria Pública no Direito Constitucional",
    ],
  },

  // Direito Administrativo (o Estatuto de SP não tem assunto próprio conferido)
  "Improbidade administrativa: enriquecimento ilícito e declaração de bens": {
    disciplina: AD,
    assuntos: [
      "Improbidade administrativa - Lei nº 8.429 de 1992 e Lei nº 14.230 de 2021 › Atos de Improbidade Administrativa e suas Sanções",
    ],
  },

  // Direito Civil
  "Pessoas naturais: personalidade, capacidade, direitos da personalidade e ausência":
    {
      disciplina: CI,
      assuntos: [
        "Parte Geral › Personalidade, Pessoa Natural e Capacidade",
        "Parte Geral › Ausência",
      ],
    },
  "Pessoas jurídicas: classificação, início, desconsideração, associações e fundações":
    { disciplina: CI, assuntos: ["Parte Geral › Pessoa Jurídica"] },
  Domicílio: { disciplina: CI, assuntos: ["Parte Geral › Domicílio e Bens"] },
  Bens: { disciplina: CI, assuntos: ["Parte Geral › Domicílio e Bens"] },
  "Representação e defeitos do negócio jurídico": {
    disciplina: CI,
    assuntos: [
      "Parte Geral › Representação",
      "Parte Geral › Defeitos do Negócio Jurídico",
    ],
  },
  "Invalidade do negócio jurídico, atos ilícitos, prescrição e decadência": {
    disciplina: CI,
    assuntos: [
      "Parte Geral › Teoria das Nulidades: Causas de Nulidade e de Anulabilidade",
      "Parte Geral › Atos Ilícitos",
      "Parte Geral › Prescrição e Decadência",
    ],
  },
  "Prova dos fatos jurídicos": {
    disciplina: CI,
    assuntos: ["Parte Geral › Prova"],
  },
  Mandato: {
    disciplina: CI,
    assuntos: [
      "Contratos em Espécie › Depósito, Mandato, Comissão, Agência e Distribuição",
    ],
  },
  "Posse: conceito e classificação": {
    disciplina: CI,
    assuntos: [
      "Direito das Coisas / Direitos Reais › Posse - Teoria, Classificação e Aquisição",
    ],
  },
  "Penhor, inclusive penhor legal": {
    disciplina: CI,
    assuntos: [
      "Direito das Coisas / Direitos Reais › Direitos Reais de Garantia - Penhor, Anticrese e Hipoteca",
    ],
  },
  "Tutela, curatela e responsabilidade da herança pelas dívidas": {
    disciplina: CI,
    assuntos: ["Direito de Família › Tutela e Curatela"],
  },
  "Lei de Introdução às Normas do Direito Brasileiro": {
    disciplina: CI,
    assuntos: ["Lei de Introdução às Normas do Direito Brasileiro (LINDB)"],
  },

  // Português
  "Análise, compreensão e interpretação de diversos tipos de textos verbais, não verbais, literários e não literários.":
    {
      disciplina: PT,
      assuntos: [
        "Interpretação de Textos › Noções Gerais de Compreensão e Interpretação de Texto",
      ],
    },
  "Informações literais e inferências possíveis.": {
    disciplina: PT,
    assuntos: [
      "Interpretação de Textos › Noções Gerais de Compreensão e Interpretação de Texto",
    ],
  },
  "Ponto de vista do autor.": {
    disciplina: PT,
    assuntos: [
      "Interpretação de Textos › Noções Gerais de Compreensão e Interpretação de Texto",
    ],
  },
  "Estruturação do texto: relações entre ideias; recursos de coesão.": {
    disciplina: PT,
    assuntos: [
      "Interpretação de Textos › Coesão e coerência",
      "Sintaxe › Uso dos conectivos",
    ],
  },
  "Significação contextual de palavras e expressões.": {
    disciplina: PT,
    assuntos: [
      "Interpretação de Textos › Significação Contextual de Palavras e Expressões. Sinônimos e Antônimos.",
    ],
  },
  "Sinônimos e antônimos.": {
    disciplina: PT,
    assuntos: [
      "Interpretação de Textos › Significação Contextual de Palavras e Expressões. Sinônimos e Antônimos.",
    ],
  },
  "Sentido próprio e figurado das palavras.": {
    disciplina: PT,
    assuntos: ["Interpretação de Textos › Denotação e Conotação"],
  },
  "Classes de palavras: emprego e sentido que imprimem às relações que estabelecem: substantivo, adjetivo, artigo, numeral, pronome, verbo, advérbio, preposição e conjunção.":
    {
      disciplina: PT,
      assuntos: ["Morfologia", "Morfologia - Verbos", "Morfologia - Pronomes"],
    },
  "Concordância verbal e nominal.": {
    disciplina: PT,
    assuntos: ["Sintaxe › Concordância verbal, Concordância nominal"],
  },
  "Regência verbal e nominal.": {
    disciplina: PT,
    assuntos: ["Sintaxe › Regência"],
  },
  "Colocação pronominal.": {
    disciplina: PT,
    assuntos: ["Morfologia - Pronomes › Colocação Pronominal"],
  },
  "Crase.": { disciplina: PT, assuntos: ["Crase"] },
  "Pontuação.": { disciplina: PT, assuntos: ["Pontuação"] },
};

function normalizar(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** "Título (CPC, arts. 1º a 11)" → "título" (tira a referência entre parênteses do fim). */
function semReferencia(titulo: string) {
  return titulo.replace(/\s*\([^()]*\)\s*$/, "");
}

const INDICE = new Map(
  Object.entries(TABELA).map(([k, v]) => [normalizar(k), v]),
);

export function assuntoNoQConcursos(titulo: string): AssuntoNoBanco | null {
  return (
    INDICE.get(normalizar(semReferencia(titulo))) ??
    INDICE.get(normalizar(titulo)) ??
    null
  );
}

/** Para testes: quantos tópicos têm equivalente conferido. */
export const TOPICOS_MAPEADOS = Object.keys(TABELA).length;
