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
      subtitle: "Cómo aprender y potenciar tu natación al máximo",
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
      // Cabecera solo con la etiqueta; los apartados van como hoja de ruta, en el orden
      // en que se recomienda recorrerlos (paso 1 = primer elemento de items).
      eyebrow: "Natación",
      title: "",
      description: "",
      stepLabel: "Paso",
      cta: "Ver apartado",
      items: [
        {
          title: "Multimedia (ejercicios de técnica para el estilo crol)",
          label: "Multimedia",
          summary: "Vídeos de técnica de crol para aprender y corregir paso a paso.",
          description:
            "Ejercicios de técnica (drills) creados para ayudarte y guiarte en el aprendizaje o para mejorar tu técnica en el agua paso a paso, de manera progresiva, hasta alcanzar tus objetivos.",
          motto: "",
          href: "/natacion/multimedia"
        },
        {
          title: "Aprender a nadar (técnica y aprendizaje)",
          label: "Aprender a nadar",
          summary: "Respiración, posición, patada y deslizamiento para disfrutar en el agua.",
          description:
            "Esta sección es perfecta para ti si quieres aprender a nadar y a disfrutar de la natación: sesiones con ejercicios básicos de técnica y multimedia creados para ti. La respiración, la posición y alineación del cuerpo, la patada y la rotación, junto con la sensación de agarrar bien el agua y deslizarte, son las áreas de tu aprendizaje que te van a permitir ser un gran nadador y disfrutar mucho en el agua.",
          motto: "¡¡El mejor nadador no es el que más rápido nada, sino el que más disfruta en el agua!!",
          href: "/natacion/tecnica"
        },
        {
          title: "Sesiones de entrenamiento en piscina",
          label: "Sesiones en piscina",
          summary: "Sesiones creadas por tu entrenador para llegar a tu siguiente nivel.",
          description:
            "Sesiones de entrenamiento en piscina creadas a partir de mi experiencia como entrenador y nadador para que puedas mejorar y llegar a tu siguiente nivel.",
          motto: "¡¡Si quieres llegar a tu siguiente nivel, prueba nuevos caminos y sal de tu zona de confort!!",
          href: "/natacion/entrenamiento"
        },
        {
          title: "Aguas abiertas y triatlón",
          label: "Aguas abiertas y triatlón",
          summary: "Orientación, nado en grupo y técnica para el mar, el lago o el pantano.",
          description:
            "Todos sabemos que el mar, un lago o un pantano son lugares desconocidos y diferentes a una piscina, pero ¿cuántos estamos preparados para afrontarlos? Yo te voy a guiar en el aprendizaje para desarrollar la técnica y las habilidades específicas que necesitas: entender lo que ocurre a tu alrededor, orientarte y nadar en grupo, para que, cuando llegue el momento, estés preparado.",
          motto: "¡¡Ánimo y disfruta!!",
          href: "/natacion/aguas-abiertas-y-triatlon"
        },
        {
          title: "Oposiciones a bombero",
          label: "Oposiciones a bombero",
          summary: "Entrena la prueba de natación para conseguir tu plaza.",
          description:
            "Llevas meses con el temario y la prueba de natación no debería ser la que decida tu plaza. Con mi experiencia, después de entrenar a numerosos opositores a bombero en Madrid, puedo ayudarte a conseguir tu sueño.",
          motto: "",
          href: "/natacion/oposiciones"
        },
        {
          title: "Bases del entrenamiento",
          label: "Bases del entrenamiento",
          summary: "Zonas, conceptos y claves para entender cada sesión.",
          description:
            "Conocimientos básicos para que puedas entender e interpretar mejor las sesiones y los conceptos del entrenamiento en tu proceso de aprendizaje y mejora de tu natación.",
          motto: "¡¡A veces los pequeños detalles son los que más nos ayudan!!",
          href: "/natacion/bases-entrenamiento"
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
      title: "Best Swim Camps",
      description:
        "Vive una experiencia totalmente única, organizada para ti. Te llevaré a lugares especiales en compañía de tus amigos, gente fantástica y deportistas.",
      features: [
        "Grupos reducidos",
        "Para todos los niveles",
        "Alojamiento y desayuno incluidos",
        "Guía durante todo el swim camp",
        "Participación y preparación previa a una travesía de aguas abiertas",
        "Clases técnico-tácticas previas al evento en piscina, mar o pantano"
      ],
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
      description: "Best Swim · Madrid, España",
      paragraphs: [
        "Ser entrenador es mi pasión y estoy feliz de dedicarme a lo que hago todos los días, como llevo haciendo los últimos 20 años. Poder ayudar a las personas a aprender y potenciar su natación hasta alcanzar sus objetivos personales es, sin duda, un regalo muy especial por el que merece la pena levantarse cada mañana e ir a la piscina a entrenar.",
        "Mi objetivo no es solo enseñarte a nadar mejor, sino construir contigo tu propio camino, desde el inicio hasta la competición, y desarrollar una técnica y un estilo propios que te permitan ser un gran nadador tanto en la piscina como en aguas abiertas.",
        "Me encanta viajar y participar en eventos de natación y aguas abiertas por todo el mundo, viviendo experiencias que luego comparto con mis alumnos en las clases y en los eventos que organizo.",
        "Estoy seguro de que puedo ayudarte a encontrar caminos nuevos dentro de la natación y de las aguas abiertas a medida que crece tu experiencia en el agua."
      ],
      education: {
        title: "Formación",
        items: [
          "Licenciado en Ciencias de la Actividad Física y del Deporte (INEF)",
          "Maestro de Educación Física",
          "Entrenador superior de natación por la Real Federación Española de Natación",
          "Especialista en aguas abiertas por la Real Federación Española de Natación",
          "Entrenador personal"
        ]
      },
      location: {
        title: "Localización",
        subtitle: "Sede para las clases presenciales",
        venue: "Body Factory Pozuelo de Alarcón",
        area: "Calle Solano · Pozuelo de Alarcón, Madrid",
        showMap: "Ver mapa",
        directions: "Cómo llegar",
        mapNote: "Al abrir el mapa, Google Maps puede usar sus cookies."
      }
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
      subtitle: "How to learn and take your swimming as far as it can go",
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
      // Cabecera solo con la etiqueta; los apartados van como hoja de ruta, en el orden
      // en que se recomienda recorrerlos (paso 1 = primer elemento de items).
      eyebrow: "Swimming",
      title: "",
      description: "",
      stepLabel: "Step",
      cta: "Open section",
      items: [
        {
          title: "Multimedia (freestyle technique drills)",
          label: "Multimedia",
          summary: "Freestyle technique videos to learn and correct step by step.",
          description:
            "Technique drills created to help and guide you as you learn, or to improve your technique in the water step by step, progressively, until you reach your goals.",
          motto: "",
          href: "/natacion/multimedia"
        },
        {
          title: "Learn to swim (technique and learning)",
          label: "Learn to swim",
          summary: "Breathing, body position, kick and glide so you enjoy the water.",
          description:
            "This section is perfect for you if you want to learn to swim and enjoy swimming: sessions with basic technique drills and videos created for you. Breathing, body position and alignment, kick and rotation, together with the feeling of catching the water properly and gliding, are the areas of your learning that will let you become a great swimmer and really enjoy the water.",
          motto: "The best swimmer isn't the fastest one, but the one who enjoys the water the most!",
          href: "/natacion/tecnica"
        },
        {
          title: "Pool training sessions",
          label: "Pool sessions",
          summary: "Sessions created by your coach to reach your next level.",
          description:
            "Pool training sessions created from my experience as a coach and swimmer so you can improve and reach your next level.",
          motto: "If you want to reach your next level, try new paths and step out of your comfort zone!",
          href: "/natacion/entrenamiento"
        },
        {
          title: "Open water and triathlon",
          label: "Open water and triathlon",
          summary: "Sighting, pack swimming and technique for the sea, lakes and reservoirs.",
          description:
            "We all know the sea, a lake or a reservoir are unfamiliar places, very different from a pool, but how many of us are ready to face them? I'll guide you as you learn the technique and specific skills you need: understanding what's happening around you, sighting and swimming in a pack, so that when the moment comes, you're ready.",
          motto: "Go for it and enjoy!",
          href: "/natacion/aguas-abiertas-y-triatlon"
        },
        {
          title: "Firefighter exams",
          label: "Firefighter exams",
          summary: "Train for the swimming test and earn your place.",
          description:
            "You've spent months on the syllabus, and the swimming test shouldn't be what decides your place. With my experience, after training many firefighter candidates in Madrid, I can help you achieve your dream.",
          motto: "",
          href: "/natacion/oposiciones"
        },
        {
          title: "Training foundations",
          label: "Training foundations",
          summary: "Zones, concepts and keys to understand every session.",
          description:
            "Basic knowledge so you can better understand and interpret the sessions and the key training concepts as you learn and improve your swimming.",
          motto: "Sometimes the small details are what help us most!",
          href: "/natacion/bases-entrenamiento"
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
      title: "Best Swim Camps",
      description:
        "Live a truly unique experience, organised for you. I'll take you to special places with your friends, wonderful people and fellow athletes.",
      features: [
        "Small groups",
        "For all levels",
        "Accommodation and breakfast included",
        "A guide throughout the swim camp",
        "Taking part in an open-water crossing, with preparation beforehand",
        "Technical and tactical lessons before the event in the pool, sea or reservoir"
      ],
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
      description: "Best Swim · Madrid, Spain",
      paragraphs: [
        "Coaching is my passion, and I'm happy to do what I love every day, as I have for the last 20 years. Being able to help people learn and take their swimming further, until they reach their personal goals, is truly a special gift, and it makes it worth getting up every morning and heading to the pool to train.",
        "My goal isn't just to teach you to swim better, but to build your own path with you, from your first steps to competition, and to develop your own technique and style so you can be a great swimmer in the pool and in open water.",
        "I love travelling and taking part in swimming and open-water events all over the world, living experiences that I then share with my students in class and at the events I organise.",
        "I'm sure I can help you find new paths in swimming and open water as your experience in the water grows."
      ],
      education: {
        title: "Qualifications",
        items: [
          "Degree in Physical Activity and Sport Sciences (INEF)",
          "Physical Education teacher",
          "Senior swimming coach, Royal Spanish Swimming Federation",
          "Open-water specialist, Royal Spanish Swimming Federation",
          "Personal trainer"
        ]
      },
      location: {
        title: "Location",
        subtitle: "Base for in-person lessons",
        venue: "Body Factory Pozuelo de Alarcón",
        area: "Calle Solano · Pozuelo de Alarcón, Madrid",
        showMap: "Show map",
        directions: "Get directions",
        mapNote: "When you open the map, Google Maps may use its cookies."
      }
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
      subtitle: "Como aprender e levar a tua natação ao máximo",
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
      // Cabecera solo con la etiqueta; los apartados van como hoja de ruta, en el orden
      // en que se recomienda recorrerlos (paso 1 = primer elemento de items).
      eyebrow: "Natação",
      title: "",
      description: "",
      stepLabel: "Passo",
      cta: "Ver secção",
      items: [
        {
          title: "Multimédia (exercícios de técnica para o estilo crol)",
          label: "Multimédia",
          summary: "Vídeos de técnica de crol para aprender e corrigir passo a passo.",
          description:
            "Exercícios de técnica (drills) criados para te ajudar e guiar na aprendizagem ou para melhorares a tua técnica na água passo a passo, de forma progressiva, até alcançares os teus objetivos.",
          motto: "",
          href: "/natacion/multimedia"
        },
        {
          title: "Aprender a nadar (técnica e aprendizagem)",
          label: "Aprender a nadar",
          summary: "Respiração, posição, pernada e deslize para desfrutares na água.",
          description:
            "Esta secção é perfeita para ti se queres aprender a nadar e desfrutar da natação: sessões com exercícios básicos de técnica e vídeos criados para ti. A respiração, a posição e o alinhamento do corpo, a pernada e a rotação, juntamente com a sensação de agarrar bem a água e de deslizar, são as áreas da tua aprendizagem que te vão permitir ser um grande nadador e desfrutar muito na água.",
          motto: "O melhor nadador não é o que nada mais depressa, mas o que mais desfruta da água!",
          href: "/natacion/tecnica"
        },
        {
          title: "Sessões de treino em piscina",
          label: "Sessões em piscina",
          summary: "Sessões criadas pelo teu treinador para chegares ao próximo nível.",
          description:
            "Sessões de treino em piscina criadas a partir da minha experiência como treinador e nadador para que possas melhorar e chegar ao teu próximo nível.",
          motto: "Se queres chegar ao teu próximo nível, experimenta novos caminhos e sai da tua zona de conforto!",
          href: "/natacion/entrenamiento"
        },
        {
          title: "Águas abertas e triatlo",
          label: "Águas abertas e triatlo",
          summary: "Orientação, nado em grupo e técnica para o mar, lagos e albufeiras.",
          description:
            "Todos sabemos que o mar, um lago ou uma albufeira são lugares desconhecidos e diferentes de uma piscina, mas quantos de nós estamos preparados para os enfrentar? Vou guiar-te na aprendizagem da técnica e das competências específicas de que precisas: entender o que se passa à tua volta, orientar-te e nadar em grupo, para que, quando chegar o momento, estejas preparado.",
          motto: "Força e desfruta!",
          href: "/natacion/aguas-abiertas-y-triatlon"
        },
        {
          title: "Concurso para bombeiro",
          label: "Concurso para bombeiro",
          summary: "Treina a prova de natação e conquista a tua vaga.",
          description:
            "Passaste meses com a matéria e a prova de natação não deveria ser a que decide a tua vaga. Com a minha experiência, depois de treinar muitos candidatos a bombeiro em Madrid, posso ajudar-te a realizar o teu sonho.",
          motto: "",
          href: "/natacion/oposiciones"
        },
        {
          title: "Bases do treino",
          label: "Bases do treino",
          summary: "Zonas, conceitos e chaves para entender cada sessão.",
          description:
            "Conhecimentos básicos para que possas entender e interpretar melhor as sessões e os conceitos do treino no teu processo de aprendizagem e de melhoria da tua natação.",
          motto: "Às vezes são os pequenos detalhes que mais nos ajudam!",
          href: "/natacion/bases-entrenamiento"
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
      title: "Best Swim Camps",
      description:
        "Vive uma experiência verdadeiramente única, organizada para ti. Vou levar-te a lugares especiais na companhia dos teus amigos, de gente fantástica e de outros desportistas.",
      features: [
        "Grupos reduzidos",
        "Para todos os níveis",
        "Alojamento e pequeno-almoço incluídos",
        "Guia durante todo o swim camp",
        "Participação e preparação prévia numa travessia de águas abertas",
        "Aulas técnico-táticas antes do evento, na piscina, no mar ou na albufeira"
      ],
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
      description: "Best Swim · Madrid, Espanha",
      paragraphs: [
        "Ser treinador é a minha paixão e sou feliz por me dedicar ao que faço todos os dias, como faço há 20 anos. Poder ajudar as pessoas a aprender e a potenciar a sua natação até alcançarem os seus objetivos pessoais é, sem dúvida, um presente muito especial, pelo qual vale a pena levantar-me todas as manhãs e ir para a piscina treinar.",
        "O meu objetivo não é só ensinar-te a nadar melhor, mas construir contigo o teu próprio caminho, desde o início até à competição, e desenvolver uma técnica e um estilo próprios que te permitam ser um grande nadador, tanto na piscina como em águas abertas.",
        "Adoro viajar e participar em eventos de natação e águas abertas por todo o mundo, vivendo experiências que depois partilho com os meus alunos nas aulas e nos eventos que organizo.",
        "Tenho a certeza de que te posso ajudar a encontrar novos caminhos na natação e nas águas abertas à medida que a tua experiência na água cresce."
      ],
      education: {
        title: "Formação",
        items: [
          "Licenciado em Ciências da Atividade Física e do Desporto (INEF)",
          "Professor de Educação Física",
          "Treinador superior de natação pela Real Federação Espanhola de Natação",
          "Especialista em águas abertas pela Real Federação Espanhola de Natação",
          "Treinador pessoal"
        ]
      },
      location: {
        title: "Localização",
        subtitle: "Sede das aulas presenciais",
        venue: "Body Factory Pozuelo de Alarcón",
        area: "Calle Solano · Pozuelo de Alarcón, Madrid",
        showMap: "Mostrar mapa",
        directions: "Como chegar",
        mapNote: "Ao abrir o mapa, o Google Maps pode usar os seus cookies."
      }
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
