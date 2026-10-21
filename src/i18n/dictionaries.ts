import type { Locale } from "./config";

const sharedImages = {
  hero: "/import-assets/hero/hero-03.webp",
  heroSlides: [
    "/import-assets/hero/hero-03.webp",
    "/import-assets/hero/hero-04.webp",
    "/import-assets/hero/hero-05.webp",
    "/import-assets/hero/hero-08.webp",
    "/import-assets/hero/hero-14.webp",
    "/import-assets/hero/hero-15.webp",
    "/import-assets/hero/hero-16.webp",
    "/import-assets/hero/hero-17.webp",
    "/import-assets/hero/hero-01.webp",
    "/import-assets/hero/hero-02.webp",
    "/import-assets/hero/hero-06.webp",
    "/import-assets/hero/hero-07.webp",
    "/import-assets/hero/hero-09.webp",
    "/import-assets/hero/hero-10.webp",
    "/import-assets/hero/hero-11.webp",
    "/import-assets/hero/hero-12.webp",
    "/import-assets/hero/hero-13.webp"
  ],
  lane:
    "https://horizons-cdn.hostinger.com/c21123b8-48ef-4efa-8696-fe2ff93be9e0/6788b80f2e64fcb310d81fd4ce5bbd45.jpg",
  openWater:
    "https://horizons-cdn.hostinger.com/c21123b8-48ef-4efa-8696-fe2ff93be9e0/72be26e3e723854edfd3a15fa3ec2b10.jpg",
  coach:
    "/import-assets/coach/ivan-santa-cruz.webp",
  alcatraz:
    "/import-assets/challenges/reto-7km.webp",
  gibraltar:
    "/import-assets/challenges/reto-14km-gibraltar.webp",
  riviera:
    "/import-assets/challenges/reto-21km.webp",
  camp:
    "/import-assets/camps/orellana-final-2026.webp"
};

