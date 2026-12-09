import rawContent from "./imported-content.json";
import enDictionary from "./i18n/en.json";
import ptDictionary from "./i18n/pt.json";
import { translatePlain, translateRunLines, type ContentDictionary } from "./content-i18n.mjs";
import type {
  ChallengeFamily,
  ChallengeLevelKey,
  ContentBlock,
  ImportedChallenge,
  ImportedDocument,
  ImportedSection,
  RichRun
} from "./types";
import type { Locale } from "@/i18n/config";
import { getSectionIntro, sectionsWithoutIntro } from "./section-copy";
import { getDictionary } from "@/i18n/dictionaries";

type ImportedContent = {
  natacionSections: ImportedSection[];
  challenges: ImportedChallenge[];
  extraChallengeDocuments: ImportedDocument[];
  watermark: string;
};

export const importedContent = rawContent as ImportedContent;
export const natacionSections = importedContent.natacionSections;
export const importedChallenges = importedContent.challenges;
export const extraChallengeDocuments = importedContent.extraChallengeDocuments;

// Los desafíos por nivel viven todos en `challenges`; ya no hay páginas extra sueltas.
export const extraChallengePages: ImportedChallenge[] = [];
export const watermarkSrc = "/import-assets/watermark/Logov1-transparent.png";

const hrefAliases: Record<string, string> = {
  "/natacion/aguas-abiertas-triatlon": "/natacion/aguas-abiertas-y-triatlon"
};

// Traducción del contenido por diccionario: src/content/i18n/{en,pt}.json, generados y
// validados con scripts/i18n-extract.mjs + scripts/i18n-merge.mjs (ver content-i18n.mjs).
// Conserva negritas y colores de cada párrafo, y escribe las cifras a la manera del idioma.
// Un texto sin traducción se queda en español: mejor el original que una mezcla a medias.
const dictionaries: Partial<Record<Locale, ContentDictionary>> = {
  en: enDictionary as ContentDictionary,
  pt: ptDictionary as ContentDictionary
};

function translateText(text: string, locale: Locale) {
  const dictionary = dictionaries[locale];
  if (!dictionary || !text) {
    return text;
  }

  return translatePlain(text, dictionary, locale) ?? text;
}

function translateRichText<T extends { text: string; runs: RichRun[] }>(item: T, locale: Locale): T {
  const dictionary = dictionaries[locale];
  const runs = dictionary ? translateRunLines(item.runs.length ? item.runs : [{ text: item.text }], dictionary, locale) : null;

  return runs ? { ...item, text: runs.map((run) => run.text).join(""), runs } : item;
}

function localizeDocument(document: ImportedDocument, locale: Locale): ImportedDocument {
  if (locale === "es") {
    return document;
  }

  return {
    ...document,
    title: translateText(document.title, locale),
    summary: translateText(document.summary, locale),
    total: document.total ? translateText(document.total, locale) : document.total,
    categoryPath: document.categoryPath.map((part) => translateText(part, locale)),
    blocks: document.blocks.map((block) =>
      block.type === "table"
        ? { ...block, rows: block.rows.map((row) => row.map((cell) => translateRichText(cell, locale))) }
        : translateRichText(block, locale)
    )
  };
}

function localizeSection(section: ImportedSection, locale: Locale): ImportedSection {
  if (locale === "es") {
    return section;
  }

  return {
    ...section,
    title: translateText(section.title, locale),
    description:
      locale === "pt"
        ? "Sessões e recursos importados dos documentos de treino."
        : "Sessions and resources imported from the training documents.",
    documents: section.documents.map((document) => localizeDocument(document, locale)),
    groups: section.groups.map((group) => ({
      ...group,
      title: translateText(group.title, locale),
      documents: group.documents.map((document) => localizeDocument(document, locale))
    }))
  };
}

function localizeChallenge(challenge: ImportedChallenge, locale: Locale): ImportedChallenge {
  if (locale === "es") {
    return challenge;
  }

  return {
    ...challenge,
    title: translateText(challenge.title, locale),
    level: challenge.level ? translateText(challenge.level, locale) : challenge.level,
    intro: challenge.intro ? localizeDocument(challenge.intro, locale) : challenge.intro,
    sessions: challenge.sessions.map((document) => localizeDocument(document, locale))
  };
}

