import { describe, expect, it } from "vitest";
import { assuntoNoGran } from "./assuntos-gran";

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
  "Medidas de segurança, publicidade dos atos e contagem de prazos (CPP, arts. 762, 763, 792, 798 e 798-A)",
  "Estatuto dos Funcionários Públicos de SP: conceitos, cargos e provimento (Lei 10.261/68, arts. 1º, 3º, 4º, 11, 13 e 14)",
  "Estatuto de SP: posse, exercício e demais artigos do edital (Lei 10.261/68, arts. 46, 47, 57, 78, 110, 120, 127 e 176)",
  "Estatuto de SP: deveres, proibições e penalidades (Lei 10.261/68, arts. 241 a 243 e 251)",
  "Operações com números reais.",
  "Mínimo múltiplo comum e máximo divisor comum.",
  "Razão e proporção.",
  "Porcentagem.",
  "Regra de três simples e composta.",
  "Média aritmética simples e ponderada.",
  "Juros simples.",
  "Equação do 1.º e 2.º graus.",
  "Sistema de equações do 1.º grau.",
  "Relação entre grandezas: tabelas e gráficos.",
  "Sistemas de medidas usuais.",
  "Noções de geometria: forma, perímetro, área, volume, ângulo, teorema de Pitágoras.",
  "Resolução de situações-problema.",
  "MS-Windows 10 ou superior",
  "MS-Word",
  "MS-Excel",
  "MS-Teams",
  "OneDrive",
  "Correio Eletrônico",
  "Internet",
  "Questões relacionadas a fatos políticos, econômicos, sociais e culturais, nacionais e internacionais, divulgados a partir do 1º semestre de 2026 na mídia local e/ou nacional",
  "Artigos 1º a 13; 34 a 38; 79 a 87 da Lei n.º 13.146/2015 – Estatuto da Pessoa com Deficiência, com as alterações vigentes até a publicação deste edital.",
];
const GRAN = "https://questoes.grancursosonline.com.br/questoes-de-concursos/";

describe("assuntoNoGran", () => {
  it("todo tópico com assunto no Gran tem equivalente", () => {
    const faltando = COM_EQUIVALENTE.filter((t) => !assuntoNoGran(t));
    expect(faltando).toEqual([]);
  });
  it("usa o nome exato do Gran e leva o link do filtro", () => {
    const r = assuntoNoGran(
      "Normas fundamentais do processo civil (CPC, arts. 1º a 11)",
    );
    expect(r?.disciplina).toBe("Direito Processual Civil - CPC 2015");
    expect(r?.assuntos[0].nome).toBe(
      "Normas fundamentais e aplicação das normas processuais civis",
    );
    expect(r?.assuntos[0].url.startsWith(GRAN)).toBe(true);
    const intim = assuntoNoGran("Intimações (CPC, arts. 269 a 275)");
    expect(intim?.assuntos[0].nome).toBe("Intimação");
    expect(intim?.assuntos[0].caminho).toContain(
      "Comunicação dos Atos Processuais",
    );
  });
  it("assunto de outra disciplina vem marcado", () => {
    const r = assuntoNoGran(
      "Extinção da punibilidade no processo e ação civil ex delicto (CPP, arts. 61 a 68)",
    );
    expect(r?.disciplina).toBe("Direito Processual Penal");
    const penal = r?.assuntos.find((x) => x.disciplina === "Direito Penal");
    expect(penal?.nome).toBe("Causas de Extinção da Punibilidade");
    expect(r?.assuntos[0].disciplina).toBeUndefined();
  });
  it("subtópico sem entrada usa o do tópico pai", () => {
    expect(assuntoNoGran("tabelas", "MS-Word")?.assuntos[0].nome).toBe(
      "Microsoft Word",
    );
    expect(assuntoNoGran("uso de fórmulas", "MS-Excel")?.assuntos[0].nome).toBe(
      "Microsoft Excel",
    );
  });
  it("sem equivalente devolve null", () => {
    expect(
      assuntoNoGran("Lei n.º 6.830/1980 (artigos 1º; 2º; 7º; 8º; 11; 37)"),
    ).toBeNull();
    expect(
      assuntoNoGran(
        "Tomo I – Capítulo I: (art. 1º a 4º)",
        "Normas Judiciais da Corregedoria Geral da Justiça (disponíveis no portal do Tribunal de Justiça)",
      ),
    ).toBeNull();
    expect(
      assuntoNoGran("Prepostos e gerente (CC, arts. 1.169 a 1.173)"),
    ).toBeNull();
  });
});
