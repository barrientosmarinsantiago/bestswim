"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

// Entrada de cada bloque de la landing al aparecer en pantalla: sube, crece un poco y se
// asienta con un rebote corto (efecto "plop"). Se anima una sola vez por visita. Quien
// tiene activado "reducir movimiento" lo ve estático (MotionConfig en landing-page.tsx).
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 90, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ type: "spring", stiffness: 110, damping: 15, mass: 0.9, delay }}
      style={{ transformOrigin: "50% 0%" }}
    >
      {children}
    </motion.div>
  );
}
