// Datos y textos estáticos de la landing (sin lógica). Extraído de landing-page.tsx
// para reducir el componente monolítico y centralizar la copia.

export const campGalleryImages = Array.from(
  { length: 26 },
  (_, index) => `/import-assets/camps/camp-${String(index + 1).padStart(2, "0")}.webp`
);

export const contactEmail = "bestswim.info@gmail.com";
export const contactWhatsApp = "🇪🇸 +34 614 618 281";
export const contactWhatsAppHref = "whatsapp://send?phone=34614618281";
export const contactEmailHref = `mailto:${contactEmail}?subject=Consulta%20Best%20Swim`;

export const bodyFactoryPartnerLogo = "/import-assets/partners/body-factory.webp";
export const bodyFactoryPartnerUrl = "https://www.bodyfactory.es/gimnasio-wellness-center-pozuelo.html";
export const threeStylePartnerLogo = "/import-assets/partners/3style.webp";
export const threeStylePartnerUrl =
  "https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://www.instagram.com/3styletriatlon/&ved=2ahUKEwi60_qMl4mVAxW6_7sIHR4SEMcQFnoECCIQAQ&usg=AOvVaw2uA_QfvcCHeaINAN3-0rLl";

export const partnersCopy = {
  es: {
    eyebrow: "Partners",
    title: "Partners",
    description: "",
    bodyFactoryName: "Body Factory Pozuelo de Alarcon",
    bodyFactoryType: "Wellness Center",
    threeStyleName: "3Style",
    threeStyleType: "Club de Triatlón",
    threeStyleMeta: "Pozuelo de Alarcón",
    cta: "Ver Partner"
  },
  en: {
    eyebrow: "Partners",
    title: "Partners",
    description: "",
    bodyFactoryName: "Body Factory Pozuelo de Alarcon",
    bodyFactoryType: "Wellness Center",
    threeStyleName: "3Style",
    threeStyleType: "Triathlon Club",
    threeStyleMeta: "Pozuelo de Alarcón",
    cta: "View Partner"
  },
  pt: {
    eyebrow: "Partners",
    title: "Partners",
    description: "",
    bodyFactoryName: "Body Factory Pozuelo de Alarcon",
    bodyFactoryType: "Wellness Center",
    threeStyleName: "3Style",
    threeStyleType: "Clube de Triatlo",
    threeStyleMeta: "Pozuelo de Alarcón",
    cta: "Ver Partner"
  }
} as const;

// Cinta bajo el banner. Antes enumeraba servicios; ahora dice lo que cada uno consigue
// (enfoque de la tanda 7: hablar de lo que gana el nadador, no de lo que ofrecemos).
export const landingServiceTicker = {
  es: {
    label: "Lo que Best Swim hace por ti",
    items: [
      "Pierde el miedo al agua",
      "Aprende a nadar, tengas la edad que tengas",
      "Nada con técnica, sin pelearte con el agua",
      "Cruza la meta de tu primera travesía",
      "Supera la prueba de natación de tu oposición",
      "Tu plan de 4 sesiones cada semana, a tu nivel"
    ]
  },
  en: {
    label: "What Best Swim does for you",
    items: [
      "Lose your fear of the water",
      "Learn to swim, whatever your age",
      "Swim with technique, not against the water",
      "Cross the finish line of your first open-water swim",
      "Pass the swimming test of your public-service exam",
      "Your 4-session plan every week, at your level"
    ]
  },
  pt: {
    label: "O que a Best Swim faz por ti",
    items: [
      "Perde o medo da água",
      "Aprende a nadar, tenhas a idade que tiveres",
      "Nada com técnica, sem lutar contra a água",
      "Cruza a meta da tua primeira travessia",
      "Supera a prova de natação do teu concurso",
      "O teu plano de 4 sessões por semana, ao teu nível"
    ]
  }
} as const;
