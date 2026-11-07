# Textos de venta — tanda 7 (podcast de copywriting)

Reescritura de los textos de la web con el enfoque del podcast de Isra Bravo en "Las
historias del Mago More" y las notas del cliente (`TANDA 7 (POD CAST)/POD - CAST.pdf`).

## Estrella norte

1. **Entrar en la cabeza del cliente.** Hablar de él, no de nosotros: su miedo al agua, su
   reto, cómo se va a sentir. "Fresas con nata o gusanos": el anzuelo es lo que quiere el
   pez, no lo que nos gusta a nosotros.
2. **Componente emocional.** Te ayudamos a aprender y mejorar, a superar tus miedos, a
   conseguir tus retos y a disfrutar de tu cuerpo en el agua.
3. **Dibujar en la mente.** Imágenes concretas: no hay pared ni línea en el fondo, cruzar
   la meta, salir del agua sintiéndote bien.
4. **Decir la verdad y dar la razón.** Por qué Best Swim es tu sitio, con los defectos
   encima de la mesa ("no es para todo el mundo, y está bien que sea así").
5. **No mostrar necesidad ni competir por precio.** Nada de "sin compromiso" ni súplicas:
   manda el criterio del entrenador y el plan.
6. **Historias.** Mejor una historia real que una lista de títulos. Los títulos van al
   final de la bio, como respaldo, no como presentación.

## Qué se ha cambiado

| Parte | Dónde |
|---|---|
| Banner de la landing (antetítulo, subtítulo, botones) | `src/i18n/dictionaries.ts` → `hero` |
| Cinta bajo el banner: de servicios a beneficios | `src/components/landing/landing-content.ts` → `landingServiceTicker` |
| Sección Natación de la landing (título, entradilla, 6 tarjetas) | `src/i18n/dictionaries.ts` → `programs` |
| Presentación de cada apartado (página de Técnica, Bases, Entrenamiento, Aguas abiertas, Oposiciones, Multimedia) | `src/content/section-copy.ts` |
| Retos, solo en la landing (título, entradilla y texto de cada tarjeta) | `src/i18n/dictionaries.ts` → `challenges` |
| Bio del entrenador | `src/i18n/dictionaries.ts` → `coach` |

Todo en español, inglés y portugués. Las páginas de cada reto, la membresía, las
historias y el portal no se han tocado.

**No se ha inventado ninguna anécdota.** La bio solo usa datos ciertos (años en el agua,
titulación, podios). Las historias reales —un viaje, una travesía, un alumno que perdió el
miedo— las tiene que contar el entrenador; cuando las haya, son lo que más valor añadiría.

## Rollback

Antes del cambio se dejó la etiqueta `backup/pre-tanda7-copy` en GitHub (la versión que
estaba en producción, `f6becad`).

Deshacer solo los textos, conservando cualquier cosa posterior:

```bash
git revert <commit de la tanda 7>
git push origin main
```

Volver exactamente a la versión anterior en una rama aparte, para comparar:

```bash
git switch -c revisar-textos-antiguos backup/pre-tanda7-copy
```

Después, desplegar desde Hostinger como siempre.

## Correcciones del entrenador (noviembre 2026)

El entrenador reescribió parte de la landing con sus palabras. Se aplicaron corrigiendo
solo ortografía y puntuación, y se tradujeron a inglés y portugués:

| Parte | Cambio |
|---|---|
| Banner | Subtítulo: "Cómo aprender y potenciar tu natación al máximo" |
| Cinta bajo el banner | Sus 10 mensajes (técnica para todos, sesiones divertidas, comunidad, swim camps, oposición de bombero…) |
| Natación (tarjetas) | Sus títulos, descripciones y un lema por apartado (`programs.items[].motto`) |
| Página de cada apartado | Muestra el mismo texto que su tarjeta: `section-copy.ts` lo toma de `programs.items` |
| Swim Camps | "Best Swim Camps", su descripción y la lista de lo que incluye (`camps.features`) |
| Entrenador | Bio en primera persona, "Best Swim · Madrid, España", formación y localización con mapa |

El mapa es el de Google Maps de Body Factory (Calle Solano, Pozuelo de Alarcón) y "Cómo
llegar" abre la ficha de Google que pasó el cliente (https://share.google/WUCjaukTKCf1ln2ve).
Como Google Maps pone cookies de terceros, el mapa se carga solo si el visitante aceptó
"Funcionalidad y marketing" en el aviso de cookies, o si pulsa "Ver mapa". El aviso emite
`bestswim:cookie-consent` al guardar, así que el mapa aparece sin recargar. La CSP permite
`https://www.google.com` en `frame-src`.

Copia de seguridad previa: etiqueta `backup/pre-correcciones-landing` (3ffd1de).
