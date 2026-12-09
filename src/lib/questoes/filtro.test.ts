import { describe, expect, it } from "vitest";
import { assuntoParaBusca, disciplinaNosBancos } from "./filtro";

describe("assuntoParaBusca", () => {
  it("pega o núcleo do tópico", () => {
    expect(assuntoParaBusca("Ação penal pública e privada, representação, queixa, renúncia e perdão (CP, arts. 100 a 106)")).toBe("Ação penal pública e privada");
    expect(assuntoParaBusca("Pessoas naturais: personalidade, capacidade, direitos da personalidade e ausência (CC, arts. 1º a 25)")).toBe("Pessoas naturais");
    expect(assuntoParaBusca("Homicídio (CP, art. 121)")).toBe("Homicídio");
    expect(assuntoParaBusca("Crase.")).toBe("Crase");
    expect(assuntoParaBusca("Lei n.º 6.830/1980 (artigos 1º; 2º; 7º; 8º; 11; 37)")).toBe("Lei n.º 6.830/1980");
  });
  it("casos especiais", () => {
    expect(assuntoParaBusca("Tomo I – Capítulo IV – Seção III: (art. 196, inciso XX)")).toBe("Normas da Corregedoria (NSCGJ)");
    expect(assuntoParaBusca("Análise, compreensão e interpretação de diversos tipos de textos verbais, não verbais, literários e não literários.")).toBe("Interpretação de textos");
    expect(assuntoParaBusca("Artigos 1º a 13; 34 a 38; 79 a 87 da Lei n.º 13.146/2015 – Estatuto da Pessoa com Deficiência, com as alterações")).toBe("Estatuto da Pessoa com Deficiência");
    expect(assuntoParaBusca("Questões relacionadas a fatos políticos, econômicos, sociais e culturais", "Atualidades")).toBe("Atualidades");
  });
  it("disciplina com o nome dos bancos", () => {
    expect(disciplinaNosBancos("Língua Portuguesa")).toBe("Língua Portuguesa");
    expect(disciplinaNosBancos("Atualidades")).toBe("Atualidades e Conhecimentos Gerais");
    expect(disciplinaNosBancos("Direito Penal")).toBe("Direito Penal");
  });
});
