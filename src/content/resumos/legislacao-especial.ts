import type { Resumo } from "./index";

export const LEGISLACAO_ESPECIAL: Resumo[] = [
  {
    topico: "Lei n.º 6.830/1980 (artigos 1º; 2º; 7º; 8º; 11; 37)",
    ideia:
      "Lei de Execução Fiscal, recortada no que o oficial de justiça faz: citação em 5 dias, ordem de penhora e o prazo de 10 dias para cumprir diligências (art. 37). O CPC só entra de forma subsidiária.",
    blocos: [
      {
        titulo: "O que é cobrado (arts. 1º e 2º)",
        itens: [
          "Execução da **Dívida Ativa** da União, Estados, DF, Municípios e respectivas **autarquias**, regida por esta lei e, **subsidiariamente, pelo CPC**.",
          "Dívida Ativa é a **tributária e a não tributária** (definidas na Lei 4.320/64), abrangendo atualização monetária, juros, multa de mora e encargos.",
          "A **inscrição** é ato de controle de legalidade feito pelo órgão competente e **suspende a prescrição por 180 dias** ou até a distribuição da execução, se esta vier antes.",
          "O **Termo de Inscrição** traz nome do devedor e corresponsáveis, valor e forma de cálculo dos juros, origem e fundamento, atualização, data e número da inscrição e o número do processo administrativo. A **Certidão de Dívida Ativa (CDA)** tem os mesmos elementos e pode ser **emendada ou substituída até a decisão de primeira instância**.",
        ],
      },
      {
        titulo: "O despacho inicial vale como ordem (art. 7º)",
        itens: [
          "Deferida a inicial, o despacho já ordena: **citação**; **penhora** (se não pagar nem garantir por depósito, fiança ou seguro garantia); **arresto** (se o executado não tiver domicílio ou se ocultar); **registro** da penhora ou arresto, sem custas; e **avaliação** dos bens.",
        ],
      },
      {
        titulo: "Citação (art. 8º)",
        itens: [
          "Prazo para o executado **pagar ou garantir a execução: 5 dias**.",
          "Regra: citação **pelo correio, com AR**, se a Fazenda não pedir outra forma.",
          "Considera-se feita na **entrega da carta** no endereço; sem data no AR, **10 dias após a entrega à agência postal**.",
          "AR não volta em **15 dias**: citação por **oficial de justiça ou por edital**.",
          "Edital: afixado na sede do juízo, publicado **uma só vez**, gratuitamente, com prazo de **30 dias**. Executado **ausente do país**: edital com prazo de **60 dias**.",
          "O **despacho que ordena a citação interrompe a prescrição**.",
        ],
      },
      {
        titulo: "Ordem da penhora (art. 11)",
        itens: [
          "1 **dinheiro** · 2 títulos da dívida pública e de crédito com cotação em bolsa · 3 pedras e metais preciosos · 4 **imóveis** · 5 navios e aeronaves · 6 **veículos** · 7 móveis ou semoventes · 8 direitos e ações.",
          "Excepcionalmente, a penhora pode recair sobre **estabelecimento** comercial, industrial ou agrícola, plantações ou edifícios em construção.",
          "O juiz manda **remover** o bem para depósito judicial, particular ou da Fazenda sempre que esta pedir.",
        ],
      },
      {
        titulo: "Para o oficial de justiça (art. 37)",
        itens: [
          "O auxiliar da justiça que, por ação ou omissão, **culposa ou dolosa**, prejudicar a execução responde **civil, penal e administrativamente**.",
          "O **oficial de justiça** deve cumprir as diligências em **10 dias**, salvo força maior justificada perante o juízo.",
        ],
      },
    ],
    pegadinhas: [
      "Prazo de 3 dias para pagar (isso é o CPC na execução comum; na LEF são 5 dias).",
      "Citação preferencial por oficial de justiça (a regra é correio com AR).",
      "Imóveis antes de títulos na ordem de penhora, ou veículos antes de imóveis.",
      "Prazo do oficial de 15 ou 30 dias (são 10 dias).",
      "Edital comum com 60 dias (60 é para executado ausente do país; o comum é 30).",
    ],
  },
];
