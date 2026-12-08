import type { Resumo } from "./index";

export const PROCESSO_CIVIL: Resumo[] = [
  {
    topico: "Normas fundamentais do processo civil (CPC, arts. 1º a 11)",
    ideia:
      "Os 11 primeiros artigos do CPC são a \"constituição\" do processo: dizem como o processo começa, que o juiz não pode surpreender ninguém e que todos (juiz incluído) devem cooperar, agir de boa-fé e buscar solução consensual.",
    blocos: [
      {
        titulo: "Como o processo anda",
        itens: [
          "**Art. 1º** O processo civil segue os valores e normas da Constituição.",
          "**Art. 2º** Começa por **iniciativa da parte** (inércia) e se desenvolve por **impulso oficial**, salvo exceções legais.",
          "**Art. 4º** As partes têm direito à solução **integral do mérito** em prazo razoável, **incluída a atividade satisfativa** (execução/cumprimento também conta).",
        ],
      },
      {
        titulo: "Acesso à justiça e solução consensual (art. 3º)",
        itens: [
          "Não se exclui da apreciação jurisdicional **ameaça ou lesão** a direito.",
          "A **arbitragem** é permitida, na forma da lei.",
          "O Estado promove, **sempre que possível**, a solução consensual.",
          "Conciliação, mediação e outros métodos devem ser estimulados por **juízes, advogados, defensores e MP**, **inclusive no curso do processo**.",
        ],
      },
      {
        titulo: "Deveres de todos que participam",
        itens: [
          "**Art. 5º** Boa-fé: vale para **qualquer um** que participe do processo, não só as partes.",
          "**Art. 6º** Cooperação: **todos os sujeitos** cooperam para uma decisão de mérito justa, efetiva e em tempo razoável.",
          "**Art. 7º** Paridade de tratamento (direitos, meios de defesa, ônus, deveres, sanções); o juiz zela pelo **efetivo contraditório**.",
          "**Art. 8º** O juiz atende aos fins sociais e ao bem comum, resguardando a **dignidade da pessoa humana** e observando proporcionalidade, razoabilidade, legalidade, publicidade e eficiência.",
        ],
      },
      {
        titulo: "Contraditório e vedação da decisão-surpresa",
        itens: [
          "**Art. 9º** Não se decide **contra** uma parte sem ouvi-la antes.",
          "Exceções do art. 9º: **tutela provisória de urgência**; **tutela da evidência** do art. 311, II e III; decisão do art. 701 (**monitória**).",
          "**Art. 10** Nenhum juiz, em **grau algum** de jurisdição, decide com base em fundamento sobre o qual as partes não puderam se manifestar, **ainda que seja matéria que ele deva conhecer de ofício**.",
        ],
      },
      {
        titulo: "Publicidade e fundamentação (art. 11)",
        itens: [
          "Julgamentos **públicos** e decisões **fundamentadas**, sob pena de **nulidade**.",
          "Em segredo de justiça, pode ser autorizada a presença só das **partes, advogados, defensores públicos ou MP**.",
        ],
      },
    ],
    pegadinhas: [
      "Trocar \"impulso oficial\" por \"impulso das partes\" no art. 2º.",
      "Dizer que o art. 10 não vale para matéria de ordem pública (vale: mesmo o que o juiz conhece de ofício precisa de oitiva prévia).",
      "Incluir a tutela de urgência como exigindo oitiva prévia (é exceção ao art. 9º).",
      "Dizer que a boa-fé obriga \"apenas as partes\" (é qualquer participante).",
    ],
  },
  {
    topico: "Jurisdição, ação, limites da jurisdição nacional e cooperação internacional (CPC, arts. 13 a 18, 21 a 27 e 36)",
    ideia:
      "Três perguntas: que norma processual vale (a brasileira, aplicada de imediato), quem pode pedir (interesse e legitimidade) e quando o juiz brasileiro pode ou deve julgar causas com elemento estrangeiro.",
    blocos: [
      {
        titulo: "Jurisdição e norma processual",
        itens: [
          "**Art. 13** Vale a norma processual brasileira, ressalvados tratados.",
          "**Art. 14** A norma processual **não retroage** e se aplica **imediatamente** aos processos em curso, respeitando atos já praticados (isolamento dos atos).",
          "**Art. 15** Faltando norma em processo **eleitoral, trabalhista ou administrativo**, o CPC se aplica **supletiva e subsidiariamente**.",
          "**Art. 16** A jurisdição civil é exercida por juízes e tribunais em **todo o território nacional**.",
        ],
      },
      {
        titulo: "Ação",
        itens: [
          "**Art. 17** Para postular: **interesse e legitimidade** (as duas, só).",
          "**Art. 18** Ninguém pleiteia direito alheio em nome próprio, **salvo autorização do ordenamento** (legitimação extraordinária). O substituído pode intervir como **assistente litisconsorcial**.",
        ],
      },
      {
        titulo: "Competência internacional CONCORRENTE (arts. 21 e 22)",
        itens: [
          "Pode julgar aqui **ou** lá fora. Art. 21: **réu domiciliado no Brasil** (qualquer nacionalidade); **obrigação** a ser cumprida no Brasil; **fato ou ato** ocorrido no Brasil.",
          "PJ estrangeira com **agência, filial ou sucursal** aqui é considerada domiciliada no Brasil.",
          "Art. 22: **alimentos** (credor com domicílio ou residência no Brasil, ou réu com bens/renda aqui); **consumo** com consumidor domiciliado/residente no Brasil; partes que se submetem à jurisdição brasileira, **expressa ou tacitamente**.",
        ],
      },
      {
        titulo: "Competência internacional EXCLUSIVA (art. 23)",
        itens: [
          "Só o Brasil julga: **imóveis situados no Brasil**.",
          "**Sucessão**: confirmação de testamento particular, inventário e partilha de **bens situados no Brasil**, ainda que o falecido seja estrangeiro ou morasse fora.",
          "**Divórcio, separação e dissolução de união estável**: partilha de **bens situados no Brasil**, idem.",
        ],
      },
      {
        titulo: "Litispendência e eleição de foro (arts. 24 e 25)",
        itens: [
          "Ação no exterior **não induz litispendência** aqui e não impede o juiz brasileiro de julgar a mesma causa (ressalvados tratados).",
          "Cláusula de **foro exclusivo estrangeiro** em contrato internacional afasta o juiz brasileiro, se **arguida pelo réu na contestação**. Não vale para as hipóteses de competência exclusiva.",
        ],
      },
      {
        titulo: "Cooperação internacional (arts. 26, 27 e 36)",
        itens: [
          "Regida por **tratado**; sem tratado, pode ocorrer por **reciprocidade** manifestada por via diplomática. **Não se exige reciprocidade para homologar sentença estrangeira.**",
          "Princípios: devido processo no Estado requerente, igualdade entre nacionais e estrangeiros (com assistência judiciária), publicidade (salvo sigilo), **autoridade central** e espontaneidade na troca de informações.",
          "Na falta de designação específica, a autoridade central é o **Ministério da Justiça**.",
          "Objeto (art. 27): citação, intimação e notificação; provas e informações; homologação e cumprimento de decisão; medida de urgência; assistência jurídica; qualquer medida não proibida.",
          "**Art. 36** Carta rogatória no **STJ** é procedimento de **jurisdição contenciosa**; a defesa só discute os requisitos para a decisão produzir efeito no Brasil; **é vedada a revisão do mérito**.",
        ],
      },
    ],
    pegadinhas: [
      "Colocar imóvel no Brasil como competência concorrente (é exclusiva).",
      "Dizer que ação no exterior gera litispendência no Brasil.",
      "Exigir reciprocidade para homologação de sentença estrangeira.",
      "Dizer que a norma processual nova retroage ou só vale para processos novos (aplica-se de imediato aos em curso, sem retroagir).",
    ],
  },
  {
    topico: "Competência, incompetência e conflito de competência (CPC, arts. 42 a 53 e 64 a 66)",
    ideia:
      "A regra geral é o domicílio do réu (art. 46), com exceções que a banca adora (imóvel, inventário, incapaz, família, alimentos, idoso). Incompetência se alega na contestação: a absoluta a qualquer tempo, a relativa prorroga se ninguém alegar.",
    blocos: [
      {
        titulo: "Regras de base (arts. 42 a 45)",
        itens: [
          "**Art. 42** Causa cível é julgada pelo juiz nos limites da sua competência; as partes podem instituir **juízo arbitral**.",
          "**Art. 43** A competência se fixa no **registro ou distribuição** da inicial (perpetuação). Mudanças de fato ou de direito depois são irrelevantes, **salvo** supressão do órgão ou alteração da competência **absoluta**.",
          "**Art. 45** Se entrar a **União**, autarquia, fundação ou empresa pública federal, o processo vai para a **Justiça Federal**. Ficam fora: recuperação judicial, falência, insolvência civil, **acidente de trabalho** e causas da justiça **eleitoral e do trabalho**.",
        ],
      },
      {
        titulo: "Foro geral e imóveis (arts. 46 e 47)",
        itens: [
          "**Art. 46** Direito pessoal ou real sobre **móveis**: **domicílio do réu**. Vários domicílios: qualquer deles. Incerto: onde for encontrado ou no domicílio do autor. Réu sem domicílio no Brasil: domicílio do autor (se este também não tiver, qualquer foro).",
          "Vários réus com domicílios diferentes: **à escolha do autor**.",
          "**Execução fiscal**: domicílio do réu, residência ou onde for encontrado.",
          "**Art. 47** Direito real sobre **imóvel**: foro da **situação da coisa**. O autor pode escolher domicílio do réu ou foro de eleição, **exceto** se o litígio for sobre **propriedade, vizinhança, servidão, divisão e demarcação de terras e nunciação de obra nova**.",
          "**Possessória imobiliária**: foro da situação, com competência **absoluta**.",
        ],
      },
      {
        titulo: "Sucessão, ausente, incapaz e entes públicos (arts. 48 a 52)",
        itens: [
          "**Art. 48** Inventário, partilha, testamento e ações contra o espólio: **último domicílio do autor da herança** no Brasil. Sem domicílio certo: situação dos imóveis; sem imóveis, local de qualquer dos bens.",
          "**Art. 49** Ausente: **último domicílio** dele.",
          "**Art. 50** Incapaz como réu: **domicílio do seu representante ou assistente**.",
          "**Art. 51** **União autora**: domicílio do réu. **União ré**: domicílio do autor, local do ato/fato, situação da coisa ou **Distrito Federal**.",
          "**Art. 52** Estado ou DF: mesma lógica, com a **capital** do ente no lugar do DF.",
        ],
      },
      {
        titulo: "Foros especiais do art. 53",
        itens: [
          "**Divórcio, separação, anulação de casamento, união estável**: domicílio do **guardião de filho incapaz**; sem filho incapaz, **último domicílio do casal**; se nenhuma das partes mora lá, domicílio do **réu**; e domicílio da **vítima de violência doméstica e familiar**.",
          "**Alimentos**: domicílio ou residência do **alimentando**.",
          "Lugar da **sede** (PJ ré), da **agência ou sucursal** (obrigações que ela contraiu), onde a obrigação **deve ser satisfeita**.",
          "**Idoso**: residência do idoso, nas causas sobre direito previsto no seu estatuto. Serventia notarial: sede da serventia.",
          "**Reparação de dano**: lugar do ato ou fato. Dano por **delito ou acidente de veículo** (inclusive aeronave): domicílio do **autor** ou local do fato, à escolha.",
        ],
      },
      {
        titulo: "Incompetência (arts. 64 e 65)",
        itens: [
          "Absoluta **ou** relativa: alegada como **preliminar de contestação** (não há mais exceção de incompetência em peça separada).",
          "**Absoluta**: alegável **em qualquer tempo e grau**; o juiz declara **de ofício**.",
          "O juiz ouve a parte contrária e decide **imediatamente**. Acolhida, os autos vão ao juízo competente.",
          "Salvo decisão em contrário, **conservam-se os efeitos** da decisão do juízo incompetente até outra ser proferida.",
          "**Relativa**: se o réu não alegar em preliminar, a competência se **prorroga**. O **MP** pode alegar incompetência relativa nas causas em que atuar.",
        ],
      },
      {
        titulo: "Conflito de competência (art. 66)",
        itens: [
          "**Positivo**: dois ou mais juízes se dizem competentes.",
          "**Negativo**: dois ou mais se dizem incompetentes, um atribuindo ao outro.",
          "Também há conflito quando surge controvérsia sobre **reunião ou separação** de processos.",
          "O juiz que não aceitar a competência declinada **suscita o conflito**, salvo se atribuí-la a um terceiro juízo.",
        ],
      },
    ],
    pegadinhas: [
      "Ação de alimentos no domicílio do réu (é do alimentando).",
      "Incompetência absoluta só até a contestação (é a qualquer tempo e grau).",
      "Incapaz réu demandado no domicílio do próprio incapaz (é do representante/assistente).",
      "Possessória de imóvel com competência relativa (é absoluta).",
      "Decisões do juízo incompetente são sempre nulas (os efeitos se conservam até nova decisão, salvo decisão em contrário).",
    ],
  },
];
