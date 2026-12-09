"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, Clock, Search, Waves } from "lucide-react";
import {
  getContentAccessLimit,
  getLockedContentVariant,
  LockedContentCard,
  type ContentAccessLevel,
  type LockedContentVariant
} from "@/components/content/content-access";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type {
  ChallengeFamily,
  ChallengeLevelGroup,
  ChallengeLevelKey,
  ContentBlock,
  ImportedChallenge,
  ImportedDocument,
  ImportedSection,
  RichRun,
  TableCell
} from "@/content/types";
import type { Locale } from "@/i18n/config";
import { colorForZoneToken, zoneLegend, zoneTextColor, zoneTokenPattern } from "@/content/zones";
import { cn } from "@/lib/utils";

// El mapeo de colores por zona/intensidad vive en src/content/zones.json (fuente única).
// Ver docs/COLORES-ZONAS-ENTRENAMIENTO.md y la rutina scripts/validate-sessions.mjs.
const openWaterSectionHref = "/natacion/aguas-abiertas-y-triatlon";
const trainingSectionHref = "/natacion/entrenamiento";
const searchableSectionHrefs = new Set(["/natacion/tecnica", trainingSectionHref, openWaterSectionHref, "/natacion/multimedia"]);

const contentLabels = {
  es: {
    swimming: "Natación",
    challenge: "Reto",
    chooseLevel: "Elige tu nivel",
    levelsCount: "niveles",
    sessions: "Sesiones",
    sessionsLower: "sesiones",
    collapsibleSessions: "sesiones colapsables",
    contents: "contenidos",
    searchPlaceholder: "Buscar sesión",
    noResults: "No se encontraron sesiones para",
    intensity: "Intensidad",
    coachCredit: ["Sesión de entrenamiento creada por", "Entrenador Superior de la RFEN"],
    // Mismo orden que legend en zones.json; null = la etiqueta/nombre de zones.json.
    zoneLegend: null
  },
  en: {
    swimming: "Swimming",
    challenge: "Challenge",
    chooseLevel: "Choose your level",
    levelsCount: "levels",
    sessions: "Sessions",
    sessionsLower: "sessions",
    collapsibleSessions: "collapsible sessions",
    contents: "content items",
    searchPlaceholder: "Search session",
    noResults: "No sessions found for",
    intensity: "Intensity",
    coachCredit: ["Training session created by", "RFEN Senior Coach"],
    zoneLegend: [
      { label: "Z1 · AEL", name: "Zone 1 · Light aerobic" },
      { label: "Z2 · AEM", name: "Zone 2 · Medium aerobic" },
      { label: "Z3 · AEI", name: "Zone 3 · Intensive aerobic · aerobic power · critical speed · VO2max" },
      { label: "Z4 · Lactic", name: "Zone 4 · Anaerobic lactic" },
      { label: "Z5 · Max speed", name: "Zone 5 · Anaerobic alactic (maximum speed)" }
    ]
  },
  pt: {
    swimming: "Natação",
    challenge: "Desafio",
    chooseLevel: "Escolhe o teu nível",
    levelsCount: "níveis",
    sessions: "Sessões",
    sessionsLower: "sessões",
    collapsibleSessions: "sessões colapsáveis",
    contents: "conteúdos",
    searchPlaceholder: "Buscar sessão",
    noResults: "Não foram encontradas sessões para",
    intensity: "Intensidade",
    coachCredit: ["Sessão de treino criada por", "Treinador Superior da RFEN"],
    zoneLegend: [
      { label: "Z1 · AEL", name: "Zona 1 · Aeróbio ligeiro" },
      { label: "Z2 · AEM", name: "Zona 2 · Aeróbio médio" },
      { label: "Z3 · AEI", name: "Zona 3 · Aeróbio intensivo · potência aeróbia · velocidade crítica · VO2max" },
      { label: "Z4 · Láctico", name: "Zona 4 · Anaeróbio láctico" },
      { label: "Z5 · Vel. máx", name: "Zona 5 · Anaeróbio aláctico (velocidade máxima)" }
    ]
  }
} as const;

type TrainingGroup = ImportedSection["groups"][number];

type AccessControlledDocument = {
  document: ImportedDocument;
  lockedVariant: LockedContentVariant | null;
};

type AccessControlledTrainingGroup = Omit<TrainingGroup, "documents"> & {
  documents: AccessControlledDocument[];
};

