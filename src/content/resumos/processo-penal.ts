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
];
