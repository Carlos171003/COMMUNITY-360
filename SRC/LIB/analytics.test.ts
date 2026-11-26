import { describe, expect, it } from "vitest";
import { aplicarEvento, indicadoresVivos, type Interaccion } from "./analytics";

const mk = (id: string, s: number, tema = "musica"): Interaccion => ({
  id_interaccion: id, id_usuario: "U000001", timestamp: "2026-11-02T18:00:00Z", canal: "Telegram",
  tipo: "mensaje", tema, sentimiento: s, reacciones_recibidas: 2, estado: null,
});

describe("indicadores en tiempo real", () => {
  it("una modificación cambia el sentimiento promedio", () => {
    let set = new Map([["I1", mk("I1", 0.5)], ["I2", mk("I2", -0.5)]]);
    expect(indicadoresVivos([...set.values()]).sentimiento_promedio).toBe(0);
    set = aplicarEvento(set, { eventType: "UPDATE", new: mk("I2", 0.5), old: { id_interaccion: "I2" } });
    expect(indicadoresVivos([...set.values()]).sentimiento_promedio).toBe(0.5);
  });
  it("una eliminación resta la interacción del total", () => {
    let set = new Map([["I1", mk("I1", 0.5)], ["I2", mk("I2", -0.5)]]);
    set = aplicarEvento(set, { eventType: "DELETE", new: {}, old: { id_interaccion: "I1" } });
    const k = indicadoresVivos([...set.values()]);
    expect(k.total).toBe(1);
    expect(k.pct_negativas).toBe(100);
  });
  it("lunes 12:00 CDMX cae en la franja 12-15 h del lunes", () => {
    const k = indicadoresVivos([mk("I1", 0)]);
    expect(k.mapa_calor[0]![4]).toBe(1);
  });
});