function normalizeImportedText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function isImportedSessionHeading(block: ContentBlock): block is Extract<ContentBlock, { type: "paragraph" }> {
  return block.type === "paragraph" && /^sesion\s+\d+/.test(normalizeImportedText(block.text));
}

function summarizeImportedBlocks(blocks: ContentBlock[]) {
  const paragraph = blocks.find((block) => block.type === "paragraph" && block.text.trim());
  const text = paragraph?.type === "paragraph" ? paragraph.text.trim() : "";
  return text.length > 180 ? `${text.slice(0, 177)}...` : text;
}

function splitImportedDocumentSessions(document: ImportedDocument) {
  const sessions: ImportedDocument[] = [];
  let currentTitle = "";
  let currentBlocks: ContentBlock[] = [];

  function pushCurrentSession() {
    if (!currentTitle) {
      return;
    }

    const totalBlock = currentBlocks.find(
      (block) => block.type === "paragraph" && normalizeImportedText(block.text).startsWith("volumen total")
    );

    sessions.push({
      ...document,
      id: `${document.id}-portal-session-${sessions.length + 1}`,
      title: currentTitle,
      summary: summarizeImportedBlocks(currentBlocks),
      total: totalBlock?.type === "paragraph" ? totalBlock.text : document.total,
      blocks: currentBlocks
    });
  }

  document.blocks.forEach((block) => {
    if (isImportedSessionHeading(block)) {
      pushCurrentSession();
      currentTitle = block.text.trim();
      currentBlocks = [];
      return;
    }

    if (currentTitle) {
      currentBlocks.push(block);
    }
  });

  pushCurrentSession();

  return sessions;
}

/** Href canonico si `href` es un alias antiguo; undefined si ya es el bueno. */
export function getAliasTarget(href: string) {
  return hrefAliases[href];
}

export function getNatacionSectionByHref(href: string, locale: Locale = "es") {
  const normalizedHref = hrefAliases[href] || href;
  const section = natacionSections.find((item) => item.href === normalizedHref);
  if (!section) {
    return undefined;
  }

  // La presentación del apartado se escribe a mano (section-copy.ts) en los tres idiomas;
  // la del JSON es la que dejó el importador.
  const localized = localizeSection(section, locale);
  // Bases del entrenamiento se presenta con el embudo de la metodología, justo debajo del
  // título: un texto de introducción encima lo repetiría.
  if (sectionsWithoutIntro.has(normalizedHref)) {
    return { ...localized, description: "" };
  }
  const intro = getSectionIntro(normalizedHref, locale);
  return intro ? { ...localized, description: intro } : localized;
}

// `source_key` es único en training_sessions, así que un documento que sirven varios niveles
// (el test de velocidad crítica 400 + 200 m, en intermedio y avanzado) lleva el nivel como
// sufijo: "<id del documento>::avanzado". El contenido es el mismo; el permiso, por fila.
export const SOURCE_KEY_VARIANT_SEPARATOR = "::";

export function getPortalTrainingDocumentBySourceKey(rawSourceKey: string | null | undefined, locale: Locale = "es") {
  const sourceKey = rawSourceKey?.split(SOURCE_KEY_VARIANT_SEPARATOR)[0];
  const triathlonMatch = sourceKey?.match(/^preparacion-triatlon-olimpico.*session-(\d+)$/);

  if (triathlonMatch) {
    const section = natacionSections.find((item) => item.href === "/natacion/aguas-abiertas-y-triatlon");
    const document = section?.groups
      .find((group) => group.id === "preparacion-triatlon-olimpico")
      ?.documents[0];

    if (!document) {
      return undefined;
    }

    const session = splitImportedDocumentSessions(document)[Number(triathlonMatch[1]) - 1];
    if (!session) {
      return undefined;
    }

    // El resumen de estas sesiones se recorta del primer párrafo y no está en el
    // diccionario tal cual: se recorta otra vez, ya traducido.
    const localized = localizeDocument(session, locale);
    return { ...localized, summary: summarizeImportedBlocks(localized.blocks) };
  }

  // El source_key de la fila en Supabase es el id del documento importado.
  // Se resuelve por id en las secciones de Natación (Entrenamiento AEL/AEM, etc.)
  // y en los desafíos (intro + sesiones de cada reto).
  if (sourceKey) {
    const fromSections = natacionSections
      .flatMap((section) => [...section.documents, ...section.groups.flatMap((group) => group.documents)])
      .find((document) => document.id === sourceKey);

    if (fromSections) {
      return localizeDocument(fromSections, locale);
    }

    for (const challenge of importedChallenges) {
      if (challenge.intro?.id === sourceKey) {
        return localizeDocument(challenge.intro, locale);
      }

      const session = challenge.sessions.find((item) => item.id === sourceKey);
      if (session) {
        return localizeDocument(session, locale);
      }
    }
  }

  return undefined;
}

