"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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

// Animación de entrada: el tubo se dibuja tramo a tramo y cada nodo aparece con un rebote
// cuando el tubo llega a él; las tarjetas suben una detrás de otra. Una sola vez por visita.
const STEP_DELAY = 0.22;
const nodeDelay = (index: number) => 0.2 + index * STEP_DELAY;
const once = { once: true, amount: 0.3 } as const;

function PipePath({ d, color, delay, duration = STEP_DELAY }: { d: string; color: string; delay: number; duration?: number }) {
  const transition = { duration, delay, ease: "easeInOut" } as const;
  return (
    <>
      <motion.path d={d} stroke={color} strokeWidth="16" strokeLinecap="round" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={once} transition={transition} />
      <motion.path d={d} stroke="rgba(255,255,255,0.22)" strokeWidth="4" strokeLinecap="round" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={once} transition={transition} />
    </>
  );
}

// Los apartados de Natación como pipeline: un paso por apartado, en el orden en que se
// recomienda recorrerlos (el de programs.items), los seis a la vista sin deslizar. En
// pantallas estrechas el tubo se oculta y quedan las tarjetas en rejilla, con su rótulo.
export function Programs({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  const { items, stepLabel, cta } = dictionary.programs;
  const last = items.length - 1;
  const colorOf = (href: string | undefined) => (href && stepStyle[href] ? stepStyle[href] : fallbackStyle).color;

  return (
    <section id="natacion" className="bg-[linear-gradient(180deg,#061327_0%,#0A2342_100%)] py-16 sm:py-20 [content-visibility:auto] [contain-intrinsic-size:auto_800px]">
      <div className="section-shell">
        <SectionHeading {...dictionary.programs} align="center" />

        <div className="relative mt-8 hidden lg:block" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
          <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            <PipePath d={`M 0 ${nodeY(0)} H ${nodeX(0)}`} color={colorOf(items[0]?.href)} delay={0} duration={0.2} />
            {items.slice(0, last).map((program, index) => (
              <PipePath key={program.href} d={segmentPath(index)} color={colorOf(program.href)} delay={nodeDelay(index) + 0.05} />
            ))}
            <PipePath d={`M ${nodeX(last)} ${nodeY(last)} H ${VIEW_W}`} color={colorOf(items[last]?.href)} delay={nodeDelay(last) + 0.05} duration={0.2} />
          </svg>

          {items.map((program, index) => {
            const { icon: Icon, color } = stepStyle[program.href] ?? fallbackStyle;
            const x = nodeX(index);
            const y = nodeY(index);
            const isTop = y === TOP_Y;

            return (
              <div key={program.href}>
                {/* El posicionamiento va fuera y la animación dentro: así el escalado de la
                    animación no pisa el translate que centra el nodo sobre el tubo. */}
                <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: pct(x, VIEW_W), top: pct(y, VIEW_H) }}>
                  <motion.div
                    initial={{ scale: 0, rotate: -25 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={once}
                    transition={{ type: "spring", stiffness: 260, damping: 13, delay: nodeDelay(index) }}
                  >
                    <Link
                      href={localHref(locale, program.href)}
                      prefetch={false}
                      aria-label={program.label}
                      className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border-[5px] bg-swim-navy shadow-lift transition hover:scale-110"
                      style={{ borderColor: color, color }}
                    >
                      <Icon className="h-7 w-7" />
                    </Link>
                  </motion.div>
                </div>
                <span
                  className="absolute w-44 -translate-x-1/2 text-center text-lg font-semibold leading-tight"
                  style={{
                    left: pct(x, VIEW_W),
                    color,
                    ...(isTop ? { bottom: pct(VIEW_H - y + 46, VIEW_H) } : { top: pct(y + 46, VIEW_H) })
                  }}
                >
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, y: isTop ? 12 : -12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={once}
                    transition={{ duration: 0.35, delay: nodeDelay(index) + 0.15 }}
                  >
                    {program.label}
                  </motion.span>
                </span>
              </div>
            );
          })}
        </div>

        <ol className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:mt-6 lg:grid-cols-6">
          {items.map((program, index) => {
            const { icon: Icon, color } = stepStyle[program.href] ?? fallbackStyle;

            return (
              <motion.li
                key={program.href}
                className="flex"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.25 + index * 0.1 }}
              >
                <Link
                  href={localHref(locale, program.href)}
                  prefetch={false}
                  className="group relative flex flex-1 flex-col rounded-md border-y-4 bg-white/[0.06] px-4 pb-4 pt-8 text-swim-white transition hover:-translate-y-1 hover:bg-white/[0.1]"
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
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
