import Link from "next/link";
import { BookOpen, ChevronRight, CirclePlay, Flame, Sailboat, Timer, Waves, type LucideIcon } from "lucide-react";
import { localHref, SectionHeading } from "@/components/landing/landing-shared";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

const stepIcons: Record<string, LucideIcon> = {
  "/natacion/multimedia": CirclePlay,
  "/natacion/tecnica": Waves,
  "/natacion/entrenamiento": Timer,
  "/natacion/aguas-abiertas-y-triatlon": Sailboat,
  "/natacion/oposiciones": Flame,
  "/natacion/bases-entrenamiento": BookOpen
};

// Los apartados de Natación como hoja de ruta: un paso por apartado, en el orden en que se
// recomienda recorrerlos (el de programs.items). En escritorio la línea va al centro y los
// pasos se alternan a cada lado; en móvil la línea va a la izquierda.
export function Programs({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  const { items, stepLabel, cta } = dictionary.programs;

  return (
    <section id="natacion" className="bg-[linear-gradient(180deg,#061327_0%,#0A2342_100%)] py-24 [content-visibility:auto] [contain-intrinsic-size:auto_1600px]">
      <div className="section-shell">
        <SectionHeading {...dictionary.programs} align="center" />

        <div className="relative mx-auto mt-14 max-w-5xl">
          <div
            aria-hidden
            className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-swim-cyan/80 via-swim-cobalt/60 to-swim-aqua/80 lg:left-1/2 lg:-translate-x-1/2"
          />
          <ol className="relative">
            {items.map((program, index) => {
              const Icon = stepIcons[program.href] ?? Waves;
              const step = index + 1;
              const onLeft = index % 2 === 0;

              return (
                <li key={program.href} className="relative pb-10 pl-16 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-20 lg:pl-0">
                  <span
                    aria-hidden
                    className="absolute left-0 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-swim-cyan/60 bg-swim-navy text-sm font-bold text-swim-cyan shadow-[0_0_0_6px_#081d37,0_0_24px_rgba(24,216,255,0.25)] lg:left-1/2 lg:-translate-x-1/2"
                  >
                    {step}
                  </span>

                  <span
                    aria-hidden
                    className={cn(
                      "hidden select-none items-center text-8xl font-bold leading-none text-swim-white/[0.05] lg:row-start-1 lg:flex",
                      onLeft ? "lg:col-start-2 lg:justify-start" : "lg:col-start-1 lg:justify-end"
                    )}
                  >
                    {String(step).padStart(2, "0")}
                  </span>

                  <Link
                    href={localHref(locale, program.href)}
                    prefetch={false}
                    className={cn("group block lg:row-start-1", onLeft ? "lg:col-start-1" : "lg:col-start-2")}
                  >
                    <article className="rounded-lg border border-white/[0.12] bg-white/[0.06] p-6 text-swim-white shadow-lift transition hover:-translate-y-0.5 hover:border-swim-cyan/40 hover:bg-white/[0.09]">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 flex-none place-items-center rounded-md bg-swim-cyan/[0.16] text-swim-cyan">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-swim-cyan">
                          {stepLabel} {step}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">{program.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-swim-steel">{program.description}</p>
                      {program.motto ? (
                        <p className="mt-3 text-sm font-semibold italic leading-6 text-swim-aqua">{program.motto}</p>
                      ) : null}
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-swim-aqua">
                        {cta}
                        <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </article>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
