import { describe, expect, it } from "vitest";
import { acharLei, lerListaArtigos, lerReferencia, recortar, rotuloArtigo } from "./recorte";

const CPC = [
  "Presidência da República",
  "LEI Nº 13.105, DE 16 DE MARÇO DE 2015.",
  "TÍTULO III",
  "DA COMPETÊNCIA INTERNA",
  "CAPÍTULO I",
  "DA COMPETÊNCIA",
  "Seção I",
  "Disposições Gerais",
  "Art. 42. As causas cíveis serão processadas e decididas pelo juiz nos limites de sua competência.",
  "Art. 43. Determina-se a competência no momento do registro ou da distribuição da petição inicial.",
  "Art. 44. Obedecidos os limites estabelecidos pela Constituição Federal, a competência é determinada pelas normas.",
  "Art. 45. Tramitando o processo perante outro juízo, os autos serão remetidos ao juízo federal, exceto as:",
  "I - de recuperação judicial, falência, insolvência civil e acidente de trabalho;",
  "II - sujeitas à justiça eleitoral e à justiça do trabalho.",
  "§ 1º Os autos não serão remetidos se houver pedido cuja apreciação seja de competência do juízo. (Redação dada pela Lei nº 99, de 2099)",
  "Seção II",
  "Da Modificação da Competência",
  "Art. 54. A competência relativa poderá modificar-se pela conexão ou pela continência.",
  "Art. 64. A incompetência, absoluta ou relativa, será alegada como questão preliminar de contestação.",
  "Art. 65. Prorrogar-se-á a competência relativa se o réu não alegar a incompetência em preliminar de contestação.",
  "Art. 66. Há conflito de competência quando:",
  "Parágrafo único. O juiz que não acolher a competência declinada deverá suscitar o conflito.",
  "Art. 67. Aos órgãos do Poder Judiciário incumbe o dever de recíproca cooperação.",
].join("\n");

const CP = [
  "CAPÍTULO I",
  "DOS CRIMES CONTRA A VIDA",
  "Homicídio simples",
  "Art. 121. Matar alguem:",
  "Pena - reclusão, de seis a vinte anos.",
  "Caso de diminuição de pena",
  "§ 1º Se o agente comete o crime impelido por motivo de relevante valor social.",
  "Induzimento, instigação ou auxílio a suicídio",
  "Art. 122. Induzir ou instigar alguém a suicidar-se:",
].join("\n");

describe("lerListaArtigos", () => {
  it("lê números soltos, intervalos, milhar e sufixo", () => {
    expect(lerListaArtigos("1º; 2º; 7º; 8º; 11; 37")).toHaveLength(6);
    expect(lerListaArtigos("42 a 53 e 64 a 66")).toEqual([
      { de: { n: 42, s: "" }, ate: { n: 53, s: "" } },
      { de: { n: 64, s: "" }, ate: { n: 66, s: "" } },
    ]);
    expect(lerListaArtigos("994 a 1.091-A")).toEqual([{ de: { n: 994, s: "" }, ate: { n: 1091, s: "A" } }]);
    expect(lerListaArtigos("396, 396-A, 406")).toEqual([
      { de: { n: 396, s: "" }, ate: { n: 396, s: "" } },
      { de: { n: 396, s: "A" }, ate: { n: 396, s: "A" } },
      { de: { n: 406, s: "" }, ate: { n: 406, s: "" } },
    ]);
  });
  it("ignora parágrafo e inciso", () => {
    expect(lerListaArtigos("196, inciso XX")).toEqual([{ de: { n: 196, s: "" }, ate: { n: 196, s: "" } }]);
    expect(lerListaArtigos("282, § 1º")).toEqual([{ de: { n: 282, s: "" }, ate: { n: 282, s: "" } }]);
  });
});

describe("lerReferencia", () => {
  it("sigla de código", () => {
    const r = lerReferencia("Competência, incompetência e conflito de competência (CPC, arts. 42 a 53 e 64 a 66)");
    expect(r?.lei).toEqual({ tipo: "sigla", valor: "CPC" });
    expect(r?.intervalos).toHaveLength(2);
    expect(lerReferencia("Homicídio (CP, art. 121)")?.intervalos).toEqual([{ de: { n: 121, s: "" }, ate: { n: 121, s: "" } }]);
  });
  it("lei pelo número", () => {
    expect(lerReferencia("Lei n.º 6.830/1980 (artigos 1º; 2º; 7º; 8º; 11; 37)")).toMatchObject({ lei: { tipo: "numero", valor: "6830" } });
    const lbi = lerReferencia("Artigos 1º a 13; 34 a 38; 79 a 87 da Lei n.º 13.146/2015 – Estatuto da Pessoa com Deficiência");
    expect(lbi?.lei).toEqual({ tipo: "numero", valor: "13146" });
    expect(lbi?.intervalos).toHaveLength(3);
    expect(lerReferencia("Estatuto de SP: deveres (Lei 10.261/68, arts. 241 a 243 e 251)")?.lei).toEqual({ tipo: "numero", valor: "10261" });
    expect(lerReferencia("Resolução n.º 354/2020 do Conselho Nacional de Justiça (artigos 1º; 8º a 10)")?.lei).toEqual({ tipo: "numero", valor: "354" });
  });
  it("lei inteira e NSCGJ pelo pai", () => {
    expect(lerReferencia("Lei n.º 11.608, de 29/12/2003")).toEqual({ lei: { tipo: "numero", valor: "11608" }, intervalos: null });
    expect(lerReferencia("Lei de Introdução às Normas do Direito Brasileiro (Decreto-Lei 4.657/42)")).toEqual({ lei: { tipo: "numero", valor: "4657" }, intervalos: null });
    expect(lerReferencia("Tomo I – Capítulo IV – Seção III: (art. 196, inciso XX)", "Normas Judiciais da Corregedoria Geral da Justiça")?.lei).toEqual({ tipo: "nscgj" });
  });
  it("sem lei", () => {
    expect(lerReferencia("Concordância verbal e nominal.")).toBeNull();
  });
});

