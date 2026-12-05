"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronRight, CirclePlay, Flame, Sailboat, Timer, Waves, type LucideIcon } from "lucide-react";
import { localHref, RailIndicator, SectionHeading } from "@/components/landing/landing-shared";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const stepIcons: Record<string, LucideIcon> = {
  "/natacion/multimedia": CirclePlay,
  "/natacion/tecnica": Waves,
  "/natacion/entrenamiento": Timer,
  "/natacion/aguas-abiertas-y-triatlon": Sailboat,
  "/natacion/oposiciones": Flame,
  "/natacion/bases-entrenamiento": BookOpen
};

// Los apartados de Natación como hoja de ruta horizontal: un paso por apartado, en el orden
// en que se recomienda recorrerlos (el de programs.items). La línea une los nodos numerados
// por arriba y la fila se recorre deslizando o con los puntos, como el carril de Desafíos.
export function Programs({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  const { items, stepLabel, cta } = dictionary.programs;
  const [activeStep, setActiveStep] = useState(0);
  const railRef = useRef<HTMLOListElement | null>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  // Mientras dura el desplazamiento de un clic en los puntos, el scroll no recalcula el
  // paso activo: si no, el último tramo del recorrido marcaría el paso de al lado.
  const lockUntil = useRef(0);

  function selectStep(index: number) {
    const next = (index + items.length) % items.length;
    const rail = railRef.current;
    const step = stepRefs.current[next];
    setActiveStep(next);
    lockUntil.current = Date.now() + 900;
    if (rail && step) {
      rail.scrollTo({ left: Math.max(0, step.offsetLeft - rail.offsetLeft - 4), behavior: "smooth" });
    }
  }

  // El punto activo sigue al primer paso visible mientras se desliza a mano (los pasos se
  // ajustan por su borde izquierdo); al llegar al final, el último.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) {
      return;
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (Date.now() < lockUntil.current) {
          return;
        }
        if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) {
          setActiveStep(stepRefs.current.length - 1);
          return;
        }
        const distanceOf = (step: HTMLLIElement | null) =>
          step ? Math.abs(step.offsetLeft - rail.offsetLeft - rail.scrollLeft) : Infinity;
        let nearest = 0;
        stepRefs.current.forEach((step, index) => {
          if (distanceOf(step) < distanceOf(stepRefs.current[nearest])) {
            nearest = index;
          }
        });
        setActiveStep(nearest);
      });
    };

    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="natacion" className="bg-[linear-gradient(180deg,#061327_0%,#0A2342_100%)] py-24 [content-visibility:auto] [contain-intrinsic-size:auto_900px]">
      <div className="section-shell overflow-hidden">
        <SectionHeading {...dictionary.programs} align="center" />

        <div className="relative mt-12">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#071a33] to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#09203d] to-transparent sm:w-16" />

          <ol
            ref={railRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((program, index) => {
              const Icon = stepIcons[program.href] ?? Waves;
              const step = index + 1;
              const isLast = index === items.length - 1;

              return (
                <li
                  key={program.href}
                  ref={(node) => {
                    stepRefs.current[index] = node;
                  }}
                  className="flex w-[280px] flex-none snap-start flex-col sm:w-[320px] lg:w-[340px]"
                >
                  {/* Nodo y tramo de línea hasta el siguiente paso; -mr-5 cubre el hueco entre pasos. */}
                  <div aria-hidden className="flex items-center">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full border border-swim-cyan/60 bg-swim-navy text-sm font-bold text-swim-cyan shadow-[0_0_24px_rgba(24,216,255,0.25)]">
                      {step}
                    </span>
                    {isLast ? null : <span className="-mr-5 ml-3 h-px flex-1 bg-gradient-to-r from-swim-cyan/80 to-swim-cobalt/50" />}
                  </div>

                  <Link href={localHref(locale, program.href)} prefetch={false} className="group mt-5 flex flex-1">
                    <article className="flex flex-1 flex-col rounded-lg border border-white/[0.12] bg-white/[0.06] p-6 text-swim-white shadow-lift transition hover:-translate-y-0.5 hover:border-swim-cyan/40 hover:bg-white/[0.09]">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 flex-none place-items-center rounded-md bg-swim-cyan/[0.16] text-swim-cyan">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-swim-cyan">
                          {stepLabel} {step}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold leading-snug">{program.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-swim-steel">{program.description}</p>
                      {program.motto ? (
                        <p className="mt-3 text-sm font-semibold italic leading-6 text-swim-aqua">{program.motto}</p>
                      ) : null}
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-swim-aqua">
                        {cta}
                        <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </article>
                  </Link>
                </li>
              );
            })}
          </ol>

          <RailIndicator count={items.length} activeIndex={activeStep} onSelect={selectStep} label={stepLabel} />
        </div>
      </div>
    </section>
  );
}
