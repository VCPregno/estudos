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
];