export function getChallengeByHref(href: string, locale: Locale = "es") {
  const challenge = [...importedChallenges, ...extraChallengePages].find((item) => item.href === href);
  return challenge ? localizeChallenge(challenge, locale) : undefined;
}

// --- Retos agrupados por familia -------------------------------------------------------
//
// Cada reto (Alcatraz, Triple Corona, Gibraltar, Memorial Mike) tiene una versión por nivel,
// y cada versión es un reto importado con su propia URL. La web los presenta juntos: una
// página por reto con sus niveles desplegables. Las URL de cada nivel siguen existiendo y
// redirigen a la del reto con ese nivel abierto (?nivel=…), así no se rompe ningún enlace.

export const CHALLENGE_LEVELS: readonly ChallengeLevelKey[] = ["principiante", "intermedio", "avanzado"];

// `prefix` agrupa por id del reto importado; el orden de los niveles lo fija CHALLENGE_LEVELS
// y, dentro de un nivel, el del JSON (Triple Corona principiante: la inicial va primero).
const challengeFamilies = [
  { href: "/reto-alcatraz-7km", prefix: "reto-alcatraz-7km-" },
  { href: "/reto-triple-corona", prefix: "reto-triple-corona-" },
  { href: "/reto-gibraltar-14km", prefix: "reto-gibraltar-14km-" },
  { href: "/reto-memorial-mike", prefix: "reto-memorial-mike-" }
];

export const challengeFamilyHrefs = challengeFamilies.map((family) => family.href);

function challengeLevelKey(challenge: ImportedChallenge): ChallengeLevelKey | undefined {
  const text = normalizeImportedText(`${challenge.level ?? ""} ${challenge.id}`);
  return CHALLENGE_LEVELS.find((level) => text.includes(level));
}

export function isChallengeLevelKey(value: unknown): value is ChallengeLevelKey {
  return typeof value === "string" && (CHALLENGE_LEVELS as readonly string[]).includes(value);
}

export function getChallengeFamilyByHref(href: string, locale: Locale = "es"): ChallengeFamily | undefined {
  const family = challengeFamilies.find((item) => item.href === href);
  if (!family) {
    return undefined;
  }

  const members = importedChallenges.filter((challenge) => challenge.id.startsWith(family.prefix));
  const card = getDictionary(locale).challenges.items.find((item) => item.href === href);
  const levels = CHALLENGE_LEVELS.map((key) => {
    const challenges = members.filter((challenge) => challengeLevelKey(challenge) === key).map((challenge) => localizeChallenge(challenge, locale));
    return { key, label: challenges[0]?.level || key, challenges };
  }).filter((level) => level.challenges.length > 0);

  if (!levels.length) {
    return undefined;
  }

  return {
    href,
    title: card?.title ?? levels[0].challenges[0].title,
    distance: card?.distance ?? "",
    goal: card?.goal ?? "",
    levels
  };
}

/** URL del reto (con el nivel) a la que redirige la antigua página de un nivel. */
export function getChallengeFamilyRedirect(href: string) {
  const challenge = importedChallenges.find((item) => item.href === href);
  const family = challenge && challengeFamilies.find((item) => challenge.id.startsWith(item.prefix));
  if (!challenge || !family) {
    return undefined;
  }

  const level = challengeLevelKey(challenge);
  return level ? `${family.href}?nivel=${level}` : family.href;
}
