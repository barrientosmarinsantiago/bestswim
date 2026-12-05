import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// Presentación de cada apartado de Natación (la cabecera de su página).
//
// Es el mismo texto de su tarjeta en la landing (descripción + lema), escrito por el
// entrenador (correcciones de la landing, nov. 2026) y en el tono de la tanda 7: una sola
// fuente en src/i18n/dictionaries.ts → programs.items, para que el apartado diga lo mismo
// en la landing y en su página.
// Apartados cuya página no lleva texto de introducción bajo el título.
export const sectionsWithoutIntro = new Set(["/natacion/bases-entrenamiento"]);

export function getSectionIntro(href: string, locale: Locale) {
  const item = getDictionary(locale).programs.items.find((program) => program.href === href);
  if (!item) {
    return undefined;
  }

  return item.motto ? `${item.description} ${item.motto}` : item.description;
}
