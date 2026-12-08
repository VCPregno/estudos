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
  {
    topico: "Resolução n.º 354/2020 do Conselho Nacional de Justiça (artigos 1º; 8º a 10)",
    ideia:
      "A resolução do CNJ que permite audiências por vídeo e comunicação de atos por meio eletrônico. Para o oficial: citação e intimação podem ser cumpridas por WhatsApp, e-mail ou redes, com comprovante ou certidão detalhada.",
    blocos: [
      {
        titulo: "Âmbito (art. 1º)",
        itens: [
          "Regulamenta audiências e sessões por **videoconferência e telepresenciais** e a **comunicação eletrônica** de atos processuais.",
          "Vale para 1ª e 2ª instâncias das Justiças **Estadual, Federal, do Trabalho, Militar e Eleitoral** e para os **Tribunais Superiores**, **exceto o STF**.",
        ],
      },
      {
        titulo: "Citação e intimação eletrônicas (arts. 8º e 9º)",
        itens: [
          "Onde cabe citação ou intimação pelo **correio, por oficial de justiça ou pelo escrivão**, o ato pode ser cumprido por **meio eletrônico** que assegure que o destinatário **tomou conhecimento**.",
          "As citações e intimações por meio eletrônico **previstas em lei** (CPC, art. 246, V, e Lei 11.419/2006) seguem a lei, não a resolução.",
          "Partes e terceiros informam, na **primeira intervenção**, endereços eletrônicos e os mantêm atualizados.",
          "Quem pede a citação ou intimação deve fornecer os dados para contato por **aplicativo de mensagens, redes sociais e e-mail**, salvo impossibilidade.",
        ],
      },
      {
        titulo: "Como se documenta (art. 10)",
        itens: [
          "Por **comprovante de envio e recebimento**, com dia e hora, **ou** por **certidão detalhada** de como o destinatário foi identificado e tomou conhecimento.",
          "Pode ser cumprido pela **secretaria do juízo ou pelos oficiais de justiça**.",
          "É **vedado** usar **mensagens públicas**, **salvo ocultação**.",
        ],
      },
    ],
    pegadinhas: [
      "A resolução se aplica ao STF (é a exceção).",
      "Comunicação eletrônica por mensagem pública sempre proibida (é permitida em caso de ocultação).",
      "Só a secretaria pode cumprir por meio eletrônico (oficiais de justiça também podem).",
      "Exige comprovante e certidão cumulativamente (é um ou outro).",
    ],
  },
  {
    topico: "Tomo I – Capítulo I: (art. 1º a 4º)",
    ideia:
      "Abertura das Normas da Corregedoria: missão, princípios e instrumentos de gestão. Cai como lista; leia os incisos do art. 2º mais de uma vez.",
    blocos: [
      {
        titulo: "Missão (art. 1º)",
        itens: [
          "A Corregedoria se alinha às diretrizes do **CNJ**, da Presidência, do Conselho Superior da Magistratura e do Órgão Especial do TJ-SP, por um Judiciário voltado à **eficiência**, reconhecido como instrumento de **justiça, equidade e paz social**.",
        ],
      },
      {
        titulo: "Princípios institucionais (art. 2º)",
        itens: [
          "**Eticidade** · **imparcialidade** · **probidade** · **transparência** administrativa e processual · aperfeiçoamento da **qualidade e produtividade** · satisfação e bom atendimento do usuário, **sem discriminação** · **celeridade** processual · **acessibilidade** · responsabilidade **social e ambiental** · responsabilidade na **gestão da informação** · **credibilidade** · aprimoramento dos **canais de comunicação** · **modernização tecnológica**.",
          "Observância **obrigatória, contínua e permanente**; regem a atuação normativa, orientadora, reorganizadora, fiscalizadora e disciplinar-punitiva.",
        ],
      },
      {
        titulo: "Conciliação (art. 3º)",
        itens: [
          "A Corregedoria **estimula a conciliação**, divulga decisões predominantes em litígios recorrentes e incentiva o debate sobre **dignidade da pessoa** e direitos fundamentais, para **prevenir conflitos**.",
        ],
      },
      {
        titulo: "Instrumentos de gestão (art. 4º)",
        itens: [
          "Desconcentração das decisões em **reuniões periódicas coordenadas pelo escrivão judicial**; gestão por atividades; procedimentos simplificados e padronizados.",
          "Cultura de melhoria contínua; **cooperação e urbanidade** entre servidores; excelência no atendimento.",
          "**Treinamento** e **revezamento** de atribuições para que todos dominem os serviços da unidade; identificação de talentos.",
          "Satisfação do usuário: serviço célere, canal para críticas e reclamações, **trato cortês** e **linguagem clara e acessível**.",
          "Coordenação e responsabilidade do **escrivão judicial**, com fiscalização do **Juiz Corregedor Permanente**, que pode indicar servidores para **elogio em ficha funcional**.",
        ],
      },
    ],
    pegadinhas: [
      "Colocar \"publicidade\" ou \"legalidade\" entre os princípios do art. 2º (a lista fala em transparência e probidade).",
      "Dizer que as reuniões periódicas são coordenadas pelo juiz (é o escrivão judicial).",
      "Dizer que os instrumentos de gestão afastam as rotinas das Normas de Serviço (não afastam).",
    ],
  },
];