type AccessControlledPreparationPlan = Omit<SplitPreparationPlan, "sessions"> & {
  document: ImportedDocument;
  hasSplitSessions: boolean;
  sessions: AccessControlledDocument[];
  lockedVariant: LockedContentVariant | null;
};

type AccessControlledPreparationGroup = Omit<TrainingGroup, "documents"> & {
  documents: ImportedDocument[];
  plans: AccessControlledPreparationPlan[];
};

type SplitPreparationPlan = {
  introBlocks: ContentBlock[];
  sessions: ImportedDocument[];
};

function readableStyle(run: RichRun): CSSProperties {
  const style: CSSProperties = {};

  if (run.color) {
    style.color = run.color;
  }

  if (run.background) {
    style.backgroundColor = run.background;
    style.color = "#061327";
    style.borderRadius = "0.25rem";
    style.padding = "0.05rem 0.25rem";
  }

  if (run.bold) {
    style.fontWeight = 700;
  }

  if (run.italic) {
    style.fontStyle = "italic";
  }

  if (run.underline) {
    style.textDecoration = "underline";
  }

  return style;
}

function ZoneAwareText({ text }: { text: string }) {
  const parts = text.split(zoneTokenPattern);

  return (
    <>
      {parts.map((part, index) => {
        const color = colorForZoneToken(part);
        if (!color) {
          return <span key={`${part}-${index}`}>{part}</span>;
        }

        return (
          <span
            key={`${part}-${index}`}
            className="mx-0.5 inline-block rounded px-1.5 py-0.5 text-[0.92em] font-bold leading-none"
            style={{ backgroundColor: color, color: zoneTextColor(color) }}
          >
            {part}
          </span>
        );
      })}
    </>
  );
}

function ZoneLegend({ light = false, locale = "es" }: { light?: boolean; locale?: Locale }) {
  const labels = contentLabels[locale];

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2 text-xs",
        light ? "border-swim-ink/10 bg-white/70" : "border-white/10 bg-white/[0.04]"
      )}
    >
      <span className={cn("font-semibold uppercase tracking-[0.14em]", light ? "text-[#155a82]" : "text-swim-steel")}>
        {labels.intensity}
      </span>
      {zoneLegend.map((zone, index) => (
        <span
          key={zone.label}
          title={labels.zoneLegend?.[index]?.name ?? zone.name}
          className="inline-flex items-center rounded px-1.5 py-0.5 text-[0.85em] font-bold leading-none"
          style={{ backgroundColor: zone.color, color: zoneTextColor(zone.color) }}
        >
          {labels.zoneLegend?.[index]?.label ?? zone.label}
        </span>
      ))}
    </div>
  );
}

function RichText({ runs }: { runs: RichRun[] }) {
  return (
    <>
      {runs.map((run, index) => {
        // Solo se desactiva el coloreado de zona si el run trae color/fondo explícito del
        // documento. La negrita/cursiva/subrayado sí pasan por ZoneAwareText, para que los
        // tokens de zona (AEL, AEM, ZONA1…) se coloreen también en títulos y líneas en negrita.
        const hasExplicitStyle = Boolean(run.color || run.background);
        return (
          <span key={`${run.text}-${index}`} style={readableStyle(run)} className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
            {hasExplicitStyle ? run.text : <ZoneAwareText text={run.text} />}
          </span>
        );
      })}
    </>
  );
}

function Paragraph({ block, light = false }: { block: Extract<ContentBlock, { type: "paragraph" }>; light?: boolean }) {
  if (block.variant === "title") {
    return <h3 className={cn("text-2xl font-semibold", light ? "text-swim-ink" : "text-swim-white")}><RichText runs={block.runs} /></h3>;
  }

  if (block.variant === "heading") {
    return <h4 className={cn("pt-5 text-lg font-semibold uppercase tracking-[0.14em]", light ? "text-[#155a82]" : "text-swim-aqua")}><RichText runs={block.runs} /></h4>;
  }

  if (block.variant === "subheading") {
    return <p className={cn("mt-5 rounded-md border px-4 py-3 font-semibold", light ? "border-[#155a82]/25 bg-[#155a82]/[0.08] text-[#0f4a6b]" : "border-swim-cyan/[0.22] bg-swim-cyan/[0.08] text-swim-aqua")}><RichText runs={block.runs} /></p>;
  }

  if (block.variant === "note") {
    return <p className={cn("rounded-md border px-4 py-3 leading-7", light ? "border-swim-ink/10 bg-white text-[#243748]" : "border-white/10 bg-white/[0.06] text-swim-white/[0.86]")}><RichText runs={block.runs} /></p>;
  }

  return <p className={cn("leading-8", light ? "text-[#1b2b3d]" : "text-swim-white/[0.84]")}><RichText runs={block.runs} /></p>;
}

