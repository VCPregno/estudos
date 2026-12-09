/**
 * Tópico do edital do TJ-SP (Oficial de Justiça) → disciplina e assuntos com o
 * nome EXATO da árvore do Gran Questões (lida em questoes.grancursosonline.com.br
 * em 09/12/2026). Cada assunto leva o link da página do Gran que já abre com a
 * disciplina e o assunto marcados no filtro. Tópicos sem equivalente ficam de
 * fora: a página cai na palavra-chave. Subtópicos sem entrada usam a do pai.
 */

const GRAN = "https://questoes.grancursosonline.com.br/questoes-de-concursos/";

export interface AssuntoGran {
  /** nome do assunto como aparece no filtro do Gran */
  nome: string;
  /** onde ele fica na árvore ("Pai › Filho"); vazio se for de primeiro nível */
  caminho: string;
  /** página do Gran com disciplina e assunto já filtrados */
  url: string;
  /** disciplina do assunto no Gran, quando não é a do tópico */
  disciplina?: string;
}

export interface AssuntosNoGran {
  disciplina: string;
  assuntos: AssuntoGran[];
}

const AD = "Direito Administrativo";
const AT = "Atualidades e Conhecimentos Gerais";
const CI = "Direito Civil";
const CO = "Direito Constitucional";
const INF = "Informática";
const LBI = "Lei nº 13.146/2015 - Estatuto da Pessoa com Deficiência";
const LE = "Legislação Estadual, Distrital e Municipal";
const MA = "Matemática";
const PC = "Direito Processual Civil - CPC 2015";
const PE = "Direito Penal";
const PP = "Direito Processual Penal";
const PT = "Língua Portuguesa";
const RL = "Raciocínio Lógico";

const a = (
  nome: string,
  caminho: string,
  slug: string,
  disciplina?: string,
): AssuntoGran => ({
  nome,
  caminho,
  url: GRAN + slug,
  ...(disciplina ? { disciplina } : {}),
});

