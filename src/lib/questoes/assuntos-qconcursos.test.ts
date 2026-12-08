import { describe, expect, it } from "vitest";
import { assuntoNoQConcursos } from "./assuntos-qconcursos";

// títulos como estão na ementa do TJ-SP
const COM_EQUIVALENTE = [
  "Ação penal: titularidade, representação, queixa, renúncia, perdão e perempção (CPP, arts. 24 a 42)",
  "Extinção da punibilidade no processo e ação civil ex delicto (CPP, arts. 61 a 68)",
  "Competência pelo lugar da infração e pelo domicílio do réu (CPP, arts. 69 a 74)",
  "Impedimento e suspeição de serventuários e funcionários da justiça (CPP, arts. 112 e 274)",
  "Medidas assecuratórias: sequestro de bens (CPP, arts. 125 a 131)",
  "Prova: ônus, interrogatório e testemunhas (CPP, arts. 156, 185, 202 a 204 e 218 a 225)",
  "Busca e apreensão (CPP, arts. 240 a 250)",
  "Prisão: disposições gerais, mandado e cumprimento, medidas cautelares (CPP, arts. 283 a 300)",
  "Prisão em flagrante (CPP, arts. 301 a 303)",
  "Citações e intimações no processo penal (CPP, arts. 351 a 363 e 370 a 372)",
  "Resposta à acusação e júri: resposta, função do jurado e votação (CPP, arts. 396, 396-A, 406, 436 a 446 e 485 a 487)",
  "Crimes de responsabilidade dos funcionários públicos: procedimento (CPP, arts. 513 a 518)",
  "Nulidades (CPP, arts. 563 a 570)",
  "Apelação e habeas corpus (CPP, arts. 593 e 647 a 654)",
  "Juizados Especiais Criminais: disposições gerais, competência, citação e intimação (Lei 9.099/95, arts. 1º, 2º, 60 a 62 e 66 a 68)",
  "Pessoas naturais: personalidade, capacidade, direitos da personalidade e ausência (CC, arts. 1º a 25)",
  "Pessoas jurídicas: classificação, início, desconsideração, associações e fundações (CC, arts. 40 a 45, 49, 50, 53 e 62)",
  "Domicílio (CC, arts. 70 a 78)",
  "Bens (CC, arts. 79 a 103)",
  "Representação e defeitos do negócio jurídico (CC, arts. 115 a 120 e 138 a 159)",
  "Invalidade do negócio jurídico, atos ilícitos, prescrição e decadência (CC, arts. 166 a 201)",
  "Prova dos fatos jurídicos (CC, arts. 212 a 215)",
  "Mandato (CC, arts. 653 a 666)",
  "Posse: conceito e classificação (CC, arts. 1.196 a 1.203)",
  "Penhor, inclusive penhor legal (CC, arts. 1.431, 1.432, 1.442, 1.444 a 1.447, 1.451, 1.461 e 1.467 a 1.472)",
  "Tutela, curatela e responsabilidade da herança pelas dívidas (CC, arts. 1.728, 1.767, 1.775 a 1.778 e 1.997)",
  "Lei de Introdução às Normas do Direito Brasileiro (Decreto-Lei 4.657/42)",
  "Normas fundamentais do processo civil (CPC, arts. 1º a 11)",
  "Jurisdição, ação, limites da jurisdição nacional e cooperação internacional (CPC, arts. 13 a 18, 21 a 27 e 36)",
  "Competência, incompetência e conflito de competência (CPC, arts. 42 a 53 e 64 a 66)",
  "Partes: capacidade processual, deveres, litigância de má-fé, despesas e honorários (CPC, arts. 70 a 85)",
  "Gratuidade da justiça e sucessão das partes (CPC, arts. 98 a 102, 110 e 111)",
  "Intervenção de terceiros: denunciação da lide, chamamento ao processo e desconsideração da personalidade jurídica (CPC, arts. 125 a 135)",
  "Poderes, deveres e responsabilidade do juiz (CPC, arts. 139 a 143)",
  "Auxiliares da justiça: escrivão, chefe de secretaria e oficial de justiça, depositário e administrador (CPC, arts. 149 a 155 e 159 a 161)",
  "Ministério Público, Advocacia Pública, Defensoria e forma dos atos processuais, inclusive eletrônicos (CPC, arts. 176 a 199)",
  "Pronunciamentos do juiz, atos do escrivão, tempo e lugar dos atos e prazos (CPC, arts. 203 a 235)",
  "Comunicação dos atos processuais: citação e cartas (CPC, arts. 236 a 259)",
  "Intimações (CPC, arts. 269 a 275)",
  "Prova testemunhal e coisa julgada (CPC, arts. 447 a 449, 453, 454 e 502)",
  "Cumprimento de sentença: alimentos, Fazenda Pública, obrigação de fazer e de entregar coisa (CPC, arts. 528, 535, 536 e 538)",
  "Procedimentos especiais: possessórias, inventário, ações de família e herança jacente (CPC, arts. 554, 560 a 563, 626, 695 e 751)",
  "Execução: atos do oficial de justiça, responsabilidade patrimonial e entrega de coisa certa (CPC, arts. 782, 795, 806 e 807)",
  "Execução por quantia certa: citação, arresto e penhora (CPC, arts. 827 a 846)",
  "Avaliação dos bens penhorados (CPC, arts. 870 a 875)",
  "Recursos: cabimento, prazo, apelação, agravo de instrumento e embargos de declaração (CPC, arts. 994, 1.001, 1.003, 1.009, 1.010, 1.015 e 1.022)",
  "Juizados Especiais Cíveis: partes, citação e intimação (Lei 9.099/95, arts. 8º, 9º, 18 e 19)",
  "Princípios fundamentais (CF, arts. 1º a 4º)",
  "Direitos e deveres individuais e coletivos, remédios constitucionais (CF, art. 5º)",
  "Direitos sociais (CF, arts. 6º a 11)",
  "Nacionalidade e direitos políticos (CF, arts. 12 a 16)",
  "Organização político-administrativa (CF, art. 18)",
  "Administração pública e servidores públicos (CF, arts. 37 a 41)",
  "Poder Judiciário: disposições gerais e tribunais dos estados (CF, arts. 92 a 99 e 125)",
  "Ministério Público e Defensoria Pública (CF, arts. 127 e 134)",
  "Improbidade administrativa: enriquecimento ilícito e declaração de bens (Lei 8.429/92, arts. 9º e 13)",
  "Aplicação da lei penal: anterioridade, lei no tempo e no espaço, tempo e lugar do crime, contagem de prazo (CP, arts. 1º a 12)",
  "Ação penal pública e privada, representação, queixa, renúncia e perdão (CP, arts. 100 a 106)",
  "Extinção da punibilidade e prescrição (CP, arts. 107 a 120)",
  "Homicídio (CP, art. 121)",
  "Lesão corporal (CP, art. 129)",
  "Violação de domicílio e violação do segredo profissional (CP, arts. 150 e 154)",
  "Falsificação de papéis públicos e falsidade documental (CP, arts. 293 a 305)",
  "Falsa identidade, uso de documento alheio e fraudes em certames (CP, arts. 307, 308 e 311-A)",
  "Crimes de funcionário público contra a administração: peculato, concussão, corrupção passiva, prevaricação e conceito de funcionário (CP, arts. 312 a 317 e 319 a 327)",
  "Crimes de particular contra a administração: resistência, desobediência, desacato, tráfico de influência, corrupção ativa (CP, arts. 328 a 333, 336 e 337)",
  "Crimes contra a administração da justiça: denunciação caluniosa, falso testemunho, coação no curso do processo, fraude processual e outros (CP, arts. 339 a 347, 357 e 359)",
  "Análise, compreensão e interpretação de diversos tipos de textos verbais, não verbais, literários e não literários.",
  "Informações literais e inferências possíveis.",
  "Ponto de vista do autor.",
  "Estruturação do texto: relações entre ideias; recursos de coesão.",
  "Significação contextual de palavras e expressões.",
  "Sinônimos e antônimos.",
  "Sentido próprio e figurado das palavras.",
  "Classes de palavras: emprego e sentido que imprimem às relações que estabelecem: substantivo, adjetivo, artigo, numeral, pronome, verbo, advérbio, preposição e conjunção.",
  "Concordância verbal e nominal.",
  "Regência verbal e nominal.",
  "Colocação pronominal.",
  "Crase.",
  "Pontuação.",
];

describe("assuntoNoQConcursos", () => {
  it("todo tópico de Direito e Português tem equivalente conferido", () => {
    const faltando = COM_EQUIVALENTE.filter((t) => !assuntoNoQConcursos(t));
    expect(faltando).toEqual([]);
  });
  it("usa os nomes do QConcursos", () => {
    expect(
      assuntoNoQConcursos(
        "Normas fundamentais do processo civil (CPC, arts. 1º a 11)",
      ),
    ).toEqual({
      disciplina:
        "Direito Processual Civil - Novo Código de Processo Civil - CPC 2015",
      assuntos: ["Princípios Gerais do Processo"],
    });
    expect(
      assuntoNoQConcursos(
        "Ação penal pública e privada, representação, queixa, renúncia e perdão (CP, arts. 100 a 106)",
      )?.assuntos,
    ).toEqual(["Ação penal"]);
  });
  it("sem equivalente conferido devolve null", () => {
    expect(
      assuntoNoQConcursos(
        "Lei n.º 6.830/1980 (artigos 1º; 2º; 7º; 8º; 11; 37)",
      ),
    ).toBeNull();
    expect(assuntoNoQConcursos("Operações com números reais.")).toBeNull();
  });
});