function Cell({ cell, header, light = false }: { cell: TableCell; header: boolean; light?: boolean }) {
  const style: CSSProperties = {};
  if (cell.background) {
    style.backgroundColor = cell.background;
    style.color = "#061327";
  }

  const Tag = header ? "th" : "td";

  return (
    <Tag
      className={cn(
        // pre-line: cada párrafo de la celda del Word llega como una línea separada por "\n".
        "min-w-36 whitespace-pre-line border px-4 py-3 text-left align-top text-sm leading-6",
        light ? "border-swim-ink/10" : "border-white/10",
        header
          ? light
            ? "bg-[#dce9f6] font-semibold text-swim-ink"
            : "bg-white/[0.1] font-semibold text-swim-white"
          : light
            ? "text-[#243748]"
            : "text-swim-white/[0.82]"
      )}
      style={style}
    >
      <RichText runs={cell.runs} />
    </Tag>
  );
}

function RichTable({ block, light = false }: { block: Extract<ContentBlock, { type: "table" }>; light?: boolean }) {
  return (
    <div className={cn("max-w-full overflow-x-auto rounded-lg border", light ? "border-swim-ink/10" : "border-white/10")}>
      <table className={cn("w-full border-collapse", light ? "bg-white" : "bg-swim-navy/[0.42]")}>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={row.map((cell) => cell.text).join("-") || rowIndex}>
              {row.map((cell, cellIndex) => (
                <Cell key={`${rowIndex}-${cellIndex}-${cell.text}`} cell={cell} header={rowIndex === 0} light={light} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Tabla de una fila con como mucho una celda con texto: en el Word es una cabecera de fase
 * (WARM UP, MAIN SET…) maquetada como tabla. Se pinta como cabecera, con solo el texto; si
 * no, una celda vacía al lado salía como una caja vacía. Misma regla que
 * scripts/lib/normalize-content.mjs, que ya la aplica al importar: esto cubre el contenido
 * que llegue sin pasar por ahí.
 */
function headerCellOf(block: Extract<ContentBlock, { type: "table" }>) {
  if (block.rows.length !== 1) return null;
  const filled = block.rows[0].filter((cell) => cell.text.trim());
  return filled.length <= 1 ? (filled[0] ?? { text: "", runs: [] }) : null;
}

function ContentBlocks({ blocks, light = false }: { blocks: ContentBlock[]; light?: boolean }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        if (block.type === "table") {
          const header = headerCellOf(block);
          if (!header) return <RichTable key={`table-${index}`} block={block} light={light} />;
          if (!header.text.trim()) return null;
          return (
            <Paragraph
              key={`header-${index}-${header.text}`}
              block={{ type: "paragraph", text: header.text.trim(), runs: header.runs, variant: "subheading" }}
              light={light}
            />
          );
        }
        return <Paragraph key={`paragraph-${index}-${block.text}`} block={block} light={light} />;
      })}
    </div>
  );
}

function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function blockSearchText(block: ContentBlock) {
  if (block.type === "table") {
    return block.rows.map((row) => row.map((cell) => cell.text).join(" ")).join(" ");
  }

  return block.text;
}

function matchesText(value: string, query: string) {
  const normalizedQuery = normalizeSearch(query);
  return !normalizedQuery || normalizeSearch(value).includes(normalizedQuery);
}

function matchesDocument(document: ImportedDocument, query: string) {
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) {
    return true;
  }

  const searchableText = [
    document.title,
    document.summary,
    document.total || "",
    ...document.categoryPath,
    ...document.blocks.map(blockSearchText)
  ].join(" ");

  return normalizeSearch(searchableText).includes(normalizedQuery);
}

function isSessionHeading(block: ContentBlock): block is Extract<ContentBlock, { type: "paragraph" }> {
  return block.type === "paragraph" && /^sesion\s+\d+/.test(normalizeSearch(block.text));
}

