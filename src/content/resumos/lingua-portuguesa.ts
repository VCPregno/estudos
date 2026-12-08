import type { Resumo } from "./index";

export const LINGUA_PORTUGUESA: Resumo[] = [
  {
    topico: "Análise, compreensão e interpretação de diversos tipos de textos verbais, não verbais, literários e não literários.",
    ideia:
      "Na Vunesp a resposta certa quase sempre é a que diz o mesmo que o texto com outras palavras. As erradas extrapolam, generalizam, invertem a relação de causa ou trocam a opinião do autor pela de alguém citado.",
    blocos: [
      {
        titulo: "Compreender x interpretar",
        itens: [
          "**Compreensão**: o que o texto **diz** (está escrito, você aponta a linha).",
          "**Interpretação**: o que se **conclui** do texto (não está escrito, mas o texto sustenta).",
          "Enunciado com \"de acordo com o texto\", \"segundo o autor\": compreensão. Com \"infere-se\", \"conclui-se\", \"depreende-se\": interpretação.",
        ],
      },
      {
        titulo: "Método em 4 passos",
        itens: [
          "1. Leia **o enunciado antes** do texto: saiba o que procurar.",
          "2. Leia o texto inteiro uma vez e marque a **ideia de cada parágrafo** em 3 ou 4 palavras.",
          "3. Para cada alternativa, **volte ao trecho** e confira. Não responda de memória.",
          "4. Elimine pelas palavras perigosas: **sempre, nunca, todos, apenas, somente, exclusivamente, necessariamente**.",
        ],
      },
      {
        titulo: "Os 4 erros clássicos das alternativas",
        itens: [
          "**Extrapolação**: vai além do que o texto permite (acrescenta informação nova).",
          "**Redução**: pega um detalhe e trata como se fosse o texto todo.",
          "**Contradição**: diz o oposto do texto, muitas vezes com uma negação escondida.",
          "**Troca de voz**: atribui ao autor a opinião de alguém que ele cita (ou o contrário).",
        ],
      },
      {
        titulo: "Textos não verbais e literários",
        itens: [
          "**Charge e tirinha**: o humor vem da **quebra de expectativa** ou da crítica a um fato atual. Leia imagem e fala juntas; a resposta costuma ser a crítica implícita.",
          "**Gráfico e tabela**: confira números e unidades; a armadilha é **comparar o que não está comparado**.",
          "**Literário** (crônica, conto, poema): atenção a sentido figurado, ironia e ao tom (humor, nostalgia, crítica).",
        ],
      },
    ],
    pegadinhas: [
      "Alternativa verdadeira no mundo real, mas que o texto não diz (extrapolação).",
      "Alternativa que copia palavras do texto e muda a relação entre elas.",
      "Generalização: o texto fala de \"alguns\" e a alternativa diz \"todos\".",
    ],
  },
  {
    topico: "Informações literais e inferências possíveis.",
    ideia:
      "Informação literal está escrita. Inferência é uma conclusão necessária a partir do que está escrito. Inferência válida não é palpite: se o texto não garante, está errada.",
    blocos: [
      {
        titulo: "Literal",
        itens: [
          "Está no texto, ainda que com sinônimos. Teste: você consegue **sublinhar** a frase que comprova?",
          "Cuidado com paráfrase que **troca um termo-chave** (\"aumentou\" por \"dobrou\", \"alguns\" por \"muitos\").",
        ],
      },
      {
        titulo: "Inferência",
        itens: [
          "Conclusão que **decorre necessariamente** do texto. Teste: se o texto for verdadeiro, a alternativa **tem** de ser verdadeira?",
          "**Pressuposto**: informação que vem marcada na própria frase. Em \"Ele **parou de** fumar\", pressupõe-se que fumava. Em \"Ele **ainda** mora lá\", que já morava. Marcadores: verbos como deixar de, continuar, voltar a; advérbios como ainda, já, também; adjetivos e orações adjetivas.",
          "**Subentendido**: insinuação que depende do contexto (\"Está calor aqui, hein?\" pode ser um pedido para abrir a janela). É do leitor, por isso a banca cobra menos e com cuidado.",
        ],
      },
      {
        titulo: "Como a Vunesp pergunta",
        itens: [
          "\"Depreende-se\", \"infere-se\", \"conclui-se\", \"é correto afirmar\": procure o que o texto **garante**, não o que ele **sugere vagamente**.",
          "Se duas alternativas parecem certas, fique com a **mais restrita** ao texto e descarte a mais ampla.",
        ],
      },
    ],
    pegadinhas: [
      "Inferência possível, mas não necessária (\"pode ser\" não serve; tem de ser).",
      "Confundir pressuposto (marcado na frase) com subentendido (depende do contexto).",
      "Alternativa com opinião do leitor sobre o tema, sem apoio no texto.",
    ],
  },
  {
    topico: "Ponto de vista do autor.",
    ideia:
      "A pergunta é sempre: o que o autor defende? Ache a tese (geralmente no primeiro ou no último parágrafo) e separe a voz do autor das vozes que ele cita para concordar ou rebater.",
    blocos: [
      {
        titulo: "Onde está a opinião",
        itens: [
          "**Tese**: a ideia que o autor quer provar. Costuma vir na **introdução** e ser retomada na **conclusão**.",
          "Marcas de opinião: adjetivos avaliativos (\"lamentável\", \"acertada\"), advérbios (\"infelizmente\", \"felizmente\"), verbos de opinião (\"parece\", \"é preciso\") e o **tom** (irônico, crítico, entusiasmado).",
          "Em **crônica e coluna**, o ponto de vista muitas vezes vem pela **ironia**: o autor diz o contrário do que pensa.",
        ],
      },
      {
        titulo: "Voz do autor x vozes citadas",
        itens: [
          "Citação, discurso indireto ou \"segundo especialistas\" **não é** necessariamente a opinião do autor.",
          "Concessão: \"**embora**\", \"**é verdade que**\", \"**ainda que**\" apresentam a ideia contrária que o autor reconhece e depois **refuta**. A tese vem depois do \"mas\".",
          "Conectivos de oposição (**mas, porém, contudo, no entanto**) quase sempre anunciam a posição real do autor.",
        ],
      },
      {
        titulo: "Como resolver",
        itens: [
          "Resuma o texto numa frase: \"o autor defende que...\". Depois procure a alternativa que diz isso.",
          "Descarte a que pega uma ideia que o autor **cita para rebater**.",
          "Descarte a que **radicaliza** o ponto de vista (o autor critica um aspecto e a alternativa diz que ele rejeita tudo).",
        ],
      },
    ],
    pegadinhas: [
      "Alternativa com a opinião de alguém citado no texto, atribuída ao autor.",
      "Alternativa com a ideia que vem antes do \"mas\" (a concessão, não a tese).",
      "Leitura literal de texto irônico.",
    ],
  },
  {
    topico: "Estruturação do texto: relações entre ideias; recursos de coesão.",
    ideia:
      "Coesão é o que liga as partes do texto: palavras que retomam outras (referencial) e conectivos que dão sentido à ligação (sequencial). A Vunesp pergunta o que um pronome retoma e que relação um conectivo estabelece.",
    blocos: [
      {
        titulo: "Coesão referencial (retomar e antecipar)",
        itens: [
          "**Pronomes**: \"o\", \"ela\", \"isso\", \"este/aquele\", \"cujo\", \"onde\". Para achar o referente, substitua o pronome pela palavra candidata e veja se a frase mantém o sentido.",
          "\"**Este**\" retoma o termo **mais próximo**; \"**aquele**\", o **mais distante**. \"Isto\" pode anunciar o que vem.",
          "**Sinônimos, hiperônimos e expressões** (\"o presidente\" → \"o mandatário\"; \"cão\" → \"o animal\").",
          "**Elipse**: omissão de termo já dito (\"Chegou cedo e [ele] saiu tarde\").",
        ],
      },
      {
        titulo: "Coesão sequencial: conectivos e o sentido que dão",
        itens: [
          "**Adição**: e, além disso, também, não só... mas também.",
          "**Oposição**: mas, porém, contudo, todavia, no entanto, entretanto. **Concessão**: embora, ainda que, mesmo que, apesar de.",
          "**Causa**: porque, já que, visto que, uma vez que. **Consequência**: tanto que, de modo que, de forma que.",
          "**Conclusão**: logo, portanto, por isso, assim. **Explicação**: pois (antes do verbo), porque, isto é.",
          "**Condição**: se, caso, desde que. **Finalidade**: para que, a fim de que. **Tempo**: quando, enquanto, assim que. **Comparação**: como, tal qual. **Conformidade**: conforme, segundo, consoante.",
        ],
      },
      {
        titulo: "Como a Vunesp cobra",
        itens: [
          "\"O termo destacado retoma...\": teste a substituição.",
          "\"Sem alteração de sentido, o conectivo pode ser substituído por...\": identifique a **relação** antes de olhar as opções.",
          "Cuidado com **pois**: entre vírgulas e depois do verbo é **conclusivo** (\"Estudou; passará, pois\"); antes do verbo é **explicativo**.",
        ],
      },
    ],
    pegadinhas: [
      "Trocar \"embora\" (concessão) por \"porque\" (causa) dizendo que mantém o sentido.",
      "Trocar conectivo de oposição por um de conclusão.",
      "Apontar como referente a palavra mais próxima quando o sentido exige outra.",
      "Ignorar a mudança de modo verbal: \"embora\" pede subjuntivo; \"mas\" não.",
    ],
  },
];
