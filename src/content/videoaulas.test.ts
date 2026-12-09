import { describe, expect, it } from "vitest";
import { aulasNoCurso, buscasNoYoutube, minutosTotais } from "./videoaulas";

describe("videoaulas", () => {
  it("acha as aulas do curso grátis pelo título da ementa", () => {
    const h = aulasNoCurso("Homicídio (CP, art. 121)");
    expect(h?.professor).toBe("Érico Palazzo");
    expect(h?.aulas).toHaveLength(5);
    expect(
      aulasNoCurso("Lei n.º 6.830/1980 (artigos 1º; 2º; 7º; 8º; 11; 37)")
        ?.aulas,
    ).toHaveLength(3);
    expect(aulasNoCurso("Lei n.º 11.608, de 29/12/2003")?.aulas[0].n).toBe(5);
  });
  it("subtópico usa o pai", () => {
    expect(
      aulasNoCurso("área de trabalho", "MS-Windows 10 ou superior")?.professor,
    ).toBe("Fabricio Melo");
  });
  it("sem aula no curso devolve null", () => {
    expect(
      aulasNoCurso("Prisão em flagrante (CPP, arts. 301 a 303)"),
    ).toBeNull();
    expect(aulasNoCurso("Crase.")).toBeNull();
  });
  it("soma minutos", () => {
    expect(
      minutosTotais([
        { n: 1, titulo: "", duracao: "30:30" },
        { n: 2, titulo: "", duracao: "29:30" },
      ]),
    ).toBe(60);
    expect(minutosTotais([{ n: 1, titulo: "", duracao: "1:00:00" }])).toBe(60);
  });
  it("busca no YouTube com o professor da matéria e uma geral", () => {
    const b = buscasNoYoutube(
      "Prisão em flagrante",
      "Direito Processual Penal",
      "Prisão em flagrante (CPP, arts. 301 a 303)",
    );
    expect(b.map((x) => x.rotulo)).toEqual([
      "Prisão em flagrante Geilza Diniz",
      "Prisão em flagrante TJSP Vunesp",
    ]);
    expect(b[0].url).toContain("youtube.com/results?search_query=");
    expect(
      buscasNoYoutube("Crase", "Língua Portuguesa", "Crase.")[0].rotulo,
    ).toBe("Crase Claiton Natal");
    expect(buscasNoYoutube("Atualidades", "Atualidades", "x")).toHaveLength(1);
  });
});