function summarizeBlocks(blocks: ContentBlock[]) {
  const paragraph = blocks.find((block) => block.type === "paragraph" && block.text.trim() && !isSessionHeading(block));
  const text = paragraph?.type === "paragraph" ? paragraph.text.trim() : "";
  return text.length > 180 ? `${text.slice(0, 177)}...` : text;
}

function splitPreparationPlan(document: ImportedDocument): SplitPreparationPlan {
  const introBlocks: ContentBlock[] = [];
  const sessions: ImportedDocument[] = [];
  let currentTitle = "";
  let currentBlocks: ContentBlock[] = [];

  function pushCurrentSession() {
    if (!currentTitle) {
      return;
    }

    sessions.push({
      ...document,
      id: `${document.id}-session-${sessions.length + 1}`,
      title: currentTitle,
      summary: summarizeBlocks(currentBlocks),
      total: undefined,
      blocks: currentBlocks
    });
  }

  document.blocks.forEach((block) => {
    if (isSessionHeading(block)) {
      pushCurrentSession();
      currentTitle = block.text.trim();
      currentBlocks = [];
      return;
    }

    if (currentTitle) {
      currentBlocks.push(block);
    } else {
      introBlocks.push(block);
    }
  });

  pushCurrentSession();

  return { introBlocks, sessions };
}

function countPreparationItems(document: ImportedDocument) {
  return Math.max(1, splitPreparationPlan(document).sessions.length);
}

function getLockedVariantForPosition(
  position: number,
  accessLimit: number,
  lockedVariant: LockedContentVariant | null
) {
  if (!lockedVariant || position <= accessLimit) {
    return null;
  }

  return lockedVariant;
}

