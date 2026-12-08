import { describe, expect, it } from "vitest";
import { lerQuestoesExternas, notaQuestoesExternas } from "./externas";

describe("questões externas", () => {
  it("ida e volta", () => {
    expect(lerQuestoesExternas(notaQuestoesExternas(15, 11))).toEqual({ feitas: 15, certas: 11 });
  });
  it("ignora notas comuns", () => {
    expect(lerQuestoesExternas("Direito Penal: Homicídio")).toBeNull();
    expect(lerQuestoesExternas(null)).toBeNull();
  });
});
