"use client";

import { motion } from "motion/react";
import { STAR_PATH } from "@/components/brand/Star";

export type Veil = { href: string; x: number; y: number; scale: number; dark: boolean; replace: boolean };

/** La estrella crece desde el dedo hasta tapar la pantalla (solo transform/opacity). */
export function StarVeil({ veil, onCovered }: { veil: Veil; onCovered: () => void }) {
  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[70] overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <motion.svg
        viewBox="0 0 24 24"
        className="absolute size-[100px]"
        style={{ left: veil.x - 50, top: veil.y - 50 }}
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: veil.scale, rotate: 0 }}
        transition={{ duration: 0.55, ease: [0.6, 0, 0.3, 1] }}
        onAnimationComplete={onCovered}
      >
        <path d={STAR_PATH} fill={veil.dark ? "#1c1c1c" : "#e3e3e3"} stroke="#fff" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </motion.svg>
    </motion.div>
  );
}
