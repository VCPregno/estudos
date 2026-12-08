import type { Resumo } from "./index";

export const DIREITO_PENAL: Resumo[] = [
  {
    topico: "Aplicação da lei penal: anterioridade, lei no tempo e no espaço, tempo e lugar do crime, contagem de prazo (CP, arts. 1º a 12)",
    ideia:
      "Lei penal só vale para trás quando beneficia. Tempo do crime é o da conduta (atividade); lugar do crime é onde houve conduta ou resultado (ubiquidade). Para crimes fora do Brasil, decore quais casos são incondicionados e quais dependem de condições.",
    blocos: [
      {
        titulo: "Anterioridade e lei no tempo (arts. 1º a 3º)",
        itens: [
          "**Art. 1º** Não há crime sem lei **anterior** que o defina, nem pena sem **prévia** cominação legal (legalidade + anterioridade).",
          "**Abolitio criminis (art. 2º)**: lei posterior que deixa de considerar o fato crime faz **cessar a execução e os efeitos penais** da sentença. Os efeitos **civis** permanecem.",
          "**Lei mais benéfica** (parágrafo único): retroage e se aplica aos fatos anteriores, **ainda que já decididos por sentença condenatória transitada em julgado**.",
          "Lei mais grave **não retroage** (irretroatividade da lei mais severa).",
          "**Art. 3º** Lei **excepcional ou temporária** continua aplicável aos fatos praticados durante a sua vigência, **mesmo depois de terminado o período** ou cessadas as circunstâncias (ultra-atividade).",
        ],
      },
      {
        titulo: "Tempo e lugar do crime",
        itens: [
          "**Art. 4º Tempo**: o momento da **ação ou omissão**, ainda que outro seja o momento do resultado (**teoria da atividade**).",
          "**Art. 6º Lugar**: onde ocorreu a ação ou omissão, no todo ou em parte, **bem como** onde se produziu ou deveria produzir-se o resultado (**teoria da ubiquidade**).",
          "Macete **LUTA**: **L**ugar = **U**biquidade; **T**empo = **A**tividade.",
        ],
      },
      {
        titulo: "Territorialidade (art. 5º)",
        itens: [
          "Aplica-se a lei brasileira ao crime cometido **no território nacional**, sem prejuízo de convenções, tratados e regras de direito internacional.",
          "Território por extensão: embarcações e aeronaves brasileiras **públicas ou a serviço do governo**, **onde quer que estejam**; e as **mercantes ou privadas** brasileiras em **alto-mar** ou no espaço aéreo correspondente.",
          "Também crimes a bordo de aeronaves ou embarcações **estrangeiras privadas** em pouso no território ou em voo no espaço aéreo brasileiro, ou em porto ou mar territorial do Brasil.",
        ],
      },
      {
        titulo: "Extraterritorialidade INCONDICIONADA (art. 7º, I)",
        itens: [
          "Crimes contra a **vida ou a liberdade do Presidente da República**.",
          "Contra o **patrimônio ou a fé pública** da União, DF, Estado, Território, Município, empresa pública, sociedade de economia mista, autarquia ou fundação pública.",
          "Contra a **administração pública**, por quem está a seu serviço.",
          "**Genocídio**, quando o agente for brasileiro ou domiciliado no Brasil.",
          "Nesses casos, o agente é punido pela lei brasileira **ainda que absolvido ou condenado no estrangeiro**.",
        ],
      },
      {
        titulo: "Extraterritorialidade CONDICIONADA (art. 7º, II e §§ 2º e 3º)",
        itens: [
          "Crimes que o Brasil se obrigou a reprimir por **tratado**; praticados por **brasileiro**; praticados em aeronaves ou embarcações brasileiras **mercantes ou privadas** em território estrangeiro e lá não julgados.",
          "Condições, **todas juntas**: o agente **entrar no território nacional**; o fato ser **punível também no país** onde foi praticado; o crime estar entre os que **admitem extradição**; o agente **não ter sido absolvido** no estrangeiro nem lá ter **cumprido a pena**; **não ter sido perdoado** nem extinta a punibilidade pela lei mais favorável.",
          "Crime de **estrangeiro contra brasileiro** fora do Brasil: as mesmas condições **mais** extradição não pedida ou negada **e** requisição do **Ministro da Justiça**.",
        ],
      },
      {
        titulo: "Pena no estrangeiro, sentença estrangeira e prazos (arts. 8º a 12)",
        itens: [
          "**Art. 8º** Pena cumprida no estrangeiro **atenua** a imposta aqui pelo mesmo crime quando diversas, ou nela é **computada** quando idênticas.",
          "**Art. 9º** Sentença estrangeira pode ser homologada para: obrigar à **reparação do dano** e outros efeitos civis (a pedido da parte interessada) e sujeitar a **medida de segurança** (exige tratado de extradição ou, na falta, requisição do Ministro da Justiça).",
          "**Art. 10** Prazo penal: **inclui o dia do começo**; dias, meses e anos pelo **calendário comum**. (No processo penal é o contrário: exclui o dia do começo.)",
          "**Art. 11** Desprezam-se as **frações de dia** nas penas privativas e restritivas de direitos, e as frações de moeda na multa.",
          "**Art. 12** As regras gerais do CP valem para os crimes de **lei especial**, se esta não dispuser de modo diverso.",
        ],
      },
    ],
    pegadinhas: [
      "Lei mais benéfica não retroage após o trânsito em julgado (retroage, sim).",
      "Abolitio criminis apaga os efeitos civis (só os penais).",
      "Tempo do crime pela teoria do resultado ou da ubiquidade (é atividade; ubiquidade é para o lugar).",
      "Inverter a contagem: no CP o dia do começo entra; no CPP não entra.",
      "Crime praticado por brasileiro no exterior como incondicionado (é condicionado).",
    ],
  },
];