/** Chave: o título do tópico sem a referência final entre parênteses. */
const TABELA: Record<string, AssuntosNoGran> = {
  "Normas fundamentais do processo civil": {
    disciplina: PC,
    assuntos: [
      a(
        "Normas fundamentais e aplicação das normas processuais civis",
        "",
        "direito-processual-civil-cpc-2015-normas-fundamentais-e-aplicacao-das-normas-processuais-civis-415392",
      ),
    ],
  },
  "Jurisdição, ação, limites da jurisdição nacional e cooperação internacional":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Jurisdição e ação",
          "Função jurisdicional",
          "direito-processual-civil-cpc-2015-jurisdicao-e-acao-402094",
        ),
        a(
          "Condições da Ação",
          "Ação",
          "direito-processual-civil-cpc-2015-condicoes-da-acao-422653",
        ),
        a(
          "Limites da Jurisdição Nacional",
          "Função jurisdicional › Jurisdição e ação",
          "direito-processual-civil-cpc-2015-limites-da-jurisdicao-nacional-415431",
        ),
        a(
          "Cooperação Jurídica Internacional",
          "Função jurisdicional › Jurisdição e ação",
          "direito-processual-civil-cpc-2015-cooperacao-juridica-internacional-415432",
        ),
      ],
    },
  "Competência, incompetência e conflito de competência": {
    disciplina: PC,
    assuntos: [
      a(
        "Competência",
        "Competência e cooperação nacional",
        "direito-processual-civil-cpc-2015-competencia-402098",
      ),
      a(
        "Conflitos de Competência",
        "Competência e cooperação nacional",
        "direito-processual-civil-cpc-2015-conflitos-de-competencia-415477",
      ),
    ],
  },
  "Partes: capacidade processual, deveres, litigância de má-fé, despesas e honorários":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Conceito e capacidade processual",
          "Sujeitos do processo › Partes e dos Procuradores",
          "direito-processual-civil-cpc-2015-conceito-e-capacidade-processual-422729",
        ),
        a(
          "Deveres Processuais das Partes e dos procuradores",
          "Sujeitos do processo › Partes e dos Procuradores",
          "direito-processual-civil-cpc-2015-deveres-processuais-das-partes-e-dos-procuradores-422730",
        ),
        a(
          "Despesas Processuais",
          "Sujeitos do processo",
          "direito-processual-civil-cpc-2015-despesas-processuais-415481",
        ),
        a(
          "Honorários Advocatícios",
          "Sujeitos do processo",
          "direito-processual-civil-cpc-2015-honorarios-advocaticios-415482",
        ),
      ],
    },
  "Gratuidade da justiça e sucessão das partes": {
    disciplina: PC,
    assuntos: [
      a(
        "Da Gratuidade da Justiça",
        "Sujeitos do processo",
        "direito-processual-civil-cpc-2015-da-gratuidade-da-justica-402236",
      ),
      a(
        "Da sucessão das partes e dos procuradores",
        "Sujeitos do processo",
        "direito-processual-civil-cpc-2015-da-sucessao-das-partes-e-dos-procuradores-402113",
      ),
    ],
  },
  "Intervenção de terceiros: denunciação da lide, chamamento ao processo e desconsideração da personalidade jurídica":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Denunciação da Lide",
          "Da intervenção de terceiros",
          "direito-processual-civil-cpc-2015-denunciacao-da-lide-423021",
        ),
        a(
          "Chamamento ao Processo",
          "Da intervenção de terceiros › Intervenção de Terceiros em Espécie",
          "direito-processual-civil-cpc-2015-chamamento-ao-processo-402118",
        ),
        a(
          "Desconsideração da Personalidade Jurídica",
          "Da intervenção de terceiros › Intervenção de Terceiros em Espécie",
          "direito-processual-civil-cpc-2015-desconsideracao-da-personalidade-juridica-402119",
        ),
      ],
    },
  "Poderes, deveres e responsabilidade do juiz": {
    disciplina: PC,
    assuntos: [
      a(
        "Do Juiz (CPC)",
        "Sujeitos do processo",
        "direito-processual-civil-cpc-2015-do-juiz-cpc-402121",
      ),
    ],
  },
  "Auxiliares da justiça: escrivão, chefe de secretaria e oficial de justiça, depositário e administrador":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Dos Auxiliares de Justiça (CPC)",
          "Sujeitos do processo",
          "direito-processual-civil-cpc-2015-dos-auxiliares-de-justica-cpc-422792",
        ),
        a(
          "Do Escrivão, do Chefe de Secretaria e do Oficial de Justiça",
          "Sujeitos do processo › Dos Auxiliares de Justiça (CPC)",
          "direito-processual-civil-cpc-2015-do-escrivao-do-chefe-de-secretaria-e-do-oficial-de-justica-422793",
        ),
        a(
          "Do Depositário e do Administrador",
          "Sujeitos do processo › Dos Auxiliares de Justiça (CPC)",
          "direito-processual-civil-cpc-2015-do-depositario-e-do-administrador-422795",
        ),
      ],
    },
  "Ministério Público, Advocacia Pública, Defensoria e forma dos atos processuais, inclusive eletrônicos":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Do Ministério Público (CPC)",
          "Sujeitos do processo",
          "direito-processual-civil-cpc-2015-do-ministerio-publico-cpc-402125",
        ),
        a(
          "Da Advocacia Pública (CPC)",
          "Sujeitos do processo",
          "direito-processual-civil-cpc-2015-da-advocacia-publica-cpc-402126",
        ),
        a(
          "Da Defensoria Pública (CPC)",
          "Sujeitos do processo",
          "direito-processual-civil-cpc-2015-da-defensoria-publica-cpc-402127",
        ),
        a(
          "Princípios dos Atos Processuais",
          "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais",
          "direito-processual-civil-cpc-2015-principios-dos-atos-processuais-415641",
        ),
        a(
          "Prática Eletrônica de Atos Processuais",
          "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais",
          "direito-processual-civil-cpc-2015-pratica-eletronica-de-atos-processuais-415741",
        ),
      ],
    },
  "Pronunciamentos do juiz, atos do escrivão, tempo e lugar dos atos e prazos":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Pronunciamentos do Juiz",
          "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais",
          "direito-processual-civil-cpc-2015-pronunciamentos-do-juiz-415749",
        ),
        a(
          "Atos do Escrivão ou do Chefe de Secretaria",
          "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais",
          "direito-processual-civil-cpc-2015-atos-do-escrivao-ou-do-chefe-de-secretaria-402129",
        ),
        a(
          "Tempo dos Atos Processuais",
          "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais",
          "direito-processual-civil-cpc-2015-tempo-dos-atos-processuais-402133",
        ),
        a(
          "Lugar da Prática dos Atos Processuais",
          "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais",
          "direito-processual-civil-cpc-2015-lugar-da-pratica-dos-atos-processuais-415754",
        ),
        a(
          "Prazos dos Atos Processuais",
          "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais",
          "direito-processual-civil-cpc-2015-prazos-dos-atos-processuais-423046",
        ),
      ],
    },
  "Comunicação dos atos processuais: citação e cartas": {
    disciplina: PC,
    assuntos: [
      a(
        "Citação",
        "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais › Comunicação dos Atos Processuais",
        "direito-processual-civil-cpc-2015-citacao-423089",
      ),
      a(
        "Cartas",
        "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais › Comunicação dos Atos Processuais",
        "direito-processual-civil-cpc-2015-cartas-423121",
      ),
    ],
  },
  Intimações: {
    disciplina: PC,
    assuntos: [
      a(
        "Intimação",
        "Dos Atos Processuais › Conceito e Princípios dos Atos Processuais › Comunicação dos Atos Processuais",
        "direito-processual-civil-cpc-2015-intimacao-423106",
      ),
    ],
  },
  "Prova testemunhal e coisa julgada": {
    disciplina: PC,
    assuntos: [
      a(
        "Prova Testemunhal",
        "Do Processo de Conhecimento e do Cumprimento de Sentença › Do procedimento comum › Provas › Provas em Espécie",
        "direito-processual-civil-cpc-2015-prova-testemunhal-423808",
      ),
      a(
        "Coisa Julgada",
        "",
        "direito-processual-civil-cpc-2015-coisa-julgada-423913",
      ),
    ],
  },
  "Cumprimento de sentença: alimentos, Fazenda Pública, obrigação de fazer e de entregar coisa":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Cumprimento de Sentença de Obrigação de Fazer e de não Fazer",
          "Do cumprimento da sentença",
          "direito-processual-civil-cpc-2015-cumprimento-de-sentenca-de-obrigacao-de-fazer-e-de-nao-fazer-415782",
        ),
        a(
          "Cumprimento da Sentença de Obrigação de Entregar Coisa Certa",
          "Do cumprimento da sentença",
          "direito-processual-civil-cpc-2015-cumprimento-da-sentenca-de-obrigacao-de-entregar-coisa-certa-415783",
        ),
        a(
          "Execução contra a Fazenda Pública",
          "Execução › Execuções Especiais",
          "direito-processual-civil-cpc-2015-execucao-contra-a-fazenda-publica-402207",
        ),
      ],
    },
  "Procedimentos especiais: possessórias, inventário, ações de família e herança jacente":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Ações Possessórias",
          "Dos Procedimentos Especiais › Procedimentos Especiais de Jurisdição Contenciosa",
          "direito-processual-civil-cpc-2015-acoes-possessorias-402169",
        ),
        a(
          "Ação de Inventário e da Partilha",
          "Dos Procedimentos Especiais › Procedimentos Especiais de Jurisdição Contenciosa",
          "direito-processual-civil-cpc-2015-acao-de-inventario-e-da-partilha-402172",
        ),
        a(
          "Ações de Família",
          "Dos Procedimentos Especiais › Procedimentos Especiais de Jurisdição Contenciosa",
          "direito-processual-civil-cpc-2015-acoes-de-familia-402176",
        ),
        a(
          "Herança Jacente",
          "Direito das Sucessões (Art. 1.784 ao 2.027) › Teoria Geral da Sucessão - Sucessão em geral (Art. 1.784 ao 1.828) › Jacência e Vacância",
          "direito-civil-heranca-jacente-416316",
          CI,
        ),
      ],
    },
  "Execução: atos do oficial de justiça, responsabilidade patrimonial e entrega de coisa certa":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Responsabilidade Patrimonial",
          "Execução",
          "direito-processual-civil-cpc-2015-responsabilidade-patrimonial-415794",
        ),
        a(
          "Execução da Obrigação de Entregar Coisa",
          "Execução",
          "direito-processual-civil-cpc-2015-execucao-da-obrigacao-de-entregar-coisa-402204",
        ),
      ],
    },
  "Execução por quantia certa: citação, arresto e penhora": {
    disciplina: PC,
    assuntos: [
      a(
        "Execução da Obrigação de Pagar Quantia Certa",
        "Execução",
        "direito-processual-civil-cpc-2015-execucao-da-obrigacao-de-pagar-quantia-certa-402206",
      ),
      a(
        "Penhora",
        "Execução › Execução da Obrigação de Pagar Quantia Certa › Fase de Execução Forçada",
        "direito-processual-civil-cpc-2015-penhora-424195",
      ),
    ],
  },
  "Avaliação dos bens penhorados": {
    disciplina: PC,
    assuntos: [
      a(
        "Avaliação",
        "Execução › Execução da Obrigação de Pagar Quantia Certa › Fase de Execução Forçada",
        "direito-processual-civil-cpc-2015-avaliacao-424210",
      ),
    ],
  },
  "Recursos: cabimento, prazo, apelação, agravo de instrumento e embargos de declaração":
    {
      disciplina: PC,
      assuntos: [
        a(
          "Aspectos Gerais dos Recursais",
          "Recursos › Recursos",
          "direito-processual-civil-cpc-2015-aspectos-gerais-dos-recursais-424455",
        ),
        a(
          "Juízos de Admissibilidade e de Mérito",
          "Recursos › Recursos",
          "direito-processual-civil-cpc-2015-juizos-de-admissibilidade-e-de-merito-424505",
        ),
        a(
          "Da apelação",
          "Recursos",
          "direito-processual-civil-cpc-2015-da-apelacao-402224",
        ),
        a(
          "Do agravo de instrumento",
          "Recursos",
          "direito-processual-civil-cpc-2015-do-agravo-de-instrumento-402225",
        ),
        a(
          "Dos embargos de declaração",
          "Recursos",
          "direito-processual-civil-cpc-2015-dos-embargos-de-declaracao-402227",
        ),
      ],
    },
  "Juizados Especiais Cíveis: partes, citação e intimação": {
    disciplina: PC,
    assuntos: [
      a(
        "Juizados Estaduais Cíveis (Lei nº 9.099, de 26 de setembro de 1995)",
        "Juizados Especiais",
        "direito-processual-civil-cpc-2015-juizados-estaduais-civeis-lei-no-9-099-de-26-de-setembro-de-1995-406227",
      ),
    ],
  },
  "Ação penal: titularidade, representação, queixa, renúncia, perdão e perempção":
    {
      disciplina: PP,
      assuntos: [
        a(
          "Ação penal",
          "Ação penal e ação civil ex delicto",
          "direito-processual-penal-acao-penal-421151",
        ),
      ],
    },
  "Extinção da punibilidade no processo e ação civil ex delicto": {
    disciplina: PP,
    assuntos: [
      a(
        "Ação civil ex delicto",
        "Ação penal e ação civil ex delicto",
        "direito-processual-penal-acao-civil-ex-delicto-406625",
      ),
      a(
        "Causas de Extinção da Punibilidade",
        "Punibilidade",
        "direito-penal-causas-de-extincao-da-punibilidade-413911",
        PE,
      ),
    ],
  },
  "Competência pelo lugar da infração e pelo domicílio do réu": {
    disciplina: PP,
    assuntos: [
      a(
        "Lugar da Infração",
        "Jurisdição e Competência › Competência › Fixação da Competência Criminal › Competência territorial",
        "direito-processual-penal-lugar-da-infracao-414250",
      ),
      a(
        "Competência Territorial pela Residência ou Domicílio do Réu",
        "Jurisdição e Competência › Competência › Fixação da Competência Criminal › Competência territorial",
        "direito-processual-penal-competencia-territorial-pela-residencia-ou-domicilio-do-reu-414267",
      ),
    ],
  },
  "Impedimento e suspeição de serventuários e funcionários da justiça": {
    disciplina: PP,
    assuntos: [
      a(
        "Incompatibilidades e Impedimentos",
        "Questões e processos incidentes",
        "direito-processual-penal-incompatibilidades-e-impedimentos-406639",
      ),
      a(
        "Funcionários da Justiça",
        "Sujeitos do processo › Assistentes e auxiliares da Justiça",
        "direito-processual-penal-funcionarios-da-justica-421464",
      ),
    ],
  },
  "Medidas assecuratórias: sequestro de bens": {
    disciplina: PP,
    assuntos: [
      a(
        "Sequestro",
        "Questões e processos incidentes › Medidas Assecuratórias",
        "direito-processual-penal-sequestro-414852",
      ),
    ],
  },
  "Prova: ônus, interrogatório e testemunhas": {
    disciplina: PP,
    assuntos: [
      a(
        "Ônus da prova",
        "Das Provas › Teoria Geral das Provas",
        "direito-processual-penal-onus-da-prova-406646",
      ),
      a(
        "Interrogatório judicial",
        "Das Provas › Meios de Prova e Meios de Obtenção de Prova em Espécie",
        "direito-processual-penal-interrogatorio-judicial-406648",
      ),
      a(
        "Prova testemunhal",
        "Das Provas › Meios de Prova e Meios de Obtenção de Prova em Espécie",
        "direito-processual-penal-prova-testemunhal-406651",
      ),
    ],
  },
  "Busca e apreensão": {
    disciplina: PP,
    assuntos: [
      a(
        "Busca e apreensão",
        "Das Provas › Meios de Prova e Meios de Obtenção de Prova em Espécie",
        "direito-processual-penal-busca-e-apreensao-406656",
      ),
    ],
  },
  "Prisão: disposições gerais, mandado e cumprimento, medidas cautelares": {
    disciplina: PP,
    assuntos: [
      a(
        "Conceito e Fundamentos Constitucionais",
        "Da Prisão e da Liberdade Provisória",
        "direito-processual-penal-conceito-e-fundamentos-constitucionais-414638",
      ),
      a(
        "Mandado de Prisão",
        "Da Prisão e da Liberdade Provisória",
        "direito-processual-penal-mandado-de-prisao-414660",
      ),
      a(
        "Momento da Prisão",
        "Da Prisão e da Liberdade Provisória",
        "direito-processual-penal-momento-da-prisao-414653",
      ),
      a(
        "Prisão e Emprego da Força",
        "Da Prisão e da Liberdade Provisória",
        "direito-processual-penal-prisao-e-emprego-da-forca-414659",
      ),
      a(
        "Prisão especial e separação de presos provisórios",
        "Da Prisão e da Liberdade Provisória",
        "direito-processual-penal-prisao-especial-e-separacao-de-presos-provisorios-414661",
      ),
      a(
        "A tutela cautelar no processo penal",
        "Medidas Cautelares",
        "direito-processual-penal-a-tutela-cautelar-no-processo-penal-414598",
      ),
    ],
  },
  "Prisão em flagrante": {
    disciplina: PP,
    assuntos: [
      a(
        "Da Prisão em Flagrante",
        "Da Prisão e da Liberdade Provisória",
        "direito-processual-penal-da-prisao-em-flagrante-406673",
      ),
    ],
  },
  "Citações e intimações no processo penal": {
    disciplina: PP,
    assuntos: [
      a(
        "Citação",
        "Comunicação dos atos processuais",
        "direito-processual-penal-citacao-406669",
      ),
      a(
        "Intimação e notificação",
        "Comunicação dos atos processuais",
        "direito-processual-penal-intimacao-e-notificacao-406670",
      ),
    ],
  },
  "Resposta à acusação e júri: resposta, função do jurado e votação": {
    disciplina: PP,
    assuntos: [
      a(
        "Procedimento comum",
        "Processo e procedimento",
        "direito-processual-penal-procedimento-comum-406686",
      ),
      a(
        "Iudicium accusationis (ou sumário da culpa)",
        "Processo e procedimento › Procedimentos Especiais › Procedimento especial dos crimes de competência do Tribunal do Júri › Procedimento bifásico do tribunal do júri",
        "direito-processual-penal-iudicium-accusationis-ou-sumario-da-culpa-415037",
      ),
      a(
        "Organização do júri",
        "Processo e procedimento › Procedimentos Especiais › Procedimento especial dos crimes de competência do Tribunal do Júri › Procedimento bifásico do tribunal do júri",
        "direito-processual-penal-organizacao-do-juri-421488",
      ),
      a(
        "Quesitação",
        "Processo e procedimento › Procedimentos Especiais › Procedimento especial dos crimes de competência do Tribunal do Júri › Procedimento bifásico do tribunal do júri › Sessão de julgamento",
        "direito-processual-penal-quesitacao-421509",
      ),
    ],
  },
  "Crimes de responsabilidade dos funcionários públicos: procedimento": {
    disciplina: PP,
    assuntos: [
      a(
        "Processo e julgamento dos crimes de responsabilidade dos funcionários públicos.",
        "Processo e procedimento › Procedimentos Especiais",
        "direito-processual-penal-processo-e-julgamento-dos-crimes-de-responsabilidade-dos-funcionarios-publicos-406689",
      ),
    ],
  },
  Nulidades: {
    disciplina: PP,
    assuntos: [a("Nulidades", "", "direito-processual-penal-nulidades-406682")],
  },
  "Apelação e habeas corpus": {
    disciplina: PP,
    assuntos: [
      a(
        "Apelação",
        "Recursos › Recursos criminais em espécie",
        "direito-processual-penal-apelacao-406694",
      ),
      a(
        "Habeas Corpus",
        "Meios Autônomos de Impugnação",
        "direito-processual-penal-habeas-corpus-406701",
      ),
    ],
  },
  "Medidas de segurança, publicidade dos atos e contagem de prazos": {
    disciplina: PP,
    assuntos: [
      a(
        "Audiências e sessões",
        "Disposições gerais do Código de Processo Penal",
        "direito-processual-penal-audiencias-e-sessoes-421739",
      ),
      a(
        "Prazos",
        "Disposições gerais do Código de Processo Penal",
        "direito-processual-penal-prazos-421742",
      ),
    ],
  },
  "Juizados Especiais Criminais: disposições gerais, competência, citação e intimação":
    {
      disciplina: PP,
      assuntos: [
        a(
          "Procedimento comum sumaríssimo (Lei n.º 9.099/95)",
          "Processo e procedimento",
          "direito-processual-penal-procedimento-comum-sumarissimo-lei-n-o-9-099-95-406711",
        ),
        a(
          "Competência dos juizados especiais criminais (Lei n.º 9.099/95)",
          "Processo e procedimento › Procedimento comum sumaríssimo (Lei n.º 9.099/95)",
          "direito-processual-penal-competencia-dos-juizados-especiais-criminais-lei-n-o-9-099-95-415018",
        ),
      ],
    },
  "Aplicação da lei penal: anterioridade, lei no tempo e no espaço, tempo e lugar do crime, contagem de prazo":
    {
      disciplina: PE,
      assuntos: [
        a(
          "Aplicação da Lei Penal",
          "Lei Penal",
          "direito-penal-aplicacao-da-lei-penal-406245",
        ),
        a(
          "Princípio da Anterioridade da Lei Penal",
          "Princípios do Direito Penal › Princípios em Espécie",
          "direito-penal-principio-da-anterioridade-da-lei-penal-413529",
        ),
      ],
    },
  "Ação penal pública e privada, representação, queixa, renúncia e perdão": {
    disciplina: PE,
    assuntos: [a("Da Ação Penal", "", "direito-penal-da-acao-penal-406295")],
  },
  "Extinção da punibilidade e prescrição": {
    disciplina: PE,
    assuntos: [
      a(
        "Causas de Extinção da Punibilidade",
        "Punibilidade",
        "direito-penal-causas-de-extincao-da-punibilidade-413911",
      ),
      a(
        "Prescrição",
        "Punibilidade › Causas de Extinção da Punibilidade",
        "direito-penal-prescricao-406308",
      ),
    ],
  },
  Homicídio: {
    disciplina: PE,
    assuntos: [
      a(
        "Homicídio",
        "Crimes contra a pessoa › Crimes Contra a Vida",
        "direito-penal-homicidio-406316",
      ),
    ],
  },
  "Lesão corporal": {
    disciplina: PE,
    assuntos: [
      a("Lesões Corporais", "", "direito-penal-lesoes-corporais-406320"),
    ],
  },
  "Violação de domicílio e violação do segredo profissional": {
    disciplina: PE,
    assuntos: [
      a(
        "Violação de domicílio",
        "Crimes Contra a Liberdade Pessoal",
        "direito-penal-violacao-de-domicilio-413941",
      ),
      a(
        "Violação de segredo profissional",
        "Crimes Contra a Liberdade Pessoal",
        "direito-penal-violacao-de-segredo-profissional-413946",
      ),
    ],
  },
  "Falsificação de papéis públicos e falsidade documental": {
    disciplina: PE,
    assuntos: [
      a(
        "Falsidade de Títulos e Outros Papéis Públicos",
        "Crimes Contra a Fé Pública",
        "direito-penal-falsidade-de-titulos-e-outros-papeis-publicos-406413",
      ),
      a(
        "Falsidade Documental",
        "Crimes Contra a Fé Pública",
        "direito-penal-falsidade-documental-406414",
      ),
    ],
  },
  "Falsa identidade, uso de documento alheio e fraudes em certames": {
    disciplina: PE,
    assuntos: [
      a(
        "Falsa identidade",
        "Crimes Contra a Fé Pública › Outras Falsidades",
        "direito-penal-falsa-identidade-414053",
      ),
      a(
        "Outras Falsidades",
        "Crimes Contra a Fé Pública",
        "direito-penal-outras-falsidades-406428",
      ),
      a(
        "Das Fraudes em Certames de Interesse Público",
        "Crimes Contra a Fé Pública",
        "direito-penal-das-fraudes-em-certames-de-interesse-publico-406430",
      ),
    ],
  },
  "Crimes de funcionário público contra a administração: peculato, concussão, corrupção passiva, prevaricação e conceito de funcionário":
    {
      disciplina: PE,
      assuntos: [
        a(
          "Crimes Praticados por Funcionário Público Contra a Administração em Geral",
          "Crimes Contra a Administração Pública",
          "direito-penal-crimes-praticados-por-funcionario-publico-contra-a-administracao-em-geral-406431",
        ),
      ],
    },
  "Crimes de particular contra a administração: resistência, desobediência, desacato, tráfico de influência, corrupção ativa":
    {
      disciplina: PE,
      assuntos: [
        a(
          "Crimes Praticados por Particular Contra a Administração em Geral",
          "Crimes Contra a Administração Pública",
          "direito-penal-crimes-praticados-por-particular-contra-a-administracao-em-geral-406474",
        ),
      ],
    },
  "Crimes contra a administração da justiça: denunciação caluniosa, falso testemunho, coação no curso do processo, fraude processual e outros":
    {
      disciplina: PE,
      assuntos: [
        a(
          "Crimes Contra a Administração da Justiça",
          "Crimes Contra a Administração Pública",
          "direito-penal-crimes-contra-a-administracao-da-justica-406496",
        ),
      ],
    },
  "Princípios fundamentais": {
    disciplina: CO,
    assuntos: [
      a(
        "Princípios fundamentais - Título I - Artigos 1º a 4º da CF",
        "",
        "direito-constitucional-principios-fundamentais-titulo-i-artigos-1o-a-4o-da-cf-405212",
      ),
    ],
  },
  "Direitos e deveres individuais e coletivos, remédios constitucionais": {
    disciplina: CO,
    assuntos: [
      a(
        "Direitos e deveres individuais e coletivos ou direitos e deveres individuais e coletivos; direito à vida, à liberdade, à igualdade,  à  segurança  e  à  propriedade (artigo 5º da CF)",
        "Direitos e garantias fundamentais - Título II - Artigos 5º a 17 da CF",
        "direito-constitucional-direitos-e-deveres-individuais-e-coletivos-ou-direitos-e-deveres-individuais-e-coletivos-direito-a-vida-a-liberdade-a-igualdade-a-seguranca-e-a-propriedade-artigo-5o-da-cf-405219",
      ),
      a(
        "Remédios constitucionais ou writs constitucionais ou ações constitucionais ou garantias constitucionais",
        "Direitos e garantias fundamentais - Título II - Artigos 5º a 17 da CF",
        "direito-constitucional-remedios-constitucionais-ou-writs-constitucionais-ou-acoes-constitucionais-ou-garantias-constitucionais-405220",
      ),
    ],
  },
  "Direitos sociais": {
    disciplina: CO,
    assuntos: [
      a(
        "Direitos sociais (artigos 6º a 11 da CF)",
        "Direitos e garantias fundamentais - Título II - Artigos 5º a 17 da CF",
        "direito-constitucional-direitos-sociais-artigos-6o-a-11-da-cf-405227",
      ),
    ],
  },
  "Nacionalidade e direitos políticos": {
    disciplina: CO,
    assuntos: [
      a(
        "Direitos de nacionalidade ou da nacionalidade (artigos 12 e 13 da CF)",
        "Direitos e garantias fundamentais - Título II - Artigos 5º a 17 da CF",
        "direito-constitucional-direitos-de-nacionalidade-ou-da-nacionalidade-artigos-12-e-13-da-cf-405228",
      ),
      a(
        "Direitos Políticos (artigos 14 a 16 da CF)",
        "Direitos e garantias fundamentais - Título II - Artigos 5º a 17 da CF",
        "direito-constitucional-direitos-politicos-artigos-14-a-16-da-cf-405229",
      ),
    ],
  },
  "Organização político-administrativa": {
    disciplina: CO,
    assuntos: [
      a(
        "Organização politico-administrativa (artigos 18 e 19)",
        "Organização do Estado - Título III - Artigos 18 a 43",
        "direito-constitucional-organizacao-politico-administrativa-artigos-18-e-19-405233",
      ),
    ],
  },
  "Administração pública e servidores públicos": {
    disciplina: CO,
    assuntos: [
      a(
        "Administração Pública (artigos 37 a 43 da CF)",
        "Organização do Estado - Título III - Artigos 18 a 43",
        "direito-constitucional-administracao-publica-artigos-37-a-43-da-cf-405240",
      ),
    ],
  },
  "Poder Judiciário: disposições gerais e tribunais dos estados": {
    disciplina: CO,
    assuntos: [
      a(
        "Poder Judiciário (artigos 92 a 126 da CF)",
        "Organização dos Poderes - Título IV da CF - Artigos 44 a 135",
        "direito-constitucional-poder-judiciario-artigos-92-a-126-da-cf-405266",
      ),
    ],
  },
  "Ministério Público e Defensoria Pública": {
    disciplina: CO,
    assuntos: [
      a(
        "Funções essenciais à Justiça (artigos 127 a 135 da CF)",
        "Organização dos Poderes - Título IV da CF - Artigos 44 a 135",
        "direito-constitucional-funcoes-essenciais-a-justica-artigos-127-a-135-da-cf-405281",
      ),
    ],
  },
  "Improbidade administrativa: enriquecimento ilícito e declaração de bens": {
    disciplina: AD,
    assuntos: [
      a(
        "Atos de Improbidade Administrativa que Importam Enriquecimento Ilícito",
        "Improbidade Administrativa - Lei 8.429/92 e suas alterações › Espécies de Atos de Improbidade Administrativa",
        "direito-administrativo-atos-de-improbidade-administrativa-que-importam-enriquecimento-ilicito-408414",
      ),
      a(
        "Declaração de Bens e Valores",
        "Improbidade Administrativa - Lei 8.429/92 e suas alterações",
        "direito-administrativo-declaracao-de-bens-e-valores-404532",
      ),
    ],
  },
  "Estatuto dos Funcionários Públicos de SP: conceitos, cargos e provimento": {
    disciplina: LE,
    assuntos: [
      a(
        "Estatuto dos Funcionários Públicos do Estado de São Paulo - Lei nº 10.261/1968",
        "Legislação Estadual e do DF › São Paulo - SP",
        "legislacao-estadual-distrital-e-municipal-estatuto-dos-funcionarios-publicos-do-estado-de-sao-paulo-lei-no-10-261-1968-394651",
      ),
    ],
  },
  "Estatuto de SP: posse, exercício e demais artigos do edital": {
    disciplina: LE,
    assuntos: [
      a(
        "Estatuto dos Funcionários Públicos do Estado de São Paulo - Lei nº 10.261/1968",
        "Legislação Estadual e do DF › São Paulo - SP",
        "legislacao-estadual-distrital-e-municipal-estatuto-dos-funcionarios-publicos-do-estado-de-sao-paulo-lei-no-10-261-1968-394651",
      ),
    ],
  },
  "Estatuto de SP: deveres, proibições e penalidades": {
    disciplina: LE,
    assuntos: [
      a(
        "Estatuto dos Funcionários Públicos do Estado de São Paulo - Lei nº 10.261/1968",
        "Legislação Estadual e do DF › São Paulo - SP",
        "legislacao-estadual-distrital-e-municipal-estatuto-dos-funcionarios-publicos-do-estado-de-sao-paulo-lei-no-10-261-1968-394651",
      ),
    ],
  },
  "Lei de Introdução às Normas do Direito Brasileiro": {
    disciplina: CI,
    assuntos: [
      a(
        "Lei de Introdução às Normas do Direito Brasileiro - LINDB",
        "",
        "direito-civil-lei-de-introducao-as-normas-do-direito-brasileiro-lindb-405866",
      ),
    ],
  },
  "Pessoas naturais: personalidade, capacidade, direitos da personalidade e ausência":
    {
      disciplina: CI,
      assuntos: [
        a(
          "Das Pessoas Naturais (Art. 1º ao 39)",
          "Pessoas (Art. 1º ao 78)",
          "direito-civil-das-pessoas-naturais-art-1o-ao-39-405868",
        ),
      ],
    },
  "Pessoas jurídicas: classificação, início, desconsideração, associações e fundações":
    {
      disciplina: CI,
      assuntos: [
        a(
          "Das Pessoas Jurídicas (Art. 40 ao 69)",
          "Pessoas (Art. 1º ao 78)",
          "direito-civil-das-pessoas-juridicas-art-40-ao-69-405875",
        ),
      ],
    },
  Domicílio: {
    disciplina: CI,
    assuntos: [
      a(
        "Do Domicílio (Art. 70 ao 78)",
        "Pessoas (Art. 1º ao 78)",
        "direito-civil-do-domicilio-art-70-ao-78-405879",
      ),
    ],
  },
  Bens: {
    disciplina: CI,
    assuntos: [
      a("Bens (Art. 79 ao 103)", "", "direito-civil-bens-art-79-ao-103-405880"),
    ],
  },
  "Representação e defeitos do negócio jurídico": {
    disciplina: CI,
    assuntos: [
      a(
        "Da Representação (Art. 115 ao 120)",
        "Fatos Jurídicos (Art. 104 a 232) › Dos Negócios Jurídicos (Art. 104 ao 184)",
        "direito-civil-da-representacao-art-115-ao-120-405892",
      ),
      a(
        "Dos Defeitos ou Vícios do Negócio Jurídico (Art. 138 ao 165)",
        "Fatos Jurídicos (Art. 104 a 232) › Dos Negócios Jurídicos (Art. 104 ao 184)",
        "direito-civil-dos-defeitos-ou-vicios-do-negocio-juridico-art-138-ao-165-405894",
      ),
    ],
  },
  "Invalidade do negócio jurídico, atos ilícitos, prescrição e decadência": {
    disciplina: CI,
    assuntos: [
      a(
        "Teoria da Invalidade dos Negócios Jurídicos (Art. 166 ao 184)",
        "Fatos Jurídicos (Art. 104 a 232) › Dos Negócios Jurídicos (Art. 104 ao 184)",
        "direito-civil-teoria-da-invalidade-dos-negocios-juridicos-art-166-ao-184-405901",
      ),
      a(
        "Dos Atos Jurídicos Lícitos e Ilícitos (Art. 185 ao 188)",
        "Fatos Jurídicos (Art. 104 a 232)",
        "direito-civil-dos-atos-juridicos-licitos-e-ilicitos-art-185-ao-188-415577",
      ),
      a(
        "Da Prescrição e da Decadência (Art. 189 ao 211)",
        "Fatos Jurídicos (Art. 104 a 232)",
        "direito-civil-da-prescricao-e-da-decadencia-art-189-ao-211-405903",
      ),
    ],
  },
  "Prova dos fatos jurídicos": {
    disciplina: CI,
    assuntos: [
      a(
        "Da Prova (Art. 212 ao 232)",
        "Fatos Jurídicos (Art. 104 a 232)",
        "direito-civil-da-prova-art-212-ao-232-405910",
      ),
    ],
  },
  Mandato: {
    disciplina: CI,
    assuntos: [
      a(
        "Mandato (Art. 653 ao 692)",
        "Várias Espécies de Contrato (Art. 481 ao 853)",
        "direito-civil-mandato-art-653-ao-692-405987",
      ),
    ],
  },
  "Posse: conceito e classificação": {
    disciplina: CI,
    assuntos: [
      a(
        "Definição e Conceito de Posse",
        "Direito das Coisas (Art. 1.196 ao 1.510) › Posse (Art. 1196 ao 1.224)",
        "direito-civil-definicao-e-conceito-de-posse-406022",
      ),
      a(
        "Modalidades de Posse",
        "Direito das Coisas (Art. 1.196 ao 1.510) › Posse (Art. 1196 ao 1.224)",
        "direito-civil-modalidades-de-posse-415929",
      ),
    ],
  },
  "Penhor, inclusive penhor legal": {
    disciplina: CI,
    assuntos: [
      a(
        "Penhor (Art. 1.431 ao 1.472)",
        "Direito das Coisas (Art. 1.196 ao 1.510) › Direitos Reais de Garantia",
        "direito-civil-penhor-art-1-431-ao-1-472-406092",
      ),
    ],
  },
  "Tutela, curatela e responsabilidade da herança pelas dívidas": {
    disciplina: CI,
    assuntos: [
      a(
        "Tutela",
        "Direito de Família (Art. 1.511 ao 1.783) › Direito Assistencial › Proteção",
        "direito-civil-tutela-406147",
      ),
      a(
        "Curatela",
        "Direito de Família (Art. 1.511 ao 1.783) › Direito Assistencial › Proteção",
        "direito-civil-curatela-406156",
      ),
      a(
        "Do Pagamento Das Dívidas",
        "Direito das Sucessões (Art. 1.784 ao 2.027) › Inventário, Partilha e Arrolamento (Art. 1.991 ao 2.027) › Do Inventário › Inventário Judicial",
        "direito-civil-do-pagamento-das-dividas-406211",
      ),
    ],
  },
  "Análise, compreensão e interpretação de diversos tipos de textos verbais, não verbais, literários e não literários.":
    {
      disciplina: PT,
      assuntos: [
        a(
          "Interpretação de Texto",
          "",
          "lingua-portuguesa-interpretacao-de-texto-403701",
        ),
        a(
          "Linguagem verbal e não verbal",
          "Interpretação de Texto",
          "lingua-portuguesa-linguagem-verbal-e-nao-verbal-419150",
        ),
        a(
          "Texto literário e texto não literário",
          "Interpretação de Texto",
          "lingua-portuguesa-texto-literario-e-texto-nao-literario-419167",
        ),
      ],
    },
  "Informações literais e inferências possíveis.": {
    disciplina: PT,
    assuntos: [
      a(
        "Inferência Textual",
        "Interpretação de Texto",
        "lingua-portuguesa-inferencia-textual-430370",
      ),
      a(
        "Pressupostos e subentendidos",
        "Interpretação de Texto",
        "lingua-portuguesa-pressupostos-e-subentendidos-409511",
      ),
    ],
  },
  "Ponto de vista do autor.": {
    disciplina: PT,
    assuntos: [
      a(
        "Interpretação de Texto",
        "",
        "lingua-portuguesa-interpretacao-de-texto-403701",
      ),
      a(
        "Objetividade e subjetividade na comunicação",
        "Interpretação de Texto",
        "lingua-portuguesa-objetividade-e-subjetividade-na-comunicacao-419165",
      ),
    ],
  },
  "Estruturação do texto: relações entre ideias; recursos de coesão.": {
    disciplina: PT,
    assuntos: [
      a(
        "Coesão e coerência",
        "Interpretação de Texto",
        "lingua-portuguesa-coesao-e-coerencia-403711",
      ),
    ],
  },
  "Significação contextual de palavras e expressões.": {
    disciplina: PT,
    assuntos: [
      a(
        "Semântica (significação das palavras)",
        "Interpretação de Texto",
        "lingua-portuguesa-semantica-significacao-das-palavras-409314",
      ),
    ],
  },
  "Sinônimos e antônimos.": {
    disciplina: PT,
    assuntos: [
      a(
        "Relações de sinonímia e antonímia (sinônimos e antônimos)",
        "Interpretação de Texto › Semântica (significação das palavras) › Relações de significação entre as palavras",
        "lingua-portuguesa-relacoes-de-sinonimia-e-antonimia-sinonimos-e-antonimos-403704",
      ),
    ],
  },
  "Sentido próprio e figurado das palavras.": {
    disciplina: PT,
    assuntos: [
      a(
        "Linguagem denotativa e linguagem conotativa (denotação e conotação)",
        "Interpretação de Texto",
        "lingua-portuguesa-linguagem-denotativa-e-linguagem-conotativa-denotacao-e-conotacao-403706",
      ),
    ],
  },
  "Classes de palavras: emprego e sentido que imprimem às relações que estabelecem: substantivo, adjetivo, artigo, numeral, pronome, verbo, advérbio, preposição e conjunção.":
    {
      disciplina: PT,
      assuntos: [
        a(
          "Classes de palavras (classes gramaticais)",
          "",
          "lingua-portuguesa-classes-de-palavras-classes-gramaticais-419336",
        ),
      ],
    },
  "Concordância verbal e nominal.": {
    disciplina: PT,
    assuntos: [
      a(
        "Concordância verbal e nominal (sintaxe de concordância)",
        "Morfossintaxe do período",
        "lingua-portuguesa-concordancia-verbal-e-nominal-sintaxe-de-concordancia-409455",
      ),
    ],
  },
  "Regência verbal e nominal.": {
    disciplina: PT,
    assuntos: [
      a(
        "Sintaxe de regência",
        "Morfossintaxe do período",
        "lingua-portuguesa-sintaxe-de-regencia-409479",
      ),
    ],
  },
  "Colocação pronominal.": {
    disciplina: PT,
    assuntos: [
      a(
        "Colocação Pronominal",
        "Morfossintaxe do período",
        "lingua-portuguesa-colocacao-pronominal-403650",
      ),
    ],
  },
  "Crase.": {
    disciplina: PT,
    assuntos: [
      a(
        "Emprego do sinal indicativo de crase",
        "Morfossintaxe do período",
        "lingua-portuguesa-emprego-do-sinal-indicativo-de-crase-403682",
      ),
    ],
  },
  "Pontuação.": {
    disciplina: PT,
    assuntos: [
      a(
        "Pontuação",
        "Morfossintaxe do período",
        "lingua-portuguesa-pontuacao-403666",
      ),
    ],
  },
  "Operações com números reais.": {
    disciplina: MA,
    assuntos: [
      a(
        "Operações Fundamentais",
        "Aritmética e Fundamentos básicos",
        "matematica-operacoes-fundamentais-403827",
      ),
      a(
        "Frações e Números Decimais",
        "Aritmética e Fundamentos básicos",
        "matematica-fracoes-e-numeros-decimais-403830",
      ),
    ],
  },
  "Mínimo múltiplo comum e máximo divisor comum.": {
    disciplina: MA,
    assuntos: [
      a(
        "MMC e MDC",
        "Aritmética e Fundamentos básicos",
        "matematica-mmc-e-mdc-403829",
      ),
    ],
  },
  "Razão e proporção.": {
    disciplina: MA,
    assuntos: [
      a(
        "Razão e proporção (proporcionalidade)",
        "Aritmética e Fundamentos básicos",
        "matematica-razao-e-proporcao-proporcionalidade-403831",
      ),
    ],
  },
  "Porcentagem.": {
    disciplina: MA,
    assuntos: [
      a(
        "Porcentagem",
        "Aritmética e Fundamentos básicos",
        "matematica-porcentagem-403835",
      ),
    ],
  },
  "Regra de três simples e composta.": {
    disciplina: MA,
    assuntos: [
      a(
        "Regra de Três",
        "Aritmética e Fundamentos básicos",
        "matematica-regra-de-tres-403833",
      ),
    ],
  },
  "Média aritmética simples e ponderada.": {
    disciplina: MA,
    assuntos: [
      a(
        "Média",
        "Aritmética e Fundamentos básicos › Operações Fundamentais",
        "matematica-media-408554",
      ),
    ],
  },
  "Juros simples.": {
    disciplina: MA,
    assuntos: [
      a(
        "Juros Simples",
        "Aritmética e Fundamentos básicos › Matemática Financeira",
        "matematica-juros-simples-403836",
      ),
    ],
  },
  "Equação do 1.º e 2.º graus.": {
    disciplina: MA,
    assuntos: [
      a(
        "Equação do primeiro grau (linear)",
        "Álgebra e equações polinominais › Equações Polinomiais / Algébricas",
        "matematica-equacao-do-primeiro-grau-linear-408707",
      ),
      a(
        "Equação do segundo grau (quadrática)",
        "Álgebra e equações polinominais › Equações Polinomiais / Algébricas",
        "matematica-equacao-do-segundo-grau-quadratica-408715",
      ),
    ],
  },
  "Sistema de equações do 1.º grau.": {
    disciplina: MA,
    assuntos: [
      a(
        "Sistemas de Equações",
        "Álgebra e equações polinominais",
        "matematica-sistemas-de-equacoes-403843",
      ),
    ],
  },
  "Relação entre grandezas: tabelas e gráficos.": {
    disciplina: MA,
    assuntos: [
      a(
        "Análise de Gráficos e Tabelas",
        "Aritmética e Fundamentos básicos",
        "matematica-analise-de-graficos-e-tabelas-403910",
      ),
    ],
  },
  "Sistemas de medidas usuais.": {
    disciplina: MA,
    assuntos: [
      a(
        "Sistema Internacional de Unidades (SI)",
        "Aritmética e Fundamentos básicos",
        "matematica-sistema-internacional-de-unidades-si-403832",
      ),
    ],
  },
  "Noções de geometria: forma, perímetro, área, volume, ângulo, teorema de Pitágoras.":
    {
      disciplina: MA,
      assuntos: [
        a(
          "Perímetro e Áreas de superfícies planas",
          "Geometria › Geometria Plana",
          "matematica-perimetro-e-areas-de-superficies-planas-425219",
        ),
        a(
          "Ângulos",
          "Geometria › Geometria Plana",
          "matematica-angulos-403872",
        ),
        a(
          "Teorema de Pitágoras e suas aplicações",
          "Geometria › Geometria Plana",
          "matematica-teorema-de-pitagoras-e-suas-aplicacoes-408879",
        ),
        a(
          "Volumes",
          "Geometria › Geometria Espacial",
          "matematica-volumes-408895",
        ),
      ],
    },
  "Resolução de situações-problema.": {
    disciplina: MA,
    assuntos: [
      a(
        "Solução de problemas básicos",
        "Aritmética e Fundamentos básicos",
        "matematica-solucao-de-problemas-basicos-408595",
      ),
    ],
  },
  "Raciocínio Lógico": {
    disciplina: RL,
    assuntos: [
      a(
        "Estruturas Lógicas - (Lógica de Primeira Ordem)",
        "",
        "raciocinio-logico-estruturas-logicas-logica-de-primeira-ordem-404280",
      ),
      a(
        "Lógica de Argumentação",
        "",
        "raciocinio-logico-logica-de-argumentacao-404266",
      ),
      a(
        "Diagramas Lógicos / Diagrama de Venn / Operações com conjuntos",
        "Lógica de Argumentação",
        "raciocinio-logico-diagramas-logicos-diagrama-de-venn-operacoes-com-conjuntos-404270",
      ),
      a(
        "Sequências com números, letras, palavras e figuras",
        "Raciocínio lógico quantitativo ( Problemas lógicos)",
        "raciocinio-logico-sequencias-com-numeros-letras-palavras-e-figuras-404279",
      ),
    ],
  },
  "MS-Windows 10 ou superior": {
    disciplina: INF,
    assuntos: [
      a("Windows", "Sistemas Operacionais", "informatica-windows-405082"),
    ],
  },
  "MS-Word": {
    disciplina: INF,
    assuntos: [
      a(
        "Microsoft Word",
        "Suítes ou Pacotes de Escritório › Microsoft Office › Editor de Texto",
        "informatica-microsoft-word-405112",
      ),
    ],
  },
  "MS-Excel": {
    disciplina: INF,
    assuntos: [
      a(
        "Microsoft Excel",
        "Suítes ou Pacotes de Escritório › Microsoft Office › Editor de Planilhas Eletrônicas",
        "informatica-microsoft-excel-405118",
      ),
    ],
  },
  "MS-Teams": {
    disciplina: INF,
    assuntos: [
      a(
        "Microsoft Teams",
        "Internet › Ferramentas de Reuniões e Comunicações On-line",
        "informatica-microsoft-teams-442653",
      ),
    ],
  },
  OneDrive: {
    disciplina: INF,
    assuntos: [
      a(
        "Armazenamento em Nuvem (Cloud Storage)",
        "Internet › Computação em Nuvem (Cloud Computing)",
        "informatica-armazenamento-em-nuvem-cloud-storage-420157",
      ),
    ],
  },
  "Correio Eletrônico": {
    disciplina: INF,
    assuntos: [
      a(
        "Correio Eletrônico (E-mail)",
        "",
        "informatica-correio-eletronico-e-mail-405059",
      ),
    ],
  },
  Internet: {
    disciplina: INF,
    assuntos: [
      a(
        "Conceitos Gerais e Funcionamento",
        "Internet",
        "informatica-conceitos-gerais-e-funcionamento-405052",
      ),
      a(
        "Navegadores (Browsers)",
        "Internet",
        "informatica-navegadores-browsers-405053",
      ),
      a(
        "Mecanismos de Busca na Internet",
        "Internet",
        "informatica-mecanismos-de-busca-na-internet-405173",
      ),
    ],
  },
  "Questões relacionadas a fatos políticos, econômicos, sociais e culturais, nacionais e internacionais, divulgados a partir do 1º semestre de 2026 na mídia local e/ou nacional":
    {
      disciplina: AT,
      assuntos: [
        a(
          "Brasil",
          "Brasil e Localidades Específicas",
          "atualidades-e-conhecimentos-gerais-brasil-407400",
        ),
        a("Mundo", "", "atualidades-e-conhecimentos-gerais-mundo-407347"),
      ],
    },
  "Artigos 1º a 13; 34 a 38; 79 a 87 da Lei n.º 13.146/2015 – Estatuto da Pessoa com Deficiência, com as alterações vigentes até a publicação deste edital.":
    {
      disciplina: LBI,
      assuntos: [
        a(
          "Disposições Preliminares",
          "",
          "lei-no-13-146-2015-estatuto-da-pessoa-com-deficiencia-disposicoes-preliminares-433292",
        ),
        a(
          "Do direito à vida - Art. 10 ao 13",
          "Dos Direitos Fundamentais",
          "lei-no-13-146-2015-estatuto-da-pessoa-com-deficiencia-do-direito-a-vida-art-10-ao-13-433279",
        ),
        a(
          "Do direito ao trabalho",
          "Dos Direitos Fundamentais",
          "lei-no-13-146-2015-estatuto-da-pessoa-com-deficiencia-do-direito-ao-trabalho-433284",
        ),
        a(
          "Do Acesso à Justiça",
          "",
          "lei-no-13-146-2015-estatuto-da-pessoa-com-deficiencia-do-acesso-a-justica-433299",
        ),
      ],
    },
};

function normalizar(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** "Título (CPC, arts. 1º a 11)" → "Título". */
function semReferencia(titulo: string) {
  return titulo.replace(/\s*\([^()]*\)\s*$/, "");
}

const INDICE = new Map(
  Object.entries(TABELA).map(([k, v]) => [normalizar(k), v]),
);

function buscar(titulo: string): AssuntosNoGran | null {
  return (
    INDICE.get(normalizar(semReferencia(titulo))) ??
    INDICE.get(normalizar(titulo)) ??
    null
  );
}

/** Assuntos do Gran para o tópico; se o subtópico não tiver, usa os do tópico pai. */
export function assuntoNoGran(
  titulo: string,
  pai?: string | null,
): AssuntosNoGran | null {
  return buscar(titulo) ?? (pai ? buscar(pai) : null);
}

export const TOPICOS_MAPEADOS = Object.keys(TABELA).length;