const baseDictionaries = {
  es: {
    meta: {
      title: "Best Swim | Entrenamiento de natación, retos y membresía",
      description:
        "Entrena natación con una metodología clara, sesiones semanales, retos de aguas abiertas y acceso privado para clientes.",
      ogAlt: "Nadador entrenando en aguas abiertas con Best Swim"
    },
    nav: {
      programs: "Natación",
      challenges: "Desafíos",
      stories: "Historias",
      shop: "Tienda",
      camps: "Swim Camps",
      coach: "Entrenador",
      contact: "Contacto",
      pricing: "Membresía",
      portal: "Portal"
    },
    hero: {
      eyebrow: "Aprende · Mejora · Disfruta del agua",
      title: "Best Swim",
      subtitle:
        "Te ayudamos a perderle el miedo al agua, a nadar con técnica y a cruzar la meta que hoy te parece lejana. Y, sobre todo, a disfrutar: de tu cuerpo en el agua y de cómo vas a salir de cada sesión.",
      primaryCta: "Empezar mi plan",
      secondaryCta: "Elegir mi reto",
      dashboardLabel: "",
      progress: "72% completado",
      metricLabel: "Ritmo objetivo",
      metricValue: "1:38 / 100 m"
    },
    quoteTicker: {
      label: "Frases de nadadores",
      items: [
        { quote: "If you can visualize it, you can do it", author: "Adam Peaty" },
        { quote: "If you haven't failed, you aren't pushing hard enough", author: "Adam Peaty" },
        { quote: "Don't limit yourself. You are more capable than you think.", author: "Katie Ledecky" },
        {
          quote: "When I go out and race, I'm not trying to beat opponents; I'm trying to beat what I've done, basically beat myself.",
          author: "Ian Thorpe"
        },
        {
          quote:
            "The water is your friend. You don't have to fight with water, just share the same spirit as the water, and it will help you move",
          author: "Aleksandr Popov"
        },
        {
          quote:
            "You can tell a great athlete not by how many times they win, but how they react when they lose. Because that's what really defines a swimmer",
          author: "Aleksandr Popov"
        }
      ]
    },
    programs: {
      eyebrow: "Entrenamiento",
      title: "¿Dónde estás hoy en el agua?",
      description:
        "Empieza por donde estás, no por donde crees que deberías estar. Cada apartado está pensado para un momento distinto de tu historia como nadador.",
      items: [
        {
          title: "Técnica y aprendizaje",
          description:
            "Para quien traga agua, se agota en dos largos o nunca aprendió del todo. Aquí empiezas a sentir que el agua te sostiene en vez de pelearte con ella.",
          href: "/natacion/tecnica"
        },
        {
          title: "Bases del entrenamiento",
          description:
            "Por qué hoy toca suave y mañana fuerte. Entender tu entrenamiento es la diferencia entre hacer largos y avanzar de verdad.",
          href: "/natacion/bases-entrenamiento"
        },
        {
          title: "Entrenamiento",
          description:
            "Sesiones a tu nivel, escritas por un entrenador y no por un algoritmo. Sabes qué toca cada día y por qué, y notas cómo cada semana nadas un poco mejor.",
          href: "/natacion/entrenamiento"
        },
        {
          title: "Aguas abiertas y triatlón",
          description:
            "Para el día en que te pongas el neopreno y no haya corcheras ni pared donde parar. Llegas a la salida sabiendo orientarte, nadar entre gente y llegar entero a la orilla.",
          href: "/natacion/aguas-abiertas-y-triatlon"
        },
        {
          title: "Oposiciones",
          description:
            "La prueba de natación no debería ser lo que te separe de tu plaza. Entrenas el día del examen: el tiempo, la salida y los nervios.",
          href: "/natacion/oposiciones"
        },
        {
          title: "Multimedia",
          description:
            "Ver un ejercicio bien hecho vale más que leerlo diez veces. Vídeos de técnica de crol para que sepas qué buscar en cada largo.",
          href: "/natacion/multimedia"
        }
      ]
    },
    challenges: {
      eyebrow: "Desafíos",
      title: "Ese reto que llevas tiempo pensando",
      description:
        "Todos tenemos uno: la travesía que viste en un vídeo, la distancia que nunca te atreviste a nadar. Elige el tuyo y te damos el plan, sesión a sesión, para que el día de la prueba solo tengas que disfrutarlo.",
      items: [
        {
          title: "Alcatraz 7K",
          level: "Principiante a avanzado",
          distance: "7 km",
          goal: "Inspirado en la travesía de Alcatraz: 7 km repartidos en sesiones a tu nivel. Tu primer gran reto, para comprobar de lo que eres capaz.",
          image: "",
          href: "/reto-alcatraz-7km-principiante"
        },
        {
          title: "Triple Corona Extremadura",
          level: "Principiante a avanzado",
          distance: "3 etapas",
          goal: "Un homenaje a las tres travesías de aguas abiertas de Extremadura. Tres etapas para descubrir que nadar varios días seguidos también es cosa tuya.",
          image: "",
          href: "/reto-triple-corona-principiante"
        },
        {
          title: "Estrecho de Gibraltar 14K",
          level: "Principiante",
          distance: "14 km",
          goal: "14 km con el nombre de una travesía mítica. Para principiantes que quieren demostrarse que la constancia llega más lejos que el talento.",
          image: "",
          href: "/reto-gibraltar-14km-principiante"
        },
        {
          title: "Memorial Mike",
          level: "Intermedio y avanzado",
          distance: "28-42 km",
          goal: "28 o 42 km en sesiones de 4 a 6 km. No es para todo el mundo, y está bien que sea así: es para quien ya nada con soltura y quiere saber hasta dónde llega.",
          image: "",
          href: "/reto-memorial-mike-28km-intermedio"
        }
      ]
    },
    pricing: {
      eyebrow: "Membresía",
      title: "Membresía Best Swim",
      description:
        "Prueba la plataforma una semana por 1 € o activa Premium para entrenar con planificación semanal, acceso completo a la librería de entrenamientos y multimedia completa.",
      weeklyPass: {
        name: "Pase Semanal",
        price: "1 € / 7 días",
        badge: "Prueba",
        note: "Pago único de 1 €: 7 días de acceso, sin renovación automática. Los permisos especiales se asignan internamente.",
        cta: "Probar una semana",
        features: [
          "Sesiones tipo de entrenamiento: iniciación, intermedio y avanzado",
          "Multimedia de drills básicos",
          "Invitación swim camps",
          "Acceso portal cliente",
          "Acceso básico a librería de sesiones"
        ]
      },
      monthly: "Premium mensual",
      annual: "Premium anual",
      monthlyFallback: "22 € / mes",
      annualFallback: "240 € / año (20 €/mes)",
      annualBadge: "Mejor valor",
      cta: "Activar Premium",
      features: [
        "Portal cliente y planificación: 4 sesiones por semana",
        "Multimedia completa",
        "Descuento tienda 5%",
        "Invitación swim camps",
        "Acceso completo a librería de sesiones"
      ],
      annualFeatures: [
        "Portal cliente y planificación: 4 sesiones por semana",
        "Multimedia completa",
        "Descuento tienda 10%",
        "Invitación swim camps",
        "Acceso completo a librería de sesiones"
      ]
    },
    stories: {
      eyebrow: "Historias",
      title: "Historias reales de Best Swim",
      description:
        "Testimonios en vídeo de nadadores y opositores que han entrenado con metodología Best Swim.",
      items: [
        { title: "Noé", video: "/import-assets/stories/story-01.mp4", poster: "/import-assets/stories/story-01.webp" },
        { title: "Santiago", video: "/import-assets/stories/testimonio-santiago.mp4", poster: "/import-assets/stories/testimonio-santiago.webp" },
        { title: "Alberto", video: "/import-assets/stories/story-03.mp4", poster: "/import-assets/stories/story-03.webp" },
        { title: "Guillermo", video: "/import-assets/stories/story-04.mp4", poster: "/import-assets/stories/story-04.webp" },
        { title: "Iñigo", video: "/import-assets/stories/story-05.mp4", poster: "/import-assets/stories/story-05.webp" },
        { title: "Jesús", video: "/import-assets/stories/story-06.mp4", poster: "/import-assets/stories/story-06.webp" },
        { title: "José Luis", video: "/import-assets/stories/story-07.mp4", poster: "/import-assets/stories/story-07.webp" },
        { title: "Mario", video: "/import-assets/stories/story-08.mp4", poster: "/import-assets/stories/story-08.webp" },
        { title: "Ricardo", video: "/import-assets/stories/story-09.mp4", poster: "/import-assets/stories/story-09.webp" },
        { title: "Silvia", video: "/import-assets/stories/story-10.mp4", poster: "/import-assets/stories/story-10.webp" },
        { title: "Alejandra", video: "/import-assets/stories/testimonio-alejandra.mp4", poster: "/import-assets/stories/testimonio-alejandra.webp" }
      ]
    },
    shop: {
      eyebrow: "Tienda",
      title: "Próximamente - Marketplace en construcción",
      description: "",
      catalogLabel: "Material de natación",
      itemsLabel: "productos preparados",
      items: [
        "Palas de Natación",
        "Pull-buoy",
        "Paracaídas de Resistencia",
        "Tuba Frontal",
        "Tabla de Natación",
        "Gorros de Silicona",
        "Cincha de tobillos",
        "Gomas",
        "Boya",
        "Tempo trainer",
        "Goma/pala de entrenamiento en seco",
        "Goma de resistencia para el agua",
        "Red para material de natación"
      ]
    },
    camps: {
      eyebrow: "Swim Camps",
      title: "Experiencias intensivas para técnica, resistencia y confianza",
      description:
        "Grupos reducidos, preparación previa para competiciones en aguas abiertas y compartir experiencias.",
      featureTitle: "Etapa Final Triple Corona de Aguas Abiertas en Extremadura en Orellana la Vieja (Playa Costa Dulce)",
      featureDate: "Septiembre 12 de 2026.",
      interestCta: "Me interesa",
      infoCta: "Darme más información",
      interestLogin: "Inicia sesión para registrar tu interés.",
      interestSuccess: "Interés registrado. Te avisaremos cuando haya novedades.",
      interestError: "No se pudo registrar el interés. Inicia sesión o inténtalo de nuevo.",
      galleryLabel: "Swim Camp Orellana 2025",
      eventSource: "Fuente oficial FEN",
      infoTitle: "Etapa Final Orellana",
      infoDescription:
        "Resumen de la información oficial disponible para Aguas Abiertas y la Etapa Final Orellana publicada por la Federación Extremeña de Natación.",
      infoItems: [
        { label: "Fecha", value: "13 de septiembre de 2025, según el documento oficial de datos técnicos de la Etapa Final Orellana." },
        { label: "Inscripciones", value: "La página oficial enlaza inscripciones para federados y populares, además del listado oficial de inscritos de Orellana." },
        { label: "Datos técnicos", value: "Distancias de 500 m, 1.500 m y 3.000 m; categorías Alevín, Infantil, Junior, Absoluto y Máster; horario desde las 8:00." },
        { label: "Servicios", value: "Seguros, ambulancia, cronometraje, briefing, avituallamiento, obsequio y medalla para finishers." }
      ],
      officialLink: "https://fexnatacion.com/aguas-abiertas-26/",
      registrationsLink: "https://drive.google.com/file/d/1YuRoIEs8HyquQ1XWaobNsdcD989qTArE/view?usp=drive_link",
      technicalLink: "https://drive.google.com/file/d/1Rg-5Ksz92nytQqif_zyihDbZtmoGEi3m/view?usp=drive_link",
      officialCta: "Ver web oficial",
      registrationsCta: "Ver inscripciones",
      technicalCta: "Ver datos técnicos"
    },
    coach: {
      eyebrow: "Entrenador",
      title: "Iván Santa Cruz",
      description: "Su trabajo no es nadar rápido. Es que tú llegues.",
      paragraphs: [
        "Podríamos empezar contándote lo rápido que nada Iván, pero eso no te va a hacer nadar mejor a ti. Lo que importa es que lleva más de 15 años en el agua y sabe lo que se siente antes de una salida en aguas abiertas: los nervios, el agua fría y la duda de si llegarás.",
        "Por eso entrena personas, no marcas. Al que nunca aprendió a nadar bien, a quien prepara su primera travesía, al opositor al que solo le queda la prueba de natación. A cada uno con sus defectos y desde donde está hoy, sin juzgar y sin prisas, pero con un plan.",
        "Es licenciado en Ciencias de la Actividad Física y del Deporte (INEF), maestro de Educación Física, entrenador superior de natación y especialista en aguas abiertas por la Real Federación Española de Natación, además de entrenador personal.",
        "Y sí, también ha competido mucho: más de 15 podios en pruebas como Oceanman (oro en Perú, plata y bronce en Brasil) o la Triple Corona de Extremadura. Todo eso le sirve para una sola cosa: saber qué necesitas tú para llegar a tu meta."
      ]
    },
    contact: {
      eyebrow: "Contacto",
      title: "",
      description:
        "¡Nos pondremos en contacto en breve!",
      whatsapp: "WhatsApp",
      mail: "Correo"
    },
    footer: {
      tagline: "Entrenamiento de natación, retos y contenido semanal para nadadores que quieren avanzar con método.",
      legal: "Legal",
      privacy: "Privacidad",
      cookies: "Cookies",
      cookiePreferences: "Preferencias de cookies"
    },
    portal: {
      title: "Portal de clientes",
      description: "Accede con Google, Facebook o Apple para ver tus sesiones y gestionar tu membresía.",
      signIn: "Entrar con",
      signOut: "Cerrar sesión",
      myPortal: "Mi portal",
      billing: "Gestionar facturación",
      subscribe: "Activar membresía",
      weeklyTitle: "Plan Semanal",
      locked: "Inicia sesión para ver tu dashboard.",
      inactive: "Tu cuenta existe, pero la membresía activa se validará con Stripe.",
      noSessionsTitle: "Todavía no hay sesiones publicadas",
      noSessionsDescription: "Cuando publiques contenido semanal en Supabase, aparecerá aquí automáticamente según el acceso del cliente.",
      sessionDate: "Fecha",
      difficulty: "Dificultad",
      supabaseMissing: "Faltan variables de Supabase para activar el login.",
      profileSyncError: "No se pudo sincronizar el perfil",
      subscriptionSyncError: "No se pudo leer la membresía",
      contentLoadError: "No se pudo cargar el contenido del portal"
    },
    admin: {
      title: "Admin de entrenamientos",
      description: "Publica sesiones semanales bilingües sin editar código.",
      fields: {
        titleEs: "Título ES",
        titleEn: "Título EN",
        titlePt: "Título PT",
        date: "Fecha",
        difficulty: "Dificultad",
        program: "Programa",
        bodyEs: "Contenido ES",
        bodyEn: "Contenido EN",
        bodyPt: "Contenido PT",
        published: "Publicado"
      },
      save: "Guardar sesión"
    },
    images: sharedImages
  },
  en: {
    meta: {
      title: "Best Swim | Swim training, challenges and membership",
      description:
        "Train swimming with weekly sessions, open-water challenges and a private client portal built for paid membership.",
      ogAlt: "Open-water swimmer training with Best Swim"
    },
    nav: {
      programs: "Training",
      challenges: "Challenges",
      stories: "Stories",
      shop: "Shop",
      camps: "Swim Camps",
      coach: "Coach",
      contact: "Contact",
      pricing: "Membership",
      portal: "Portal"
    },
    hero: {
      eyebrow: "Learn · Improve · Enjoy the water",
      title: "Best Swim",
      subtitle:
        "We help you lose your fear of the water, swim with good technique and cross the finish line that feels so far away today. And, above all, enjoy it: your body in the water and how you'll feel after every session.",
      primaryCta: "Start my plan",
      secondaryCta: "Choose my challenge",
      dashboardLabel: "",
      progress: "72% complete",
      metricLabel: "Target pace",
      metricValue: "1:38 / 100 m"
    },
    quoteTicker: {
      label: "Swimmer quotes",
      items: [
        { quote: "If you can visualize it, you can do it", author: "Adam Peaty" },
        { quote: "If you haven't failed, you aren't pushing hard enough", author: "Adam Peaty" },
        { quote: "Don't limit yourself. You are more capable than you think.", author: "Katie Ledecky" },
        {
          quote: "When I go out and race, I'm not trying to beat opponents; I'm trying to beat what I've done, basically beat myself.",
          author: "Ian Thorpe"
        },
        {
          quote:
            "The water is your friend. You don't have to fight with water, just share the same spirit as the water, and it will help you move",
          author: "Aleksandr Popov"
        },
        {
          quote:
            "You can tell a great athlete not by how many times they win, but how they react when they lose. Because that's what really defines a swimmer",
          author: "Aleksandr Popov"
        }
      ]
    },
    programs: {
      eyebrow: "Training",
      title: "Where are you in the water today?",
      description:
        "Start where you are, not where you think you should be. Each area is designed for a different moment in your story as a swimmer.",
      items: [
        {
          title: "Technique and learning",
          description:
            "For anyone who swallows water, runs out of breath after two lengths or never quite learned. Here the water starts to hold you up instead of fighting you.",
          href: "/natacion/tecnica"
        },
        {
          title: "Training foundations",
          description:
            "Why today is easy and tomorrow is hard. Understanding your training is the difference between swimming lengths and actually improving.",
          href: "/natacion/bases-entrenamiento"
        },
        {
          title: "Training",
          description:
            "Sessions at your level, written by a coach, not an algorithm. You know what each day is for and why, and you feel yourself swim a little better every week.",
          href: "/natacion/entrenamiento"
        },
        {
          title: "Open water and triathlon",
          description:
            "For the day you put on your wetsuit and there are no lane ropes or walls to stop at. You reach the start knowing how to sight, swim in a pack and get to shore in one piece.",
          href: "/natacion/aguas-abiertas-y-triatlon"
        },
        {
          title: "Public-service tests",
          description:
            "The swimming test shouldn't be what stands between you and your place. You train for exam day: the time, the start and the nerves.",
          href: "/natacion/oposiciones"
        },
        {
          title: "Multimedia",
          description:
            "Seeing a drill done well is worth more than reading about it ten times. Freestyle technique videos so you know what to look for on every length.",
          href: "/natacion/multimedia"
        }
      ]
    },
    challenges: {
      eyebrow: "Challenges",
      title: "That challenge you've been thinking about for a while",
      description:
        "We all have one: the crossing you saw in a video, the distance you never dared to swim. Choose yours and we'll give you the plan, session by session, so that on the day all you have to do is enjoy it.",
      items: [
        {
          title: "Alcatraz 7K",
          level: "Beginner to advanced",
          distance: "7 km",
          goal: "Inspired by the Alcatraz crossing: 7 km spread over sessions at your level. Your first big challenge, to find out what you're capable of.",
          image: "",
          href: "/reto-alcatraz-7km-principiante"
        },
        {
          title: "Extremadura Triple Crown",
          level: "Beginner to advanced",
          distance: "3 stages",
          goal: "A tribute to Extremadura's three open-water crossings. Three stages to discover that swimming several days in a row is something you can do too.",
          image: "",
          href: "/reto-triple-corona-principiante"
        },
        {
          title: "Strait of Gibraltar 14K",
          level: "Beginner",
          distance: "14 km",
          goal: "14 km named after a legendary crossing. For beginners who want to prove to themselves that consistency goes further than talent.",
          image: "",
          href: "/reto-gibraltar-14km-principiante"
        },
        {
          title: "Memorial Mike",
          level: "Intermediate and advanced",
          distance: "28-42 km",
          goal: "28 or 42 km in 4 to 6 km sessions. It's not for everyone, and that's fine: it's for those who already swim comfortably and want to see how far they can go.",
          image: "",
          href: "/reto-memorial-mike-28km-intermedio"
        }
      ]
    },
    pricing: {
      eyebrow: "Membership",
      title: "Best Swim Membership",
      description:
        "Try the platform for a week for €1, or activate Premium for weekly planning, complete access to the training library and full multimedia.",
      weeklyPass: {
        name: "Weekly Pass",
        price: "€1 / 7 days",
        badge: "Trial",
        note: "One-off €1 payment: 7 days of access, no auto-renewal. Special permissions are assigned internally.",
        cta: "Try for a week",
        features: [
          "Sample training sessions: beginner, intermediate and advanced",
          "Basic drill multimedia",
          "Swim camp invitations",
          "Client portal access",
          "Basic session-library access"
        ]
      },
      monthly: "Premium monthly",
      annual: "Premium annual",
      monthlyFallback: "€22 / month",
      annualFallback: "€240 / year (€20/month)",
      annualBadge: "Best value",
      cta: "Activate Premium",
      features: [
        "Client portal and planning: 4 sessions per week",
        "Full multimedia access",
        "5% shop discount",
        "Swim camp invitations",
        "Full session-library access"
      ],
      annualFeatures: [
        "Client portal and planning: 4 sessions per week",
        "Full multimedia access",
        "10% shop discount",
        "Swim camp invitations",
        "Full session-library access"
      ]
    },
    stories: {
      eyebrow: "Stories",
      title: "Real Best Swim Stories",
      description:
        "Video testimonials from swimmers and public-service candidates who trained with the Best Swim method.",
      items: [
        { title: "Noé", video: "/import-assets/stories/story-01.mp4", poster: "/import-assets/stories/story-01.webp" },
        { title: "Santiago", video: "/import-assets/stories/testimonio-santiago.mp4", poster: "/import-assets/stories/testimonio-santiago.webp" },
        { title: "Alberto", video: "/import-assets/stories/story-03.mp4", poster: "/import-assets/stories/story-03.webp" },
        { title: "Guillermo", video: "/import-assets/stories/story-04.mp4", poster: "/import-assets/stories/story-04.webp" },
        { title: "Iñigo", video: "/import-assets/stories/story-05.mp4", poster: "/import-assets/stories/story-05.webp" },
        { title: "Jesús", video: "/import-assets/stories/story-06.mp4", poster: "/import-assets/stories/story-06.webp" },
        { title: "José Luis", video: "/import-assets/stories/story-07.mp4", poster: "/import-assets/stories/story-07.webp" },
        { title: "Mario", video: "/import-assets/stories/story-08.mp4", poster: "/import-assets/stories/story-08.webp" },
        { title: "Ricardo", video: "/import-assets/stories/story-09.mp4", poster: "/import-assets/stories/story-09.webp" },
        { title: "Silvia", video: "/import-assets/stories/story-10.mp4", poster: "/import-assets/stories/story-10.webp" },
        { title: "Alejandra", video: "/import-assets/stories/testimonio-alejandra.mp4", poster: "/import-assets/stories/testimonio-alejandra.webp" }
      ]
    },
    shop: {
      eyebrow: "Shop",
      title: "Coming soon - Marketplace under construction",
      description: "",
      catalogLabel: "Swim equipment",
      itemsLabel: "items prepared",
      items: [
        "Swim paddles",
        "Pull buoy",
        "Resistance parachute",
        "Front snorkel",
        "Kickboard",
        "Silicone caps",
        "Ankle band",
        "Resistance bands",
        "Open-water buoy",
        "Tempo trainer",
        "Dryland training band/paddle",
        "Water resistance band",
        "Swim gear mesh bag"
      ]
    },
    camps: {
      eyebrow: "Swim Camps",
      title: "Intensive experiences for technique, endurance and confidence",
      description:
        "Small groups, previous preparation for open-water competitions and shared experiences.",
      featureTitle: "Final stage of the Triple Corona Open Water Series in Extremadura, Orellana la Vieja (Playa Costa Dulce)",
      featureDate: "September 12, 2026.",
      interestCta: "I'm interested",
      infoCta: "Give me more information",
      interestLogin: "Sign in to register your interest.",
      interestSuccess: "Interest registered. We will notify you when there are updates.",
      interestError: "Could not register interest. Sign in or try again.",
      galleryLabel: "Swim Camp Orellana 2025",
      eventSource: "Official FEN source",
      infoTitle: "Orellana Final Stage",
      infoDescription:
        "Summary of the official open-water information available for the Orellana Final Stage published by the Extremadura Swimming Federation.",
      infoItems: [
        { label: "Date", value: "September 13, 2025, according to the official technical-data document for the Orellana Final Stage." },
        { label: "Registration", value: "The official page links registration for federated and popular swimmers, plus the official Orellana entry list." },
        { label: "Technical data", value: "Distances of 500 m, 1,500 m and 3,000 m; Alevín, Infantil, Junior, Absolute and Master categories; schedule from 8:00." },
        { label: "Services", value: "Insurance, ambulance, timing, briefing, aid station, gift and finisher medal." }
      ],
      officialLink: "https://fexnatacion.com/aguas-abiertas-26/",
      registrationsLink: "https://drive.google.com/file/d/1YuRoIEs8HyquQ1XWaobNsdcD989qTArE/view?usp=drive_link",
      technicalLink: "https://drive.google.com/file/d/1Rg-5Ksz92nytQqif_zyihDbZtmoGEi3m/view?usp=drive_link",
      officialCta: "View official site",
      registrationsCta: "View registrations",
      technicalCta: "View technical data"
    },
    coach: {
      eyebrow: "Coach",
      title: "Iván Santa Cruz",
      description: "His job isn't to swim fast. It's to get you there.",
      paragraphs: [
        "We could start by telling you how fast Iván swims, but that won't make you a better swimmer. What matters is that he has spent more than 15 years in the water and knows how it feels before an open-water start: the nerves, the cold water and the doubt about whether you'll make it.",
        "That's why he coaches people, not times. The person who never learned to swim properly, someone preparing their first open-water swim, the candidate who only has the swimming test left. Each of them with their flaws and from where they are today, without judgement and without rushing, but with a plan.",
        "He holds a degree in Physical Activity and Sport Sciences (INEF), is a Physical Education teacher, senior swimming coach and open-water specialist certified by the Royal Spanish Swimming Federation, as well as a personal trainer.",
        "And yes, he has raced a lot too: more than 15 podiums in events such as Oceanman (gold in Peru, silver and bronze in Brazil) and the Extremadura Triple Crown. All of it serves one purpose: knowing what you need to reach your goal."
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "",
      description:
        "We will contact you shortly!",
      whatsapp: "WhatsApp",
      mail: "Email"
    },
    footer: {
      tagline: "Swim training, challenges and weekly content for swimmers who want to progress with method.",
      legal: "Legal",
      privacy: "Privacy",
      cookies: "Cookies",
      cookiePreferences: "Cookie preferences"
    },
    portal: {
      title: "Client portal",
      description: "Sign in with Google, Facebook or Apple to view sessions and manage your membership.",
      signIn: "Continue with",
      signOut: "Sign out",
      myPortal: "My portal",
      billing: "Manage billing",
      subscribe: "Activate membership",
      weeklyTitle: "Weekly Plan",
      locked: "Sign in to view your dashboard.",
      inactive: "Your account exists, but active membership will be validated with Stripe.",
      noSessionsTitle: "No sessions published yet",
      noSessionsDescription: "When you publish weekly content in Supabase, it will appear here automatically according to each client's access.",
      sessionDate: "Date",
      difficulty: "Difficulty",
      supabaseMissing: "Supabase environment variables are missing, so login is disabled.",
      profileSyncError: "Could not sync profile",
      subscriptionSyncError: "Could not read membership",
      contentLoadError: "Could not load portal content"
    },
    admin: {
      title: "Training admin",
      description: "Publish bilingual weekly sessions without editing code.",
      fields: {
        titleEs: "Title ES",
        titleEn: "Title EN",
        titlePt: "Title PT",
        date: "Date",
        difficulty: "Difficulty",
        program: "Program",
        bodyEs: "Content ES",
        bodyEn: "Content EN",
        bodyPt: "Content PT",
        published: "Published"
      },
      save: "Save session"
    },
    images: sharedImages
  }
} as const;

export const dictionaries = {
  ...baseDictionaries,
  pt: {
    ...baseDictionaries.es,
    meta: {
      title: "Best Swim | Treino de natação, desafios e assinatura",
      description:
        "Treine natação com uma metodologia clara, sessões semanais, desafios de águas abertas e acesso privado para clientes.",
      ogAlt: "Nadador treinando em águas abertas com Best Swim"
    },
    nav: {
      programs: "Natação",
      challenges: "Desafios",
      stories: "Histórias",
      shop: "Loja",
      camps: "Swim Camps",
      coach: "Treinador",
      contact: "Contato",
      pricing: "Assinatura",
      portal: "Portal"
    },
    hero: {
      ...baseDictionaries.es.hero,
      eyebrow: "Aprende · Melhora · Desfruta da água",
      subtitle:
        "Ajudamos-te a perder o medo da água, a nadar com técnica e a cruzar a meta que hoje te parece longe. E, acima de tudo, a desfrutar: do teu corpo na água e de como vais sair de cada sessão.",
      primaryCta: "Começar o meu plano",
      secondaryCta: "Escolher o meu desafio",
      nextSession: "Técnica + limiar",
      progress: "72% concluído",
      metricLabel: "Ritmo-alvo"
    },
    quoteTicker: {
      label: "Frases de nadadores",
      items: baseDictionaries.es.quoteTicker.items
    },
    programs: {
      eyebrow: "Treino",
      title: "Onde estás hoje na água?",
      description:
        "Começa por onde estás, não por onde achas que deverias estar. Cada secção foi pensada para um momento diferente da tua história como nadador.",
      items: [
        {
          title: "Técnica e aprendizagem",
          description:
            "Para quem engole água, se esgota em duas piscinas ou nunca chegou a aprender bem. Aqui começas a sentir que a água te sustenta em vez de lutares contra ela.",
          href: "/natacion/tecnica"
        },
        {
          title: "Bases do treino",
          description:
            "Porque hoje é suave e amanhã é forte. Entender o teu treino é a diferença entre fazer piscinas e evoluir a sério.",
          href: "/natacion/bases-entrenamiento"
        },
        {
          title: "Treino",
          description:
            "Sessões ao teu nível, escritas por um treinador e não por um algoritmo. Sabes o que te espera cada dia e porquê, e sentes que cada semana nadas um pouco melhor.",
          href: "/natacion/entrenamiento"
        },
        {
          title: "Águas abertas e triatlo",
          description:
            "Para o dia em que vestires o fato e não houver pistas nem parede onde parar. Chegas à partida a saber orientar-te, nadar no meio de gente e chegar inteiro à margem.",
          href: "/natacion/aguas-abiertas-y-triatlon"
        },
        {
          title: "Provas públicas",
          description:
            "A prova de natação não deveria ser o que te separa da tua vaga. Treinas para o dia do exame: o tempo, a partida e os nervos.",
          href: "/natacion/oposiciones"
        },
        {
          title: "Multimédia",
          description:
            "Ver um exercício bem feito vale mais do que lê-lo dez vezes. Vídeos de técnica de crol para saberes o que procurar em cada piscina.",
          href: "/natacion/multimedia"
        }
      ]
    },
    challenges: {
      eyebrow: "Desafios",
      title: "Aquele desafio em que andas a pensar há algum tempo",
      description:
        "Todos temos um: a travessia que viste num vídeo, a distância que nunca te atreveste a nadar. Escolhe o teu e damos-te o plano, sessão a sessão, para que no dia da prova só tenhas de desfrutar.",
      items: [
        {
          title: "Alcatraz 7K",
          level: "Principiante a avançado",
          distance: "7 km",
          goal: "Inspirado na travessia de Alcatraz: 7 km repartidos em sessões ao teu nível. O teu primeiro grande desafio, para descobrires do que és capaz.",
          image: "",
          href: "/reto-alcatraz-7km-principiante"
        },
        {
          title: "Tríplice Coroa Extremadura",
          level: "Principiante a avançado",
          distance: "3 etapas",
          goal: "Uma homenagem às três travessias de águas abertas da Extremadura. Três etapas para descobrires que nadar vários dias seguidos também é contigo.",
          image: "",
          href: "/reto-triple-corona-principiante"
        },
        {
          title: "Estreito de Gibraltar 14K",
          level: "Principiante",
          distance: "14 km",
          goal: "14 km com o nome de uma travessia mítica. Para principiantes que querem provar a si mesmos que a constância vai mais longe do que o talento.",
          image: "",
          href: "/reto-gibraltar-14km-principiante"
        },
        {
          title: "Memorial Mike",
          level: "Intermédio e avançado",
          distance: "28-42 km",
          goal: "28 ou 42 km em sessões de 4 a 6 km. Não é para toda a gente, e ainda bem: é para quem já nada com à-vontade e quer saber até onde chega.",
          image: "",
          href: "/reto-memorial-mike-28km-intermedio"
        }
      ]
    },
    pricing: {
      eyebrow: "Assinatura",
      title: "Assinatura Best Swim",
      description:
        "Experimente a plataforma uma semana por 1 € ou ative Premium para treinar com planejamento semanal, acesso completo à biblioteca de treinos e multimédia completa.",
      weeklyPass: {
        name: "Passe Semanal",
        price: "1 € / 7 dias",
        badge: "Teste",
        note: "Pagamento único de 1 €: 7 dias de acesso, sem renovação automática. Permissões especiais são atribuídas internamente.",
        cta: "Experimentar uma semana",
        features: [
          "Sessões-modelo de treino: iniciação, intermédio e avançado",
          "Multimédia de drills básicos",
          "Convite para swim camps",
          "Acesso ao portal do cliente",
          "Acesso básico à biblioteca de sessões"
        ]
      },
      monthly: "Premium mensal",
      annual: "Premium anual",
      monthlyFallback: "22 € / mês",
      annualFallback: "240 € / ano (20 €/mês)",
      annualBadge: "Melhor valor",
      cta: "Ativar Premium",
      features: [
        "Portal do cliente e planejamento: 4 sessões por semana",
        "Multimédia completa",
        "Desconto de 5% na loja",
        "Convite para swim camps",
        "Acesso completo à biblioteca de sessões"
      ],
      annualFeatures: [
        "Portal do cliente e planejamento: 4 sessões por semana",
        "Multimédia completa",
        "Desconto de 10% na loja",
        "Convite para swim camps",
        "Acesso completo à biblioteca de sessões"
      ]
    },
    stories: {
      ...baseDictionaries.es.stories,
      eyebrow: "Histórias",
      title: "Histórias reais da Best Swim",
      description:
        "Testemunhos em vídeo de nadadores e candidatos a provas públicas que treinaram com a metodologia Best Swim."
    },
    shop: {
      eyebrow: "Loja",
      title: "Em breve - Marketplace em construção",
      description: "",
      catalogLabel: "Material de natação",
      itemsLabel: "produtos preparados",
      items: [
        "Palmares de natação",
        "Pull-buoy",
        "Paraquedas de resistência",
        "Snorkel frontal",
        "Prancha de natação",
        "Toucas de silicone",
        "Elástico de tornozelos",
        "Elásticos",
        "Boia",
        "Tempo trainer",
        "Elástico/palmar de treino em seco",
        "Elástico de resistência para a água",
        "Rede para material de natação"
      ]
    },
    camps: {
      ...baseDictionaries.es.camps,
      title: "Experiências intensivas para técnica, resistência e confiança",
      description:
        "Grupos reduzidos, preparação prévia para competições em águas abertas e partilha de experiências.",
      featureTitle: "Etapa Final da Tríplice Coroa de Águas Abertas na Extremadura em Orellana la Vieja (Playa Costa Dulce)",
      featureDate: "12 de setembro de 2026.",
      interestCta: "Tenho interesse",
      infoCta: "Dar-me mais informação",
      interestLogin: "Inicie sessão para registrar o seu interesse.",
      interestSuccess: "Interesse registrado. Avisaremos quando houver novidades.",
      interestError: "Não foi possível registrar o interesse. Inicie sessão ou tente novamente.",
      eventSource: "Fonte oficial FEN",
      infoTitle: "Etapa Final Orellana",
      infoDescription:
        "Resumo da informação oficial disponível para Águas Abertas e a Etapa Final Orellana publicada pela Federação Extremadura de Natação.",
      infoItems: [
        { label: "Data", value: "13 de setembro de 2025, segundo o documento oficial de dados técnicos da Etapa Final Orellana." },
        { label: "Inscrições", value: "A página oficial inclui inscrições para federados e populares, além da lista oficial de inscritos de Orellana." },
        { label: "Dados técnicos", value: "Distâncias de 500 m, 1.500 m e 3.000 m; categorias Alevín, Infantil, Júnior, Absoluto e Master; horário a partir das 8:00." },
        { label: "Serviços", value: "Seguros, ambulância, cronometragem, briefing, abastecimento, brinde e medalha para finishers." }
      ],
      officialCta: "Ver site oficial",
      registrationsCta: "Ver inscrições",
      technicalCta: "Ver dados técnicos"
    },
    coach: {
      eyebrow: "Treinador",
      title: "Iván Santa Cruz",
      description: "O trabalho dele não é nadar depressa. É que tu chegues.",
      paragraphs: [
        "Podíamos começar por te contar o quão rápido nada o Iván, mas isso não te vai fazer nadar melhor. O que importa é que tem mais de 15 anos na água e sabe o que se sente antes de uma partida em águas abertas: os nervos, a água fria e a dúvida de se vais chegar.",
        "Por isso treina pessoas, não marcas. Quem nunca aprendeu a nadar bem, quem prepara a sua primeira travessia, o candidato a quem só falta a prova de natação. Cada um com os seus defeitos e a partir de onde está hoje, sem julgar e sem pressas, mas com um plano.",
        "É licenciado em Ciências da Atividade Física e do Desporto (INEF), professor de Educação Física, treinador superior de natação e especialista em águas abertas pela Real Federação Espanhola de Natação, além de treinador pessoal.",
        "E sim, também competiu muito: mais de 15 pódios em provas como o Oceanman (ouro no Peru, prata e bronze no Brasil) ou a Tríplice Coroa da Extremadura. Tudo isso serve para uma única coisa: saber o que tu precisas para chegar à tua meta."
      ]
    },
    contact: {
      eyebrow: "Contato",
      title: "",
      description:
        "Entraremos em contato em breve!",
      whatsapp: "WhatsApp",
      mail: "Email"
    },
    footer: {
      tagline: "Treino de natação, desafios e conteúdo semanal para nadadores que querem evoluir com método.",
      legal: "Legal",
      privacy: "Privacidade",
      cookies: "Cookies",
      cookiePreferences: "Preferências de cookies"
    },
    portal: {
      title: "Portal de clientes",
      description: "Entre com Google, Facebook ou Apple para ver suas sessões e gerenciar sua assinatura.",
      signIn: "Entrar com",
      signOut: "Sair",
      myPortal: "Meu portal",
      billing: "Gerenciar faturamento",
      subscribe: "Ativar assinatura",
      weeklyTitle: "Plano Semanal",
      locked: "Inicie sessão para ver o seu dashboard.",
      inactive: "A sua conta existe, mas a assinatura ativa será validada com Stripe.",
      noSessionsTitle: "Ainda não há sessões publicadas",
      noSessionsDescription: "Quando publicar conteúdo semanal no Supabase, ele aparecerá aqui automaticamente conforme o acesso do cliente.",
      sessionDate: "Data",
      difficulty: "Dificuldade",
      supabaseMissing: "Faltam variáveis do Supabase para ativar o login.",
      profileSyncError: "Não foi possível sincronizar o perfil",
      subscriptionSyncError: "Não foi possível ler a assinatura",
      contentLoadError: "Não foi possível carregar o conteúdo do portal"
    },
    admin: {
      title: "Admin de treinos",
      description: "Publique sessões semanais multilíngues sem editar código.",
      fields: {
        titleEs: "Título ES",
        titleEn: "Título EN",
        titlePt: "Título PT",
        date: "Data",
        difficulty: "Dificuldade",
        program: "Programa",
        bodyEs: "Conteúdo ES",
        bodyEn: "Conteúdo EN",
        bodyPt: "Conteúdo PT",
        published: "Publicado"
      },
      save: "Guardar sessão"
    },
    images: sharedImages
  }
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
