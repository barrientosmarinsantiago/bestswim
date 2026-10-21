import type { Locale } from "@/i18n/config";

// Presentación de cada apartado de Natación (la cabecera de su página).
//
// Escrita con el enfoque de la tanda 7 (podcast de copywriting + notas del cliente): hablar
// del nadador y no de nosotros, de lo que va a sentir y conseguir, con la verdad por
// delante y sin necesidad de vender. Las descripciones cortas de las tarjetas de la landing
// están en src/i18n/dictionaries.ts (programs.items) y van en el mismo tono.
export const sectionIntros: Record<string, Record<Locale, string>> = {
  "/natacion/tecnica": {
    es: "Quizá aprendiste a nadar de pequeño y a tu manera, o quizá nunca llegaste a aprender. Da igual: aquí nadie viene a demostrar nada. Vamos paso a paso —respiración, posición del cuerpo, patada y brazada— hasta que nadar deje de agotarte y empiece a gustarte.",
    en: "Maybe you learned to swim as a child, your own way, or maybe you never really learned. It doesn't matter: nobody comes here to prove anything. We go step by step —breathing, body position, kick and stroke— until swimming stops wearing you out and starts to feel good.",
    pt: "Talvez tenhas aprendido a nadar em pequeno, à tua maneira, ou talvez nunca tenhas chegado a aprender. Não importa: aqui ninguém vem provar nada. Vamos passo a passo —respiração, posição do corpo, pernada e braçada— até que nadar deixe de te esgotar e comece a dar-te prazer."
  },
  "/natacion/bases-entrenamiento": {
    es: "No hace falta ser entrenador para entender tu entrenamiento, pero entenderlo lo cambia todo. Aquí te contamos, sin tecnicismos de más, qué es cada zona de intensidad, cómo medir tu esfuerzo y qué volumen tiene sentido para tu nivel. Cuando sabes por qué haces cada serie, la haces mejor.",
    en: "You don't need to be a coach to understand your training, but understanding it changes everything. Here we explain, without unnecessary jargon, what each intensity zone is, how to measure your effort and what volume makes sense for your level. When you know why you're swimming each set, you swim it better.",
    pt: "Não precisas de ser treinador para entender o teu treino, mas entendê-lo muda tudo. Aqui explicamos-te, sem tecnicismos a mais, o que é cada zona de intensidade, como medir o teu esforço e que volume faz sentido para o teu nível. Quando sabes porque fazes cada série, fazes-la melhor."
  },
  "/natacion/entrenamiento": {
    es: "Cada sesión de esta librería la ha escrito un entrenador pensando en alguien como tú: de tu nivel, con tu tiempo y con ganas de mejorar. Elige tu nivel, sigue el orden y fíjate en cómo, semana a semana, lo que antes te costaba empieza a salir solo.",
    en: "Every session in this library was written by a coach thinking of someone like you: at your level, with your time and the drive to improve. Choose your level, follow the order and notice how, week after week, what used to be hard starts to come naturally.",
    pt: "Cada sessão desta biblioteca foi escrita por um treinador a pensar em alguém como tu: do teu nível, com o teu tempo e com vontade de melhorar. Escolhe o teu nível, segue a ordem e repara como, semana após semana, o que antes te custava começa a sair naturalmente."
  },
  "/natacion/aguas-abiertas-y-triatlon": {
    es: "En el mar o en un pantano no hay pared donde agarrarte ni línea en el fondo que te guíe. Hay olas, gente alrededor y, a veces, miedo. Este apartado existe para que llegues tranquilo a esa salida: sabiendo orientarte, nadar en grupo y que has entrenado para esto.",
    en: "In the sea or a lake there's no wall to hold on to and no line on the bottom to guide you. There are waves, people all around and, sometimes, fear. This section exists so you reach that start line calm: knowing how to sight, swim in a pack and that you've trained for exactly this.",
    pt: "No mar ou numa albufeira não há parede onde te agarrares nem linha no fundo que te guie. Há ondas, gente à volta e, às vezes, medo. Esta secção existe para que chegues tranquilo a essa partida: a saber orientar-te, nadar em grupo e que treinaste para isto."
  },
  "/natacion/oposiciones": {
    es: "Llevas meses con el temario y la prueba de natación no debería ser la que decida tu plaza. Aquí entrenas justo lo que te van a pedir: los 100 metros, la salida, el ritmo y la cabeza fría el día del examen.",
    en: "You've spent months on the syllabus, and the swimming test shouldn't be what decides your place. Here you train exactly what they'll ask of you: the 100 metres, the start, the pace and a cool head on exam day.",
    pt: "Passaste meses com a matéria e a prova de natação não deveria ser a que decide a tua vaga. Aqui treinas exatamente o que te vão pedir: os 100 metros, a partida, o ritmo e a cabeça fria no dia do exame."
  },
  "/natacion/multimedia": {
    es: "La técnica se entiende mejor cuando se ve. Cada vídeo te muestra un ejercicio de crol bien hecho y qué deberías sentir en el agua, para que en tu próximo entrenamiento sepas exactamente qué corregir.",
    en: "Technique makes more sense when you can see it. Each video shows you a freestyle drill done well and what you should feel in the water, so that in your next session you know exactly what to fix.",
    pt: "A técnica entende-se melhor quando se vê. Cada vídeo mostra-te um exercício de crol bem feito e o que deverias sentir na água, para que no teu próximo treino saibas exatamente o que corrigir."
  }
};

export function getSectionIntro(href: string, locale: Locale) {
  return sectionIntros[href]?.[locale];
}