export function SessionDisclosure({
  document,
  watermark,
  defaultOpen = false,
  locale,
  lockedVariant = null,
  coachCredit = true
}: {
  document: ImportedDocument;
  watermark: string;
  defaultOpen?: boolean;
  locale?: Locale;
  lockedVariant?: LockedContentVariant | null;
  coachCredit?: boolean;
}) {
  if (lockedVariant && locale) {
    return <LockedContentCard locale={locale} variant={lockedVariant} title={document.title} summary={document.summary} />;
  }

  return (
    <details className="group min-w-0 rounded-lg border border-white/10 bg-white/[0.055] shadow-lift open:border-swim-cyan/[0.32]" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="min-w-0 break-words text-lg font-semibold text-swim-white [overflow-wrap:anywhere]">{document.title}</h3>
            {document.total ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-swim-cyan/[0.12] px-2 py-1 text-xs font-semibold text-swim-aqua">
                <Clock className="h-3.5 w-3.5" />
                {document.total}
              </span>
            ) : null}
          </div>
          {document.summary ? <p className="mt-2 line-clamp-2 text-sm leading-6 text-swim-steel">{document.summary}</p> : null}
        </div>
        <span className="grid h-8 w-8 flex-none place-items-center rounded-md border border-white/10 text-swim-cyan transition group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="relative overflow-hidden rounded-b-lg border-t border-swim-ink/10 bg-[#eef4fb] px-5 py-6">
        <img
          src={watermark}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[min(38%,190px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.06] grayscale"
        />
        <div className="relative z-10">
          <ContentBlocks blocks={document.blocks} light />
          {coachCredit ? <CoachCredit locale={locale} /> : null}
        </div>
      </div>
    </details>
  );
}

// Crédito del entrenador al pie de cada sesión de entrenamiento.
function CoachCredit({ locale = "es" }: { locale?: Locale }) {
  const [before, after] = contentLabels[locale].coachCredit;

  return (
    <p className="mt-6 border-t border-swim-ink/10 pt-3 text-xs italic leading-relaxed text-[#5a6b7b]">
      {before}{" "}
      <span className="font-semibold not-italic text-[#243748]">Iván Santa Cruz</span> — {after}
    </p>
  );
}

function PreparationPlanDisclosure({
  group,
  watermark,
  locale,
  defaultOpen = false
}: {
  group: AccessControlledPreparationGroup;
  watermark: string;
  locale: Locale;
  defaultOpen?: boolean;
}) {
  const labels = contentLabels[locale];
  const sessionCount = group.plans.reduce((count, plan) => count + plan.sessions.length, 0);

  return (
    <details
      className="group/prep min-w-0 rounded-lg border border-swim-cyan/[0.18] bg-swim-ink/[0.58] shadow-lift open:border-swim-cyan/[0.36]"
      open={defaultOpen || undefined}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5">
        <div className="flex min-w-0 items-start gap-3">
          <Waves className="mt-1 h-6 w-6 flex-none text-swim-cyan" />
          <div className="min-w-0">
            <h2 className="break-words text-xl font-semibold text-swim-white [overflow-wrap:anywhere] sm:text-2xl">{group.title}</h2>
            <p className="mt-1 text-sm text-swim-steel">
              {sessionCount ? `${sessionCount} ${labels.sessionsLower}` : `${group.documents.length} ${labels.contents}`}
            </p>
          </div>
        </div>
        <span className="grid h-9 w-9 flex-none place-items-center rounded-md border border-white/10 text-swim-cyan transition group-open/prep:rotate-45">
          +
        </span>
      </summary>

      <div className="grid gap-5 border-t border-white/10 px-4 py-5 sm:px-5">
        {group.plans.map((plan) =>
          plan.hasSplitSessions ? (
            <div key={plan.document.id} className="grid gap-4">
              {plan.introBlocks.length ? (
                <div className="rounded-lg border border-swim-ink/10 bg-[#eef4fb] p-4">
                  <ContentBlocks blocks={plan.introBlocks} light />
                </div>
              ) : null}

              <div className="grid gap-3">
                {plan.sessions.map((session) => (
                  <SessionDisclosure
                    key={session.document.id}
                    document={session.document}
                    watermark={watermark}
                    locale={locale}
                    lockedVariant={session.lockedVariant}
                  />
                ))}
              </div>
            </div>
          ) : (
            <SessionDisclosure
              key={plan.document.id}
              document={plan.document}
              watermark={watermark}
              locale={locale}
              lockedVariant={plan.lockedVariant}
            />
          )
        )}
      </div>
    </details>
  );
}

function TrainingGroupDocuments({
  group,
  watermark,
  locale,
  openSingleDocument = true,
  coachCredit = true
}: {
  group: AccessControlledTrainingGroup;
  watermark: string;
  locale: Locale;
  openSingleDocument?: boolean;
  coachCredit?: boolean;
}) {
  return (
    <div className="grid gap-4">
      {group.documents.map((item, index) => (
        <SessionDisclosure
          key={item.document.id}
          document={item.document}
          watermark={watermark}
          locale={locale}
          lockedVariant={item.lockedVariant}
          defaultOpen={openSingleDocument && index === 0 && group.documents.length === 1}
          coachCredit={coachCredit}
        />
      ))}
    </div>
  );
}

function TrainingGroupSection({
  group,
  watermark,
  collapsible = false,
  locale,
  defaultOpen = false,
  coachCredit = true
}: {
  group: AccessControlledTrainingGroup;
  watermark: string;
  collapsible?: boolean;
  locale: Locale;
  defaultOpen?: boolean;
  coachCredit?: boolean;
}) {
  const labels = contentLabels[locale];

  if (collapsible) {
    return (
      <details
        className="group/main min-w-0 rounded-lg border border-swim-cyan/[0.18] bg-swim-ink/[0.58] shadow-lift open:border-swim-cyan/[0.36]"
        open={defaultOpen || undefined}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5">
          <div className="flex min-w-0 items-start gap-3">
            <Waves className="mt-1 h-6 w-6 flex-none text-swim-cyan" />
            <div className="min-w-0">
              <h2 className="break-words text-xl font-semibold text-swim-white [overflow-wrap:anywhere] sm:text-2xl">{group.title}</h2>
              <p className="mt-1 text-sm text-swim-steel">{group.documents.length} {labels.contents}</p>
            </div>
          </div>
          <span className="grid h-9 w-9 flex-none place-items-center rounded-md border border-white/10 text-swim-cyan transition group-open/main:rotate-45">
            +
          </span>
        </summary>
        <div className="border-t border-white/10 px-4 py-5 sm:px-5">
          <TrainingGroupDocuments group={group} watermark={watermark} locale={locale} openSingleDocument={false} coachCredit={coachCredit} />
        </div>
      </details>
    );
  }

  return (
    <section className="min-w-0 rounded-lg border border-white/10 bg-swim-ink/[0.52] p-4 sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <Waves className="h-6 w-6 text-swim-cyan" />
        <div className="min-w-0">
          <h2 className="break-words text-xl font-semibold [overflow-wrap:anywhere] sm:text-2xl">{group.title}</h2>
          <p className="text-sm text-swim-steel">{group.documents.length} {labels.contents}</p>
        </div>
      </div>
      <TrainingGroupDocuments group={group} watermark={watermark} locale={locale} coachCredit={coachCredit} />
    </section>
  );
}

export function TrainingSectionPage({
  section,
  locale,
  watermark,
  accessLevel,
  afterIntro
}: {
  section: ImportedSection;
  locale: Locale;
  watermark: string;
  accessLevel: ContentAccessLevel;
  /** Bloque que va justo debajo de la presentación del apartado (p. ej. la metodología en Bases). */
  afterIntro?: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const labels = contentLabels[locale];
  const isOpenWaterSection = section.href === openWaterSectionHref;
  const isTrainingSection = section.href === trainingSectionHref;
  const isSearchableSection = searchableSectionHrefs.has(section.href);
  const accessLimit = getContentAccessLimit(accessLevel);
  const lockedVariant = getLockedContentVariant(accessLevel);
  const renderedGroups = useMemo(() => {
    const normalizedQuery = normalizeSearch(query);

    return section.groups.map((group, groupIndex) => {
      const groupMatchesQuery = matchesText(group.title, query);

      if (isOpenWaterSection) {
        const itemsBeforeGroup = section.groups
          .slice(0, groupIndex)
          .reduce(
            (count, previousGroup) =>
              count + previousGroup.documents.reduce((total, document) => total + countPreparationItems(document), 0),
            0
          );
        const plans = group.documents
          .map((document, documentIndex) => {
            const splitPlan = splitPreparationPlan(document);
            const hasSplitSessions = splitPlan.sessions.length > 0;
            const headerMatchesQuery = groupMatchesQuery || matchesText(document.title, query) || matchesText(document.summary, query);
            const itemsBeforeDocument = group.documents
              .slice(0, documentIndex)
              .reduce((count, previousDocument) => count + countPreparationItems(previousDocument), 0);
            const documentStartPosition = itemsBeforeGroup + itemsBeforeDocument + 1;
            const sessions = splitPlan.sessions
              .map((session, sessionIndex) => ({
                document: session,
                lockedVariant: getLockedVariantForPosition(documentStartPosition + sessionIndex, accessLimit, lockedVariant)
              }))
              .filter((item) => headerMatchesQuery || matchesDocument(item.document, query));
            const documentLock = splitPlan.sessions.length
              ? null
              : getLockedVariantForPosition(documentStartPosition, accessLimit, lockedVariant);

            return {
              ...splitPlan,
              document,
              hasSplitSessions,
              sessions,
              lockedVariant: documentLock
            };
          })
          .filter(
            (plan) =>
              !normalizedQuery ||
              plan.sessions.length ||
              (!plan.hasSplitSessions &&
                (groupMatchesQuery ||
                  matchesText(plan.document.title, query) ||
                  matchesText(plan.document.summary, query) ||
                  matchesDocument(plan.document, query)))
          );

        if (!plans.length) {
          return null;
        }

        return (
          <PreparationPlanDisclosure
            key={group.id}
            group={{ ...group, plans }}
            watermark={watermark}
            locale={locale}
            defaultOpen={Boolean(normalizedQuery)}
          />
        );
      }

      const itemsBeforeGroup = section.groups
        .slice(0, groupIndex)
        .reduce((count, previousGroup) => count + previousGroup.documents.length, 0);
      const documents = group.documents
        .map((document, documentIndex) => ({
          document,
          lockedVariant: getLockedVariantForPosition(itemsBeforeGroup + documentIndex + 1, accessLimit, lockedVariant)
        }))
        .filter((item) => groupMatchesQuery || matchesDocument(item.document, query));

      if (!documents.length) {
        return null;
      }

      return (
        <TrainingGroupSection
          key={group.id}
          group={{ ...group, documents }}
          watermark={watermark}
          collapsible={isTrainingSection}
          locale={locale}
          defaultOpen={Boolean(normalizedQuery)}
          coachCredit={isTrainingSection || isOpenWaterSection}
        />
      );
    });
  }, [accessLimit, isOpenWaterSection, isTrainingSection, locale, lockedVariant, query, section.groups, watermark]);
  const hasResults = renderedGroups.some(Boolean);

  return (
    <main className="min-h-screen bg-swim-navy text-swim-white">
      <div className="section-shell py-10">
        <Button variant="secondary" asChild>
          <Link href={`/${locale}`}>
            <ArrowLeft className="h-4 w-4" />
            Best Swim
          </Link>
        </Button>
        <section className="grid gap-6 py-12 lg:grid-cols-[1fr_360px] lg:items-start">
          <div>
            <Badge>{labels.swimming}</Badge>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-normal sm:text-6xl">{section.title}</h1>
            {section.description ? <p className="mt-5 max-w-3xl text-lg leading-8 text-swim-steel">{section.description}</p> : null}
          </div>
          {isSearchableSection ? (
            <label className="relative lg:mt-7">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-swim-cyan" />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={labels.searchPlaceholder}
                className="pl-10"
              />
            </label>
          ) : null}
        </section>

        {afterIntro ? <div className="mb-10">{afterIntro}</div> : null}

        <div className="mb-8">
          <ZoneLegend locale={locale} />
        </div>

        <div className="grid gap-8">
          {hasResults ? renderedGroups : (
            <div className="rounded-lg border border-white/10 bg-white/[0.055] p-6 text-sm text-swim-steel">
              {labels.noResults} {query}.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

/** "7 km", "3×1,5 km": la distancia solo se muestra si es una cifra (no "3 sesiones"). */
function isPlainDistance(value?: string): value is string {
  return Boolean(value && /^[\d\s×x.,-]+km$/i.test(value.trim()));
}

function ChallengeVersion({
  challenge,
  showTitle,
  openIntro,
  watermark,
  locale,
  accessLimit,
  lockedVariant
}: {
  challenge: ImportedChallenge;
  showTitle: boolean;
  openIntro: boolean;
  watermark: string;
  locale: Locale;
  accessLimit: number;
  lockedVariant: LockedContentVariant | null;
}) {
  const labels = contentLabels[locale];

  return (
    <div className="grid min-w-0 gap-4">
      {showTitle ? (
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold text-swim-white">{challenge.title}</h3>
          {isPlainDistance(challenge.distance) ? (
            <span className="rounded-md bg-white/[0.12] px-2.5 py-1 text-xs font-semibold text-swim-white">{challenge.distance}</span>
          ) : null}
        </div>
      ) : null}
      {challenge.intro ? (
        <SessionDisclosure document={challenge.intro} watermark={watermark} locale={locale} defaultOpen={openIntro} coachCredit={false} />
      ) : null}
      {challenge.sessions.length ? (
        <div className="grid gap-3">
          <p className="text-sm font-semibold text-swim-steel">
            {labels.sessions} · {challenge.sessions.length} {labels.collapsibleSessions}
          </p>
          {challenge.sessions.map((document, index) => (
            <SessionDisclosure
              key={document.id}
              document={document}
              watermark={watermark}
              locale={locale}
              lockedVariant={getLockedVariantForPosition(index + 1, accessLimit, lockedVariant)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Página de un reto con todos sus niveles. Cada nivel es un desplegable; se abre el que
 * pide la URL (?nivel=…) o, si no pide ninguno, el primero. Los botones de la
 * cabecera abren el nivel y bajan hasta él.
 */
export function ChallengeFamilyPage({
  family,
  locale,
  watermark,
  accessLevel,
  initialLevel
}: {
  family: ChallengeFamily;
  locale: Locale;
  watermark: string;
  accessLevel: ContentAccessLevel;
  initialLevel?: ChallengeLevelKey;
}) {
  const labels = contentLabels[locale];
  const accessLimit = getContentAccessLimit(accessLevel);
  const lockedVariant = getLockedContentVariant(accessLevel);
  const firstLevel = family.levels.find((level) => level.key === initialLevel)?.key ?? family.levels[0]?.key;
  const [openLevels, setOpenLevels] = useState<ChallengeLevelKey[]>(firstLevel ? [firstLevel] : []);

  // Si la URL pide un nivel (?nivel=…, p. ej. desde la antigua página de ese nivel), se baja
  // hasta él: ya viene abierto desde el servidor.
  useEffect(() => {
    if (initialLevel && family.levels.length > 1) {
      document.getElementById(`nivel-${initialLevel}`)?.scrollIntoView({ block: "start" });
    }
  }, [family.levels.length, initialLevel]);

  function setLevelOpen(key: ChallengeLevelKey, open: boolean) {
    setOpenLevels((current) => {
      if (open === current.includes(key)) return current;
      return open ? [...current, key] : current.filter((item) => item !== key);
    });
  }

  function goToLevel(key: ChallengeLevelKey) {
    setLevelOpen(key, true);
    // La URL recuerda el nivel (compartir o recargar lo abre), sin navegar.
    window.history.replaceState(null, "", `?nivel=${key}`);
    window.requestAnimationFrame(() => {
      document.getElementById(`nivel-${key}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const levelSummary = (level: ChallengeLevelGroup) =>
    level.challenges
      .map((challenge) =>
        [isPlainDistance(challenge.distance) ? challenge.distance : null, `${challenge.sessions.length} ${labels.sessionsLower}`]
          .filter(Boolean)
          .join(" · ")
      )
      .join("  |  ");

  return (
    <main className="min-h-screen bg-swim-navy text-swim-white">
      <section className="relative overflow-hidden bg-swim-ink/[0.72]">
        <div className="absolute inset-0 bg-grid-lines bg-[length:42px_42px] opacity-[0.2]" />
        <div className="section-shell relative py-10">
          <Button variant="secondary" asChild>
            <Link href={`/${locale}#desafios`}>
              <ArrowLeft className="h-4 w-4" />
              Best Swim
            </Link>
          </Button>
          <div className="py-12">
            <Badge>{labels.challenge}</Badge>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-normal sm:text-6xl">{family.title}</h1>
            {family.distance ? <p className="mt-4 text-2xl font-semibold text-swim-cyan">{family.distance}</p> : null}
            {family.goal ? <p className="mt-5 max-w-3xl text-lg leading-8 text-swim-steel">{family.goal}</p> : null}

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-swim-aqua">
                {labels.chooseLevel} · {family.levels.length} {labels.levelsCount}
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {family.levels.map((level) => (
                  <button
                    key={level.key}
                    type="button"
                    onClick={() => goToLevel(level.key)}
                    aria-controls={`nivel-${level.key}`}
                    className={cn(
                      "rounded-lg border px-4 py-3 text-left transition hover:border-swim-cyan/60",
                      openLevels.includes(level.key) ? "border-swim-cyan/60 bg-swim-cyan/[0.12]" : "border-white/15 bg-white/[0.05]"
                    )}
                  >
                    <span className="block text-base font-semibold text-swim-white">{level.label}</span>
                    <span className="block text-xs text-swim-steel">{levelSummary(level)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-shell grid gap-6 py-12">
        <ZoneLegend locale={locale} />
        {family.levels.map((level) => (
          <details
            key={level.key}
            id={`nivel-${level.key}`}
            open={openLevels.includes(level.key)}
            onToggle={(event) => setLevelOpen(level.key, event.currentTarget.open)}
            className="group/level min-w-0 scroll-mt-6 rounded-lg border border-swim-cyan/[0.18] bg-swim-ink/[0.58] shadow-lift open:border-swim-cyan/[0.36]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5">
              <div className="flex min-w-0 items-start gap-3">
                <Waves className="mt-1 h-6 w-6 flex-none text-swim-cyan" />
                <div className="min-w-0">
                  <h2 className="break-words text-xl font-semibold text-swim-white [overflow-wrap:anywhere] sm:text-2xl">
                    {family.title} · {level.label}
                  </h2>
                  <p className="mt-1 text-sm text-swim-steel">{levelSummary(level)}</p>
                </div>
              </div>
              <span className="grid h-9 w-9 flex-none place-items-center rounded-md border border-white/10 text-swim-cyan transition group-open/level:rotate-45">
                +
              </span>
            </summary>
            <div className="grid gap-8 border-t border-white/10 px-4 py-5 sm:px-5">
              {level.challenges.map((challenge, index) => (
                <ChallengeVersion
                  key={challenge.id}
                  challenge={challenge}
                  showTitle={level.challenges.length > 1}
                  openIntro={index === 0}
                  watermark={watermark}
                  locale={locale}
                  accessLimit={accessLimit}
                  lockedVariant={lockedVariant}
                />
              ))}
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}
