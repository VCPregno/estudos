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
  {
    topico: "Ação penal pública e privada, representação, queixa, renúncia e perdão (CP, arts. 100 a 106)",
    ideia:
      "A ação é pública, salvo quando a lei diz que é privada. Renúncia vem antes da ação e é unilateral; perdão vem durante a ação privada e precisa ser aceito. Os dois se estendem a todos os autores.",
    blocos: [
      {
        titulo: "Espécies (arts. 100 e 101)",
        itens: [
          "Regra: ação **pública**. É **privada** quando a lei declara expressamente.",
          "Pública **condicionada**: depende de **representação** do ofendido ou de **requisição do Ministro da Justiça**, quando a lei exigir.",
          "Privada: **queixa** do ofendido ou de quem tenha qualidade para representá-lo; morto ou ausente, passa a **CADI**.",
          "Privada **subsidiária**: cabe se o MP não oferece denúncia no prazo.",
          "**Crime complexo** (art. 101): se algum elemento é crime de ação pública, cabe ação pública para o todo.",
        ],
      },
      {
        titulo: "Representação e decadência (arts. 102 e 103)",
        itens: [
          "A representação é **irretratável depois de oferecida a denúncia**.",
          "Decadência: **6 meses** do dia em que o ofendido **soube quem é o autor**; na subsidiária, do fim do prazo do MP.",
        ],
      },
      {
        titulo: "Renúncia (art. 104)",
        itens: [
          "Antes da queixa; **expressa ou tácita**; **unilateral** (não depende de aceitação).",
          "Tácita: ato **incompatível** com a vontade de processar.",
          "**Receber indenização** do dano causado pelo crime **não** é renúncia tácita.",
          "A renúncia em relação a um dos autores **se estende a todos** (CPP, art. 49).",
        ],
      },
      {
        titulo: "Perdão do ofendido (arts. 105 e 106)",
        itens: [
          "Só nos crimes de ação **privada**; **obsta o prosseguimento** da ação.",
          "Processual ou extraprocessual, **expresso ou tácito**.",
          "**Bilateral**: se o querelado **recusa**, não produz efeito.",
          "Concedido a um dos querelados, **aproveita a todos** (mas só extingue para quem aceitar). Concedido por um dos ofendidos, **não prejudica o direito dos outros**.",
          "Não cabe perdão **depois do trânsito em julgado** da condenação.",
        ],
      },
    ],
    pegadinhas: [
      "Perdão é unilateral (é bilateral; renúncia é que é unilateral).",
      "Receber indenização do dano equivale a renúncia tácita (não equivale).",
      "Perdão cabe na ação pública condicionada (só na privada).",
      "Perdão concedido por um dos ofendidos extingue a ação dos demais (não prejudica os outros).",
    ],
  },
  {
    topico: "Extinção da punibilidade e prescrição (CP, arts. 107 a 120)",
    ideia:
      "Decore a lista do art. 107 e a tabela do art. 109. Depois entenda as reduções (menor de 21 e maior de 70) e as causas que interrompem a prescrição. A banca cobra números.",
    blocos: [
      {
        titulo: "Causas de extinção (art. 107)",
        itens: [
          "**Morte** do agente.",
          "**Anistia, graça ou indulto**.",
          "Lei que não considera mais o fato crime (**abolitio criminis**).",
          "**Prescrição, decadência ou perempção**.",
          "**Renúncia** ao direito de queixa ou **perdão aceito**, nos crimes de ação privada.",
          "**Retratação** do agente, nos casos em que a lei admite.",
          "**Perdão judicial**, nos casos previstos em lei.",
          "**Art. 108** A extinção da punibilidade de crime que é pressuposto, elemento ou circunstância agravante de outro **não se estende** a este.",
        ],
      },
      {
        titulo: "Tabela da prescrição (art. 109)",
        itens: [
          "Pena máxima **superior a 12 anos**: prescreve em **20 anos**.",
          "**Mais de 8 até 12**: **16 anos**.",
          "**Mais de 4 até 8**: **12 anos**.",
          "**Mais de 2 até 4**: **8 anos**.",
          "**De 1 até 2**: **4 anos**.",
          "**Menos de 1 ano**: **3 anos**.",
          "Penas **restritivas de direitos**: mesmos prazos das privativas. **Multa** sozinha: **2 anos** (art. 114).",
        ],
      },
      {
        titulo: "Prescrição depois da condenação (art. 110)",
        itens: [
          "Depois do trânsito em julgado, regula-se pela **pena aplicada**, com os mesmos prazos; aumenta de **1/3** se o condenado é **reincidente**.",
          "Com trânsito para a acusação, conta pela pena aplicada, mas **não pode ter termo inicial anterior à denúncia ou queixa**.",
        ],
      },
      {
        titulo: "Começo do prazo (art. 111)",
        itens: [
          "Do dia em que o crime **se consumou**; na tentativa, do dia em que **cessou a atividade**; nos permanentes, do dia em que **cessou a permanência**.",
          "Bigamia e falsificação de registro civil: da data em que o fato **se tornou conhecido**.",
          "Crimes contra a dignidade sexual ou violentos contra **criança ou adolescente**: da data em que a vítima **faz 18 anos**, salvo se a ação já foi proposta.",
        ],
      },
      {
        titulo: "Redução, interrupção e outras regras (arts. 115 a 120)",
        itens: [
          "**Art. 115** Prazos caem **pela metade** se o agente era **menor de 21 na data do crime** ou **maior de 70 na data da sentença**.",
          "**Art. 117 interrompem** (o prazo recomeça do zero): **recebimento** da denúncia ou queixa; **pronúncia**; decisão que **confirma** a pronúncia; **publicação** de sentença ou acórdão condenatório recorrível; **início ou continuação** do cumprimento da pena; **reincidência**.",
          "**Art. 118** Penas mais leves prescrevem **com as mais graves**.",
          "**Art. 119** No concurso de crimes, a extinção incide sobre a pena **de cada um, isoladamente**.",
          "**Art. 120** A sentença que concede **perdão judicial** não conta para **reincidência**.",
        ],
      },
    ],
    pegadinhas: [
      "Redução pela metade para maior de 70 na data do crime (é na data da sentença; para o menor de 21 é na data do crime).",
      "Oferecimento da denúncia interrompe a prescrição (é o recebimento).",
      "Pena inferior a 1 ano prescreve em 2 anos (são 3; 2 anos é para multa sozinha).",
      "Extinção da punibilidade do crime-meio se estende ao crime-fim (não se estende, art. 108).",
    ],
  },
];
