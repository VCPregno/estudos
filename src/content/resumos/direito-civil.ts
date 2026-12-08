import type { Resumo } from "./index";

export const DIREITO_CIVIL: Resumo[] = [
  {
    topico: "Pessoas naturais: personalidade, capacidade, direitos da personalidade e ausência (CC, arts. 1º a 25)",
    ideia:
      "Personalidade começa no nascimento com vida (nascituro tem direitos protegidos). Depois do Estatuto da Pessoa com Deficiência, absolutamente incapaz é só o menor de 16. A banca cobra a lista de emancipação, quem defende a personalidade do morto e a ordem da curadoria do ausente.",
    blocos: [
      {
        titulo: "Personalidade (arts. 1º, 2º, 6º a 8º)",
        itens: [
          "**Art. 1º** Toda pessoa é capaz de direitos e deveres na ordem civil.",
          "**Art. 2º** A personalidade começa do **nascimento com vida**; a lei põe a salvo, **desde a concepção**, os direitos do **nascituro**.",
          "**Art. 6º** A existência termina com a **morte**. Presume-se a morte do **ausente** quando a lei autoriza a **sucessão definitiva**.",
          "**Art. 7º Morte presumida sem decretação de ausência**: morte **extremamente provável** de quem estava em perigo de vida; ou desaparecido em campanha ou prisioneiro não encontrado em até **2 anos após o fim da guerra**. Só depois de esgotadas as buscas; a sentença fixa a **data provável** do falecimento.",
          "**Art. 8º Comoriência**: morrendo na mesma ocasião sem saber quem morreu primeiro, presumem-se **simultaneamente mortos**.",
        ],
      },
      {
        titulo: "Incapacidade (arts. 3º e 4º)",
        itens: [
          "**Absolutamente incapaz**: só o **menor de 16 anos**.",
          "**Relativamente incapazes**: maiores de **16 e menores de 18**; **ébrios habituais e viciados em tóxico**; quem, por causa transitória ou permanente, **não puder exprimir sua vontade**; **pródigos**.",
          "A capacidade dos **indígenas** é regulada por legislação especial.",
          "Deficiência, por si só, **não** gera incapacidade.",
        ],
      },
      {
        titulo: "Fim da menoridade e emancipação (art. 5º)",
        itens: [
          "Menoridade cessa aos **18 anos completos**.",
          "**Voluntária**: concessão dos **pais** (ou de um, na falta do outro), por **instrumento público**, **sem homologação judicial**, com o menor tendo **16 anos completos**.",
          "**Judicial**: sentença do juiz, **ouvido o tutor**, menor com 16 completos.",
          "**Legal**: **casamento**; **emprego público efetivo**; **colação de grau** em curso superior; **estabelecimento civil ou comercial** ou **relação de emprego** que dê ao menor com 16 completos **economia própria**.",
        ],
      },
      {
        titulo: "Registro e averbação (arts. 9º e 10)",
        itens: [
          "**Registram-se**: nascimentos, casamentos e óbitos; emancipação por outorga dos pais ou sentença; interdição; sentença de **ausência** e de **morte presumida**.",
          "**Averbam-se**: sentenças de nulidade/anulação de casamento, divórcio, separação e restabelecimento da sociedade conjugal; atos que declaram ou reconhecem **filiação**.",
        ],
      },
      {
        titulo: "Direitos da personalidade (arts. 11 a 21)",
        itens: [
          "São **intransmissíveis e irrenunciáveis**; seu exercício **não pode sofrer limitação voluntária**, salvo casos previstos em lei.",
          "**Art. 12** Pode-se exigir que cesse a ameaça ou lesão e pedir perdas e danos. **Morto**: legitimados o **cônjuge sobrevivente, parente em linha reta ou colateral até o 4º grau**.",
          "**Art. 13** Proibida a disposição do próprio corpo que cause **diminuição permanente** da integridade ou contrarie os bons costumes, **salvo exigência médica**; admitida para **transplante**.",
          "**Art. 14** Disposição **gratuita** do corpo para **depois da morte**, com objetivo científico ou altruístico, é válida e **revogável a qualquer tempo**.",
          "**Art. 15** Ninguém é constrangido a tratamento médico ou cirurgia **com risco de vida**.",
          "**Arts. 16 a 19** Direito ao **nome** (prenome e sobrenome); não pode ser exposto ao desprezo público, mesmo sem intenção difamatória; não se usa nome alheio em **propaganda comercial** sem autorização; **pseudônimo** de atividade lícita tem a mesma proteção.",
          "**Art. 20** Uso de imagem, palavra ou escritos pode ser proibido se atingir honra, boa fama ou respeitabilidade, ou tiver **fim comercial**, salvo autorização ou necessidade da justiça/ordem pública. **Morto ou ausente**: legitimados **cônjuge, ascendentes ou descendentes** (aqui **não** entram colaterais).",
          "**Art. 21** A vida privada da pessoa natural é **inviolável**.",
        ],
      },
      {
        titulo: "Ausência: curadoria dos bens (arts. 22 a 25)",
        itens: [
          "Pessoa desaparece do domicílio sem notícia e **sem deixar representante ou procurador**: o juiz, a pedido de **qualquer interessado ou do MP**, declara a ausência e nomeia **curador**.",
          "Também quando deixa mandatário que **não quer, não pode** continuar ou tem **poderes insuficientes**.",
          "Ordem do curador: **cônjuge** (se não separado judicialmente ou de fato há mais de **2 anos** antes da declaração) → **pais** → **descendentes** (os mais próximos antes dos mais remotos) → escolha do **juiz**.",
        ],
      },
    ],
    pegadinhas: [
      "Colocar deficiente mental ou quem não pode exprimir vontade como absolutamente incapaz (hoje é relativamente; absolutamente só o menor de 16).",
      "Emancipação pelos pais exige homologação judicial (não exige; basta instrumento público).",
      "Art. 20 com colaterais até o 4º grau (isso é o art. 12; no art. 20 só cônjuge, ascendentes e descendentes).",
      "Disposição do corpo para depois da morte irrevogável ou onerosa (é gratuita e revogável a qualquer tempo).",
      "Curadoria do ausente: descendentes antes dos pais (a ordem é cônjuge, pais, descendentes).",
    ],
  },
  {
    topico: "Pessoas jurídicas: classificação, início, desconsideração, associações e fundações (CC, arts. 40 a 45, 49, 50, 53 e 62)",
    ideia:
      "Saiba as listas (direito público interno, externo e privado), quando nasce a PJ privada (registro) e os requisitos da desconsideração: abuso por desvio de finalidade ou confusão patrimonial.",
    blocos: [
      {
        titulo: "Classificação (arts. 40 a 42 e 44)",
        itens: [
          "**Direito público interno**: União; Estados, DF e Territórios; Municípios; **autarquias, inclusive associações públicas**; demais entidades de caráter público criadas por lei.",
          "**Direito público externo**: Estados estrangeiros e todas as pessoas regidas pelo direito internacional público.",
          "**Direito privado**: associações; sociedades; fundações; organizações religiosas; partidos políticos; empreendimentos de economia solidária. (A EIRELI saiu da lista.)",
          "Organizações religiosas: criação e funcionamento **livres**; o poder público não pode negar reconhecimento ou registro.",
        ],
      },
      {
        titulo: "Responsabilidade e início (arts. 43 e 45)",
        itens: [
          "**Art. 43** PJ de direito público interno responde pelos danos que seus agentes causarem nessa qualidade, com **regresso** contra o agente que agiu com **culpa ou dolo**.",
          "**Art. 45** A PJ de direito privado começa a existir com a **inscrição do ato constitutivo no registro** (com autorização do Executivo, quando necessária).",
          "Prazo para anular a constituição por defeito: **decadência em 3 anos**, contados da publicação da inscrição.",
        ],
      },
      {
        titulo: "Administração e desconsideração (arts. 49 e 50)",
        itens: [
          "**Art. 49** Faltando administração, o juiz, a pedido de **qualquer interessado**, nomeia **administrador provisório**.",
          "**Art. 50** Abuso da personalidade = **desvio de finalidade** ou **confusão patrimonial**. O juiz, a pedido da **parte ou do MP** (quando intervier), estende os efeitos aos bens de **administradores ou sócios beneficiados** pelo abuso.",
          "**Desvio de finalidade**: usar a PJ com o propósito de **lesar credores** ou praticar ilícitos.",
          "**Confusão patrimonial**: sociedade paga obrigações do sócio (ou o contrário) repetidamente; transferência de ativos ou passivos sem contraprestação; outros atos contra a autonomia patrimonial.",
          "Vale também ao contrário (**desconsideração inversa**).",
          "**Grupo econômico**, por si só, **não** autoriza. Expandir ou mudar a finalidade da atividade **não** é desvio de finalidade.",
          "Juiz **não** desconsidera de ofício.",
        ],
      },
      {
        titulo: "Associações e fundações (arts. 53 e 62)",
        itens: [
          "**Associação**: união de pessoas para **fins não econômicos**; entre os associados **não há direitos e obrigações recíprocos**.",
          "**Fundação**: o instituidor faz, por **escritura pública ou testamento**, **dotação especial de bens livres**, especificando o fim.",
          "Fins permitidos: assistência social; cultura e patrimônio histórico e artístico; educação; saúde; segurança alimentar; meio ambiente; pesquisa científica e tecnologia; ética, cidadania, democracia e direitos humanos; atividades religiosas.",
        ],
      },
    ],
    pegadinhas: [
      "PJ privada começa com o ato constitutivo (começa com a inscrição no registro).",
      "Desconsideração decretada de ofício (exige requerimento da parte ou do MP).",
      "Grupo econômico basta para desconsiderar (não basta).",
      "Fundação criada por instrumento particular (escritura pública ou testamento).",
      "Associados têm direitos e obrigações recíprocos (não têm).",
    ],
  },
];
