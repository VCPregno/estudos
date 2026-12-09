import { describe, expect, it } from "vitest";
import { lerMinutos, planejarBloco } from "./plano-bloco";

const base = { videoVisto: false, temAulaNoCurso: true };

describe("planejarBloco", () => {
  it("Português em bloco curto vai direto às questões, 2 min cada", () => {
    const p = planejarBloco({
      ...base,
      minutos: 20,
      disciplina: "Língua Portuguesa",
    });
    expect(p.modo).toBe("direto-questoes");
    expect(p.questoes).toBe(10);
  });
  it("Direito em bloco curto e tópico novo com aula: só vídeo hoje", () => {
    const p = planejarBloco({
      ...base,
      minutos: 25,
      disciplina: "Direito Penal",
    });
    expect(p.modo).toBe("so-video");
    expect(p.questoes).toBe(0);
  });
  it("vídeo já visto em bloco curto: resumo rápido e questões", () => {
    const p = planejarBloco({
      ...base,
      minutos: 20,
      disciplina: "Direito Penal",
      videoVisto: true,
    });
    expect(p.modo).toBe("resumo-e-questoes");
    expect(p.questoes).toBe(10);
  });
  it("sem aula no curso, bloco curto não trava em vídeo", () => {
    expect(
      planejarBloco({
        minutos: 20,
        disciplina: "Direito Processual Penal",
        videoVisto: false,
        temAulaNoCurso: false,
      }).modo,
    ).toBe("resumo-e-questoes");
  });
  it("bloco longo: tudo, descontando vídeo, resumo e lei seca", () => {
    const p = planejarBloco({
      ...base,
      minutos: 45,
      disciplina: "Direito Penal",
    });
    expect(p.modo).toBe("completo");
    expect(p.minutosQuestoes).toBe(15);
    expect(p.questoes).toBe(10);
    expect(
      planejarBloco({
        ...base,
        minutos: 45,
        disciplina: "Direito Penal",
        videoVisto: true,
      }).questoes,
    ).toBe(16);
  });
  it("nunca pede menos de 5 quando há questões", () => {
    expect(
      planejarBloco({
        ...base,
        minutos: 6,
        disciplina: "Direito Civil",
        videoVisto: true,
      }).questoes,
    ).toBe(5);
  });
});

describe("lerMinutos", () => {
  it("aceita só números razoáveis", () => {
    expect(lerMinutos("20")).toBe(20);
    expect(lerMinutos(undefined)).toBeNull();
    expect(lerMinutos("abc")).toBeNull();
    expect(lerMinutos("0")).toBeNull();
    expect(lerMinutos(["35"])).toBe(35);
  });
});
