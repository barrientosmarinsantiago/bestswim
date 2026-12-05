import type { CSSProperties, ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import "./metodologia-best-swim.css";

// Metodología Best Swim: embudo con las 7 fases del aprendizaje del crol, de lo básico a lo
// avanzado. Va en Bases del entrenamiento, debajo de la presentación del apartado. El diseño
// viene de content-import/Natacion/Bases del entrenamiento/bestswim-metodologia-embudo.html;
// las clases bsf y su CSS (metodologia-best-swim.css) se mantienen tal cual.

const svgProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#020A18",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const;

// Iconos de cada fase, en el orden de las fases.
const phaseIcons: ReactNode[] = [
  <svg key="1" {...svgProps}><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" /><path d="M9.6 4.6A2 2 0 1 1 11 8H2" /><path d="M12.6 19.4A2 2 0 1 0 14 16H2" /></svg>,
  <svg key="2" {...svgProps}><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /></svg>,
  <svg key="3" {...svgProps}><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></svg>,
  <svg key="4" {...svgProps}><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" /><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" /></svg>,
  <svg key="5" {...svgProps}><path d="M10 2h4" /><path d="M12 14l3-3" /><circle cx="12" cy="14" r="8" /></svg>,
  <svg key="6" {...svgProps}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>,
  <svg key="7" {...svgProps}><circle cx="12" cy="12" r="10" /><path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36z" /></svg>
];

// Color y ancho de cada fase (el embudo se estrecha); las dos últimas son bloques rectos.
const phaseShape = [
  { c: "#7EF2E0", w: "83.33%" },
  { c: "#5EE3EC", w: "76.39%" },
  { c: "#4FD0F7", w: "69.44%" },
  { c: "#5CB8FF", w: "62.5%" },
  { c: "#6FA6FF", w: "55.56%" },
  { c: "#7E95FF", w: "48.96%", block: true },
  { c: "#8F86FF", w: "48.96%", block: true, last: true }
];

type Copy = {
  eyebrow: string;
  title: string;
  lead: string;
  sourceStrong: string;
  sourceRest: string;
  basic: string;
  advanced: string;
  phase: string;
  phases: Array<[name: string, aspects: string]>;
  groupTech: [label: string, name: string];
  groupPerf: [label: string, name: string];
};

const copy: Record<Locale, Copy> = {
  es: {
    eyebrow: "Fases del aprendizaje · Estilo crol",
    title: "Metodología Best Swim",
    lead: "Empiezas por los aspectos técnicos más básicos y avanzas hasta los más avanzados, en un proceso totalmente estructurado para completar cada fase del crol de forma ordenada y progresiva.",
    sourceStrong: "Sesiones con ejercicios y multimedia",
    sourceRest: "para aprender, mejorar y potenciar todas las zonas de tu nado",
    basic: "BÁSICO",
    advanced: "AVANZADO",
    phase: "FASE",
    phases: [
      ["Respiración", "Exhalación, relajación, patrón bilateral de respiración correcto, etc."],
      ["Posición/alineación del cuerpo y batido de piernas", "Posición de la cabeza, alineación y posición del cuerpo, batido eficiente de piernas."],
      ["Rotación y recobro", "Rotación de cadera y hombros, entrada correcta de la mano, longitud de brazada, etc."],
      ["Fase de agarre subacuática", "Modelo técnico de agarre correcto del agua, fuerza, cadencia y eficiencia de nado con tus brazos."],
      ["Coordinación", "“Timing” de la respiración, coordinación entre ambos brazos, la coordinación de la acción de las piernas con los brazos, aprendizaje del batido de 2 o 6 tiempos por cada ciclo de brazada."],
      ["Entrenamiento en el agua", "Sesiones de entrenamiento, ritmos de nado por zonas, mejora condición física en el agua, aprendizaje de fases acíclicas del nado (salidas, llegadas y virajes)."],
      ["Habilidades para las aguas abiertas y el triatlón", "Ejercicios específicos de avistamiento y navegación en aguas abiertas, drafting en grupo, giros de boya, ritmos de nado y gestión de esfuerzo durante la prueba, etc."]
    ],
    groupTech: ["FASES 1–5", "Técnica del crol"],
    groupPerf: ["FASES 6–7", "Rendimiento en el agua"]
  },
  en: {
    eyebrow: "Learning phases · Freestyle",
    title: "Best Swim Methodology",
    lead: "You start with the most basic technical aspects and progress to the most advanced, in a fully structured process to complete each phase of freestyle in an orderly, progressive way.",
    sourceStrong: "Sessions with drills and multimedia",
    sourceRest: "to learn, improve and boost every area of your swimming",
    basic: "BASIC",
    advanced: "ADVANCED",
    phase: "PHASE",
    phases: [
      ["Breathing", "Exhaling, relaxation, a correct bilateral breathing pattern, etc."],
      ["Body position/alignment and kick", "Head position, body alignment and position, an efficient kick."],
      ["Rotation and recovery", "Hip and shoulder rotation, correct hand entry, stroke length, etc."],
      ["Underwater catch phase", "A correct technical model for catching the water, strength, stroke rate and swimming efficiency with your arms."],
      ["Coordination", "Breathing “timing”, coordination between both arms, coordinating the leg action with the arms, learning the 2- or 6-beat kick per stroke cycle."],
      ["Training in the water", "Training sessions, swim paces by zone, improved fitness in the water, learning the acyclic phases of swimming (starts, finishes and turns)."],
      ["Open water and triathlon skills", "Specific sighting and navigation drills for open water, group drafting, buoy turns, swim pacing and effort management during the race, etc."]
    ],
    groupTech: ["PHASES 1–5", "Freestyle technique"],
    groupPerf: ["PHASES 6–7", "Performance in the water"]
  },
  pt: {
    eyebrow: "Fases da aprendizagem · Estilo crol",
    title: "Metodologia Best Swim",
    lead: "Começas pelos aspetos técnicos mais básicos e avanças até aos mais avançados, num processo totalmente estruturado para completar cada fase do crol de forma ordenada e progressiva.",
    sourceStrong: "Sessões com exercícios e multimédia",
    sourceRest: "para aprender, melhorar e potenciar todas as áreas do teu nado",
    basic: "BÁSICO",
    advanced: "AVANÇADO",
    phase: "FASE",
    phases: [
      ["Respiração", "Expiração, relaxamento, padrão de respiração bilateral correto, etc."],
      ["Posição/alinhamento do corpo e batimento de pernas", "Posição da cabeça, alinhamento e posição do corpo, batimento de pernas eficiente."],
      ["Rotação e recuperação", "Rotação da anca e dos ombros, entrada correta da mão, amplitude de braçada, etc."],
      ["Fase de apoio subaquática", "Modelo técnico de apoio correto na água, força, cadência e eficiência de nado com os teus braços."],
      ["Coordenação", "“Timing” da respiração, coordenação entre ambos os braços, coordenação da ação das pernas com os braços, aprendizagem do batimento de 2 ou 6 tempos por cada ciclo de braçada."],
      ["Treino na água", "Sessões de treino, ritmos de nado por zonas, melhoria da condição física na água, aprendizagem das fases acíclicas do nado (partidas, chegadas e viragens)."],
      ["Competências para águas abertas e triatlo", "Exercícios específicos de orientação e navegação em águas abertas, drafting em grupo, viragens nas boias, ritmos de nado e gestão do esforço durante a prova, etc."]
    ],
    groupTech: ["FASES 1–5", "Técnica do crol"],
    groupPerf: ["FASES 6–7", "Rendimento na água"]
  }
};

export function MetodologiaBestSwim({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="bsf" aria-labelledby="bsf-title">
      <div className="bsf__inner">
        <header className="bsf__head">
          <p className="bsf__eyebrow">{t.eyebrow}</p>
          <h2 className="bsf__title" id="bsf-title">
            {t.title}
          </h2>
          <p className="bsf__lead">{t.lead}</p>
        </header>

        <div className="bsf__source">
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="#7EF2E0" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8" />
            <path d="M12 17v4" />
            <path d="M10 7l5 3-5 3z" />
          </svg>
          <span>
            <b>{t.sourceStrong}</b> {t.sourceRest}
          </span>
        </div>
        <div className="bsf__feed" aria-hidden>
          <span />
          <span />
        </div>

        <div className="bsf__funnel">
          <div className="bsf__depth" aria-hidden>
            <span>{t.basic}</span>
            <span className="bsf__depth-line" />
            <span>{t.advanced}</span>
          </div>

          <ol className="bsf__list">
            {t.phases.map(([name, aspects], index) => {
              const shape = phaseShape[index];
              const className = ["bsf__step", shape.block && "bsf__step--block", shape.last && "bsf__step--last"].filter(Boolean).join(" ");

              return (
                <li key={name} className={className} style={{ "--c": shape.c, "--w": shape.w } as CSSProperties}>
                  <div className="bsf__content">
                    {phaseIcons[index]}
                    <div>
                      <h3 className="bsf__name">
                        <span className="bsf__num">
                          {t.phase} {String(index + 1).padStart(2, "0")}
                        </span>
                        {name}
                      </h3>
                      <p className="bsf__aspects">{aspects}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="bsf__group bsf__group--tech" aria-hidden>
            <small>{t.groupTech[0]}</small>
            {t.groupTech[1]}
          </p>
          <p className="bsf__group bsf__group--perf" aria-hidden>
            <small>{t.groupPerf[0]}</small>
            {t.groupPerf[1]}
          </p>
        </div>
      </div>
    </section>
  );
}
