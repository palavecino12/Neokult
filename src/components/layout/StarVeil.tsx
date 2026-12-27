"use client";

import { motion } from "motion/react";
import { STAR_PATH } from "@/components/brand/Star";
import { EASE } from "@/components/motion";

export type Veil = { href: string; x: number; y: number; scale: number; dark: boolean };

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
        <motion.path
          d={STAR_PATH}
          fill={veil.dark ? "#000" : "#fff"}
          stroke="#fff"
          strokeWidth={veil.dark ? 2 : 0}
          vectorEffect="non-scaling-stroke"
          transition={{ ease: EASE }}
        />
      </motion.svg>
    </motion.div>
  );
}
