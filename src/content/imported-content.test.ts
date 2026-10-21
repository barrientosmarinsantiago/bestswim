import { describe, expect, it } from "vitest";
import { getNatacionSectionByHref, getPortalTrainingDocumentBySourceKey } from "./imported-content";
import { getSectionIntro } from "./section-copy";

const CSS_TEST = "test-de-rendimiento-en-piscina-test-de-velocidad-critica-test-velocidad-critica-400m-y-200m";

describe("getPortalTrainingDocumentBySourceKey", () => {
  it("resuelve el mismo documento con el sufijo de nivel", () => {
    const plain = getPortalTrainingDocumentBySourceKey(CSS_TEST);
    expect(plain?.id).toBe(CSS_TEST);
    expect(getPortalTrainingDocumentBySourceKey(`${CSS_TEST}::avanzado`)?.id).toBe(CSS_TEST);
  });

  it("traduce el contenido del documento", () => {
    const en = getPortalTrainingDocumentBySourceKey(`${CSS_TEST}::intermedio`, "en");
    expect(en?.title).toBe("400m And 200m Critical Speed Test");
  });
});

describe("Bases del entrenamiento (tanda 6)", () => {
  it("el cuadro de volumen conserva las líneas de cada celda, también traducido", () => {
    const section = getNatacionSectionByHref("/natacion/bases-entrenamiento", "en");
    const volume = section?.documents.find((d) => d.id === "volumen-de-entrenamiento-volumenes-sesiones");
    const table = volume?.blocks.find((b) => b.type === "table");
    expect(table?.type).toBe("table");
    const cell = table?.type === "table" ? table.rows[1][0] : undefined;
    expect(cell?.text.split("\n")[0]).toBe("BEGINNER");
    expect(cell?.text.split("\n")[1]).toBe("Low technical level in swimming");
  });
});

describe("presentación de los apartados de Natación (tanda 7)", () => {
  it("usa el texto escrito a mano en los tres idiomas, no el del importador", () => {
    for (const locale of ["es", "en", "pt"] as const) {
      const section = getNatacionSectionByHref("/natacion/entrenamiento", locale);
      expect(section?.description).toBe(getSectionIntro("/natacion/entrenamiento", locale));
      expect(section?.description).not.toMatch(/importad|imported|Word/i);
    }
  });
});
