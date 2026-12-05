import Link from "next/link";
import { BookOpen, ChevronRight, CirclePlay, Flame, Sailboat, Timer, Waves, type LucideIcon } from "lucide-react";
import { localHref, SectionHeading } from "@/components/landing/landing-shared";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Icono y color de cada paso (colores de la paleta de la web: cyan, azul, menta, lima, coral, oro).
const stepStyle: Record<string, { icon: LucideIcon; color: string }> = {
  "/natacion/multimedia": { icon: CirclePlay, color: "#18D8FF" },
  "/natacion/tecnica": { icon: Waves, color: "#4F8CFF" },
  "/natacion/entrenamiento": { icon: Timer, color: "#34D399" },
  "/natacion/aguas-abiertas-y-triatlon": { icon: Sailboat, color: "#C7F94E" },
  "/natacion/oposiciones": { icon: Flame, color: "#FF6B4A" },
  "/natacion/bases-entrenamiento": { icon: BookOpen, color: "#FFC24B" }
};
const fallbackStyle = { icon: Waves, color: "#18D8FF" };

// Geometría del pipeline (viewBox 1200 x 260): una columna de 200 por paso, nodos alternando
// arriba y abajo; el rótulo va por encima del nodo alto y por debajo del bajo, fuera del tubo.
const VIEW_W = 1200;
const VIEW_H = 260;
const TOP_Y = 95;
const BOTTOM_Y = 170;
const nodeX = (index: number) => 100 + index * 200;
const nodeY = (index: number) => (index % 2 === 0 ? TOP_Y : BOTTOM_Y);
const pct = (value: number, total: number) => `${(value / total) * 100}%`;

function segmentPath(index: number) {
  const x1 = nodeX(index);
  const y1 = nodeY(index);
  const x2 = nodeX(index + 1);
  const y2 = nodeY(index + 1);
  return `M ${x1} ${y1} C ${x1 + 100} ${y1}, ${x2 - 100} ${y2}, ${x2} ${y2}`;
}

// Los apartados de Natación como pipeline: un paso por apartado, en el orden en que se
// recomienda recorrerlos (el de programs.items), los seis a la vista sin deslizar. En
// pantallas estrechas el tubo se oculta y quedan las tarjetas en rejilla, con su rótulo.
export function Programs({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  const { items, stepLabel, cta } = dictionary.programs;
  const last = items.length - 1;

  return (
    <section id="natacion" className="bg-[linear-gradient(180deg,#061327_0%,#0A2342_100%)] py-16 sm:py-20 [content-visibility:auto] [contain-intrinsic-size:auto_800px]">
      <div className="section-shell">
        <SectionHeading {...dictionary.programs} align="center" />

        <div className="relative mt-8 hidden lg:block" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
          <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            <path
              d={`M 0 ${nodeY(0)} H ${nodeX(0)}`}
              stroke={(stepStyle[items[0]?.href] ?? fallbackStyle).color}
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
            />
            {items.slice(0, last).map((program, index) => (
              <g key={program.href}>
                <path d={segmentPath(index)} stroke={(stepStyle[program.href] ?? fallbackStyle).color} strokeWidth="16" strokeLinecap="round" fill="none" />
                <path d={segmentPath(index)} stroke="rgba(255,255,255,0.22)" strokeWidth="4" strokeLinecap="round" fill="none" />
              </g>
            ))}
            <path
              d={`M ${nodeX(last)} ${nodeY(last)} H ${VIEW_W}`}
              stroke={(stepStyle[items[last]?.href] ?? fallbackStyle).color}
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          {items.map((program, index) => {
            const { icon: Icon, color } = stepStyle[program.href] ?? fallbackStyle;
            const x = nodeX(index);
            const y = nodeY(index);
            const isTop = y === TOP_Y;

            return (
              <div key={program.href}>
                <Link
                  href={localHref(locale, program.href)}
                  prefetch={false}
                  aria-label={program.label}
                  className="absolute grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[5px] bg-swim-navy shadow-lift transition hover:scale-110"
                  style={{ left: pct(x, VIEW_W), top: pct(y, VIEW_H), borderColor: color, color }}
                >
                  <Icon className="h-7 w-7" />
                </Link>
                <span
                  className="absolute w-44 -translate-x-1/2 text-center text-lg font-semibold leading-tight"
                  style={{
                    left: pct(x, VIEW_W),
                    color,
                    ...(isTop ? { bottom: pct(VIEW_H - y + 46, VIEW_H) } : { top: pct(y + 46, VIEW_H) })
                  }}
                >
                  {program.label}
                </span>
              </div>
            );
          })}
        </div>

        <ol className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:mt-6 lg:grid-cols-6">
          {items.map((program, index) => {
            const { icon: Icon, color } = stepStyle[program.href] ?? fallbackStyle;

            return (
              <li key={program.href} className="flex">
                <Link
                  href={localHref(locale, program.href)}
                  prefetch={false}
                  className="group relative flex flex-1 flex-col rounded-md border-y-4 bg-white/[0.06] px-4 pb-4 pt-8 text-swim-white transition hover:bg-white/[0.1]"
                  style={{ borderColor: color }}
                >
                  <span
                    className="absolute -top-5 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border-[3px] bg-swim-navy text-sm font-bold"
                    style={{ borderColor: color, color }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex items-center justify-center gap-2 text-center text-xs font-semibold uppercase tracking-[0.16em]" style={{ color }}>
                    <Icon className="h-4 w-4 lg:hidden" />
                    {stepLabel} {index + 1}
                  </span>
                  <span className="mt-2 text-center text-lg font-semibold leading-snug lg:hidden">{program.label}</span>
                  <p className="mt-2 text-sm leading-6 text-swim-steel">{program.summary}</p>
                  <span className="mt-auto inline-flex items-center justify-center gap-1 pt-3 text-sm font-semibold" style={{ color }}>
                    {cta}
                    <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