describe("acharLei", () => {
  const leis = [
    { sigla: "CP", titulo: "Código Penal (Decreto-Lei 2.848/1940)" },
    { sigla: "CPC", titulo: "Código de Processo Civil (Lei 13.105/2015)" },
    { sigla: "CF/88", titulo: "Constituição Federal" },
    { sigla: "LEF", titulo: "Lei 6.830/1980 (Execução Fiscal)" },
    { sigla: "Res. CNJ 354/20", titulo: "Resolução CNJ 354/2020" },
    { sigla: "NSCGJ", titulo: "Normas da Corregedoria do TJ-SP" },
  ];
  it("acha por sigla sem confundir CP com CPC", () => {
    expect(acharLei({ tipo: "sigla", valor: "CP" }, leis)?.sigla).toBe("CP");
    expect(acharLei({ tipo: "sigla", valor: "CPC" }, leis)?.sigla).toBe("CPC");
    expect(acharLei({ tipo: "sigla", valor: "CF" }, leis)?.sigla).toBe("CF/88");
  });
  it("acha por número e NSCGJ", () => {
    expect(acharLei({ tipo: "numero", valor: "6830" }, leis)?.sigla).toBe("LEF");
    expect(acharLei({ tipo: "numero", valor: "354" }, leis)?.sigla).toBe("Res. CNJ 354/20");
    expect(acharLei({ tipo: "nscgj" }, leis)?.sigla).toBe("NSCGJ");
  });
});

describe("recortar", () => {
  it("pega só os artigos pedidos, com cabeçalhos e dispositivos", () => {
    const r = recortar(CPC, lerListaArtigos("42 a 45 e 64 a 66"))!;
    expect(r.map((a) => a.rotulo)).toEqual(["Art. 42", "Art. 43", "Art. 44", "Art. 45", "Art. 64", "Art. 65", "Art. 66"]);
    expect(r[0].cabecalhos).toEqual(["TÍTULO III · DA COMPETÊNCIA INTERNA", "CAPÍTULO I · DA COMPETÊNCIA", "Seção I · Disposições Gerais"]);
    expect(r[0].dispositivos[0]).toEqual({ tipo: "caput", texto: "As causas cíveis serão processadas e decididas pelo juiz nos limites de sua competência." });
    expect(r[3].dispositivos.map((d) => d.tipo)).toEqual(["caput", "inciso", "inciso", "paragrafo"]);
    // anotação de redação sai; "Seção II" não fica grudada no art. 45
    expect(r[3].dispositivos[3].texto).toBe("§ 1º Os autos não serão remetidos se houver pedido cuja apreciação seja de competência do juízo.");
    // novo trecho: mostra onde está
    expect(r[4].cabecalhos).toContain("Seção II · Da Modificação da Competência");
    expect(r[6].dispositivos.map((d) => d.tipo)).toEqual(["caput", "paragrafo"]);
  });
  it("rubricas do CP", () => {
    const r = recortar(CP, lerListaArtigos("121"))!;
    expect(r).toHaveLength(1);
    expect(r[0].rubrica).toBe("Homicídio simples");
    expect(r[0].dispositivos.map((d) => d.tipo)).toEqual(["caput", "pena", "rubrica", "paragrafo"]);
  });
  it("primeira ocorrência vale (ADCT recomeça a numeração)", () => {
    const cf = ["Art. 1º A República Federativa do Brasil.", "Art. 2º São Poderes da União.", "ATO DAS DISPOSIÇÕES CONSTITUCIONAIS TRANSITÓRIAS", "Art. 1º O Presidente da República prestará compromisso."].join("\n");
    const r = recortar(cf, lerListaArtigos("1º"))!;
    expect(r).toHaveLength(1);
    expect(r[0].dispositivos[0].texto).toBe("A República Federativa do Brasil.");
  });
  it("formatos de rótulo", () => {
    const t = ["Artigo 13 - As nomeações serão feitas:", "I - em caráter vitalício;", "Art. 1 o Toda pessoa é capaz de direitos.", "Art. 1.169. O preposto não pode.", "Art. 396-A. Na resposta, o acusado poderá arguir."].join("\n");
    const r = recortar(t, null)!;
    expect(r.map((a) => a.rotulo)).toEqual(["Art. 13", "Art. 1º", "Art. 1.169", "Art. 396-A"]);
    expect(r[0].dispositivos[0].texto).toBe("As nomeações serão feitas:");
    expect(r[1].dispositivos[0].texto).toBe("Toda pessoa é capaz de direitos.");
    expect(rotuloArtigo({ n: 1091, s: "A" })).toBe("Art. 1.091-A");
  });
  it("tira as notas de alteração das leis paulistas", () => {
    const t = ["Artigo 47 - São requisitos para a posse:", "I - ser brasileiro;", "VI - gozar de boa saúde; (NR)", "- Inciso VI com redação dada pela Lei Complementar n° 1.123, de 01/07/2010.", "VII - possuir aptidão."].join("\n");
    const r = recortar(t, null)!;
    expect(r[0].dispositivos.map((d) => d.texto)).toEqual(["São requisitos para a posse:", "I - ser brasileiro;", "VI - gozar de boa saúde;", "VII - possuir aptidão."]);
  });
  it("lei inteira grande devolve null", () => {
    const grande = Array.from({ length: 80 }, (_, i) => `Art. ${i + 1}. Texto.`).join("\n");
    expect(recortar(grande, null)).toBeNull();
  });
});
