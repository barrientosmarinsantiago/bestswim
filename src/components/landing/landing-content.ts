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

// Cinta bajo el banner: los mensajes del entrenador (correcciones de la landing, nov. 2026),
// en el tono de la tanda 7: lo que gana el nadador, no la lista de servicios.
export const landingServiceTicker = {
  es: {
    label: "Lo que Best Swim hace por ti",
    items: [
      "Técnica y conocimientos avanzados para todos los nadadores",
      "Sesiones divertidas para tu nivel",
      "Aprende y disfruta en la piscina",
      "Nada con técnica, sin pelearte con el agua",
      "Mejora tu condición física",
      "Forma parte de una comunidad",
      "Participa en los swim camps",
      "Alcanza tus retos y objetivos",
      "Te ayudo con tu oposición de bombero",
      "Prepárate para las aguas abiertas o el triatlón"
    ]
  },
  en: {
    label: "What Best Swim does for you",
    items: [
      "Technique and advanced knowledge for every swimmer",
      "Fun sessions for your level",
      "Learn and enjoy yourself in the pool",
      "Swim with technique, without fighting the water",
      "Improve your fitness",
      "Be part of a community",
      "Join our swim camps",
      "Reach your challenges and goals",
      "I will help you with your firefighter exam",
      "Get ready for open water or triathlon"
    ]
  },
  pt: {
    label: "O que a Best Swim faz por ti",
    items: [
      "Técnica e conhecimentos avançados para todos os nadadores",
      "Sessões divertidas para o teu nível",
      "Aprende e desfruta na piscina",
      "Nada com técnica, sem lutar contra a água",
      "Melhora a tua condição física",
      "Faz parte de uma comunidade",
      "Participa nos swim camps",
      "Alcança os teus desafios e objetivos",
      "Ajudo-te no teu concurso para bombeiro",
      "Prepara-te para as águas abertas ou o triatlo"
    ]
  }
} as const;
