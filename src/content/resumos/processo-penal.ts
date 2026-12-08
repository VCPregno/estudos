import type { Resumo } from "./index";

export const PROCESSO_PENAL: Resumo[] = [
  {
    topico: "Ação penal: titularidade, representação, queixa, renúncia, perdão e perempção (CPP, arts. 24 a 42)",
    ideia:
      "Ação pública é do MP (denúncia), às vezes dependendo de representação da vítima ou requisição do Ministro da Justiça. Ação privada é da vítima (queixa), com prazo decadencial de 6 meses. O MP nunca desiste da ação que propôs.",
    blocos: [
      {
        titulo: "Ação pública (arts. 24 a 27)",
        itens: [
          "Promovida por **denúncia do MP**. Quando a lei exigir, depende de **requisição do Ministro da Justiça** ou de **representação do ofendido** (ou de quem tenha qualidade para representá-lo).",
          "Morte ou ausência do ofendido: o direito de representação passa ao **cônjuge, ascendente, descendente ou irmão** (CADI, nessa ordem).",
          "Crime contra patrimônio ou interesse da **União, Estado ou Município**: ação **pública**.",
          "**Art. 25** A representação é **irretratável depois de oferecida a denúncia** (antes, pode retratar).",
          "**Art. 27** **Qualquer pessoa** pode provocar o MP, dando informações por escrito sobre o fato e a autoria.",
        ],
      },
      {
        titulo: "Arquivamento e acordo de não persecução (arts. 28 e 28-A)",
        itens: [
          "O arquivamento do inquérito passa pelo controle previsto no art. 28 (texto alterado pela Lei 13.964/2019 e interpretado pelo STF): leia a redação atual na lei seca abaixo.",
          "**ANPP (art. 28-A)**: cabe se não for caso de arquivamento, o investigado **confessar formal e circunstancialmente**, o crime for **sem violência ou grave ameaça** e a **pena mínima for inferior a 4 anos**.",
          "Não cabe ANPP: quando couber **transação penal**; investigado **reincidente** ou com conduta criminal habitual; beneficiado nos **5 anos** anteriores por ANPP, transação ou suspensão condicional; crimes de **violência doméstica/familiar** ou contra a mulher por razões da condição de sexo feminino.",
        ],
      },
      {
        titulo: "Ação privada subsidiária da pública (art. 29)",
        itens: [
          "Cabe se o **MP não oferecer denúncia no prazo legal** (inércia, não arquivamento).",
          "O MP pode **aditar** a queixa, **repudiá-la** e oferecer denúncia substitutiva, intervir em todos os termos, fornecer provas, recorrer e, se o querelante for negligente, **retomar a ação como parte principal**.",
        ],
      },
      {
        titulo: "Ação privada e queixa (arts. 30 a 37)",
        itens: [
          "**Art. 30** Ofendido ou quem tenha qualidade para representá-lo intenta a ação por **queixa**.",
          "**Art. 31** Morte ou ausência declarada: **CADI** (cônjuge, ascendente, descendente, irmão). **Art. 36**: havendo mais de um, prefere o cônjuge, depois o parente mais próximo nessa ordem; qualquer um pode prosseguir se o querelante desistir ou abandonar.",
          "**Art. 32** Ofendido pobre: o juiz nomeia advogado para promover a ação.",
          "**Art. 33** Ofendido menor de 18 ou com doença mental, sem representante legal ou com interesses colidentes: **curador especial**, nomeado de ofício ou a pedido do MP.",
          "**Art. 37** Fundações, associações e sociedades legalmente constituídas: representadas por quem o estatuto designar (ou, no silêncio, pelos diretores ou sócios-gerentes).",
        ],
      },
      {
        titulo: "Decadência e forma da representação (arts. 38 e 39)",
        itens: [
          "Prazo de **6 meses** para queixa ou representação, contados do dia em que o ofendido **souber quem é o autor do crime**.",
          "Na ação privada subsidiária, os 6 meses contam do dia em que **se esgota o prazo do MP** para denunciar.",
          "A representação pode ser feita **pessoalmente ou por procurador com poderes especiais**, de forma **escrita ou oral**, ao **juiz, ao MP ou à autoridade policial**. Não exige forma rígida.",
        ],
      },
      {
        titulo: "Denúncia/queixa e indisponibilidade (arts. 40 a 42)",
        itens: [
          "**Art. 40** Juiz ou tribunal que encontrar crime de ação pública em autos ou papéis remete cópias ao **MP**.",
          "**Art. 41** Requisitos: exposição do fato com **todas as suas circunstâncias**, **qualificação** do acusado (ou esclarecimentos que permitam identificá-lo), **classificação do crime** e, quando necessário, **rol de testemunhas**.",
          "**Art. 42** O **MP não pode desistir** da ação penal (indisponibilidade).",
        ],
      },
      {
        titulo: "Atenção: renúncia, perdão e perempção",
        itens: [
          "O título do tópico cita esses institutos, mas eles ficam nos arts. 48 a 60 do CPP e nos arts. 104 a 106 do CP (tópico de Direito Penal). Aqui caem a titularidade, a representação e a queixa.",
        ],
      },
    ],
    pegadinhas: [
      "Representação retratável até a sentença (só até o oferecimento da denúncia).",
      "Decadência contada da data do crime (conta do conhecimento da autoria).",
      "Ação privada subsidiária cabível após arquivamento (cabe só na inércia do MP).",
      "MP pode desistir da ação penal pública (não pode).",
      "Representação só por escrito e só ao delegado (pode ser oral, ao juiz, MP ou autoridade policial).",
    ],
  },
  {
    topico: "Extinção da punibilidade no processo e ação civil ex delicto (CPP, arts. 61 a 68)",
    ideia:
      "Extinta a punibilidade, o juiz declara de ofício (a morte só com certidão de óbito). A vítima pode cobrar o dano no cível executando a condenação penal ou por ação própria; certas absolvições fazem coisa julgada no cível e outras não.",
    blocos: [
      {
        titulo: "Extinção da punibilidade (arts. 61 e 62)",
        itens: [
          "Em **qualquer fase** do processo, reconhecida a extinção da punibilidade, o juiz declara **de ofício**.",
          "A requerimento do MP, querelante ou réu: autua em apartado, ouve a parte contrária, pode colher prova em até **5 dias** e decide em **5 dias** ou deixa para a sentença final.",
          "**Morte do acusado**: só à vista da **certidão de óbito** e **depois de ouvido o MP**.",
        ],
      },
      {
        titulo: "Execução e ação civil (arts. 63 e 64)",
        itens: [
          "Transitada em julgado a **condenação**, o ofendido, seu representante ou **herdeiros** podem **executá-la no cível** para reparar o dano.",
          "A execução pode usar o **valor mínimo fixado na sentença** (art. 387, IV), sem prejuízo de liquidar o dano efetivamente sofrido.",
          "**Art. 64** A ação de ressarcimento pode ser proposta no cível contra o autor do crime e, se for o caso, contra o **responsável civil**.",
          "Proposta a ação penal, o juiz cível **pode suspender** a ação civil até o julgamento definitivo da penal (faculdade, não obrigação).",
        ],
      },
      {
        titulo: "O que faz e o que não faz coisa julgada no cível (arts. 65 a 67)",
        itens: [
          "**Faz coisa julgada**: sentença penal que reconhece **estado de necessidade, legítima defesa, estrito cumprimento do dever legal ou exercício regular de direito** (excludentes de ilicitude).",
          "**Art. 66** Mesmo com absolvição, cabe ação civil se **não** tiver sido **categoricamente reconhecida a inexistência material do fato**.",
          "**Não impedem a ação civil (art. 67)**: o **arquivamento** do inquérito; a decisão que julga **extinta a punibilidade**; a absolvição porque **o fato não constitui crime**.",
        ],
      },
      {
        titulo: "Vítima pobre (art. 68)",
        itens: [
          "Sendo pobre o titular do direito à reparação, a execução (art. 63) ou a ação civil (art. 64) é promovida, **a seu requerimento**, pelo **MP**.",
        ],
      },
    ],
    pegadinhas: [
      "Extinção da punibilidade depende de requerimento (é de ofício).",
      "Morte do réu provada por qualquer meio (só certidão de óbito, ouvido o MP).",
      "Absolvição por falta de provas impede a ação civil (não impede; só a inexistência material do fato categoricamente reconhecida).",
      "Arquivamento do inquérito impede a ação civil (não impede).",
      "Juiz cível é obrigado a suspender a ação civil (é faculdade).",
    ],
  },
  {
    topico: "Competência pelo lugar da infração e pelo domicílio do réu (CPP, arts. 69 a 74)",
    ideia:
      "No processo penal a regra é o lugar da consumação (teoria do resultado), ao contrário do CP, que usa a ubiquidade para o lugar do crime. Domicílio do réu é critério subsidiário, salvo na ação exclusivamente privada, em que o querelante pode escolher.",
    blocos: [
      {
        titulo: "O que determina a competência (art. 69)",
        itens: [
          "Lugar da infração · domicílio ou residência do réu · natureza da infração · distribuição · conexão ou continência · prevenção · prerrogativa de função.",
        ],
      },
      {
        titulo: "Lugar da infração (arts. 70 e 71)",
        itens: [
          "Regra: lugar onde **se consumar** a infração; na **tentativa**, onde foi praticado o **último ato de execução**.",
          "Execução iniciada no Brasil e consumada fora: lugar do **último ato de execução no Brasil**.",
          "Último ato de execução fora do Brasil: juiz do lugar onde o crime produziu ou **devia produzir** o resultado.",
          "Divisa incerta entre jurisdições: **prevenção**.",
          "**Estelionato** (CP, art. 171) por depósito, cheque sem fundos ou com pagamento frustrado, ou transferência de valores: **domicílio da vítima**; várias vítimas, prevenção.",
          "**Art. 71** Crime **continuado ou permanente** em mais de uma jurisdição: **prevenção**.",
        ],
      },
      {
        titulo: "Domicílio do réu (arts. 72 e 73)",
        itens: [
          "Lugar da infração **desconhecido**: domicílio ou residência do réu.",
          "Réu com mais de uma residência: prevenção. Sem residência certa ou paradeiro ignorado: o juiz que **primeiro tomar conhecimento** do fato.",
          "**Ação exclusivamente privada**: o querelante pode preferir o domicílio ou a residência do réu, **mesmo conhecendo o lugar da infração**.",
        ],
      },
      {
        titulo: "Natureza da infração (art. 74)",
        itens: [
          "Regulada pelas leis de organização judiciária, salvo a competência do **Tribunal do Júri**.",
          "Júri: crimes **dolosos contra a vida**, consumados ou tentados: homicídio, induzimento/instigação ao suicídio ou automutilação, infanticídio e aborto.",
          "Desclassificação para crime de outro juiz: o processo vai a ele, **salvo** se o primeiro for de jurisdição **mais graduada** (aí a competência se prorroga).",
        ],
      },
    ],
    pegadinhas: [
      "Competência pelo lugar da ação ou omissão (no CPP é o da consumação; a ubiquidade é do CP).",
      "Tentativa pelo lugar onde o resultado deveria ocorrer (é o do último ato de execução).",
      "Crime continuado ou permanente resolvido pelo domicílio do réu (é prevenção).",
      "Querelante na ação privada subsidiária pode escolher o domicílio do réu (só na exclusivamente privada).",
    ],
  },
  {
    topico: "Impedimento e suspeição de serventuários e funcionários da justiça (CPP, arts. 112 e 274)",
    ideia:
      "Dois artigos curtos e muito cobrados para o cargo: os servidores da justiça também estão sujeitos a impedimento e suspeição, como o juiz.",
    blocos: [
      {
        titulo: "Art. 112",
        itens: [
          "O **juiz**, o **MP**, os **serventuários ou funcionários de justiça** e os **peritos ou intérpretes** devem **se abster** de servir quando houver incompatibilidade ou impedimento legal, **declarando nos autos**.",
          "Se não se abstiverem, **as partes podem arguir**, seguindo o procedimento da **exceção de suspeição**.",
        ],
      },
      {
        titulo: "Art. 274",
        itens: [
          "As regras de **suspeição dos juízes** se estendem aos **serventuários e funcionários da justiça**, **no que lhes for aplicável**.",
          "Na prática: as hipóteses dos arts. 252 a 254 do CPP (parentesco, amizade íntima, inimizade capital, interesse na causa) valem para o oficial de justiça, adaptadas ao cargo.",
        ],
      },
    ],
    pegadinhas: [
      "Dizer que impedimento de serventuário só pode ser declarado pelo juiz (o próprio servidor deve declarar e se abster).",
      "Dizer que as regras de suspeição do juiz não alcançam funcionários da justiça.",
    ],
  },
  {
    topico: "Medidas assecuratórias: sequestro de bens (CPP, arts. 125 a 131)",
    ideia:
      "Sequestro recai sobre bens adquiridos com o proveito do crime, mesmo já transferidos a terceiros. Basta indício veemente. É levantado se a ação penal não vier em 60 dias.",
    blocos: [
      {
        titulo: "Cabimento e requisitos (arts. 125 e 126)",
        itens: [
          "Cabe sequestro dos **bens imóveis** adquiridos pelo indiciado **com os proventos da infração**, **ainda que já transferidos a terceiro**.",
          "Basta a existência de **indícios veementes** da proveniência ilícita.",
        ],
      },
      {
        titulo: "Quem pede e quando (arts. 127 a 129)",
        itens: [
          "O juiz decreta **de ofício**, a requerimento do **MP** ou do **ofendido**, ou por **representação da autoridade policial**.",
          "Em **qualquer fase** do processo, **ou antes** de oferecida a denúncia ou queixa.",
          "Feito o sequestro, o juiz manda **inscrever no Registro de Imóveis**.",
          "Autuado **em apartado**; admite **embargos de terceiro**.",
        ],
      },
      {
        titulo: "Embargos (art. 130)",
        itens: [
          "Pelo **acusado**: os bens não foram adquiridos com os proventos da infração.",
          "Pelo **terceiro adquirente a título oneroso**: comprou de **boa-fé**.",
          "Esses embargos só são decididos **depois do trânsito em julgado da condenação**.",
        ],
      },
      {
        titulo: "Levantamento (art. 131)",
        itens: [
          "Ação penal não proposta em **60 dias** da conclusão da diligência.",
          "Terceiro adquirente presta **caução**.",
          "Extinção da punibilidade ou **absolvição** transitada em julgado.",
        ],
      },
    ],
    pegadinhas: [
      "Sequestro só depois da denúncia (cabe até antes).",
      "Exige prova cabal da origem ilícita (bastam indícios veementes).",
      "Prazo de 30 dias para a ação penal (são 60).",
      "Embargos do terceiro de boa-fé julgados antes da sentença (só após o trânsito em julgado da condenação).",
    ],
  },
];
