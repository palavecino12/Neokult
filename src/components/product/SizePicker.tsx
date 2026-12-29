"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { EASE } from "@/components/motion";
import type { Product } from "@/data/catalog";

/** Talles y tabla de medidas. El talle elegido se marca en ambos. */
export function SizePicker({ product }: { product: Product }) {
  const { sizes, sizeGuide } = product;
  const [size, setSize] = useState<string | null>(null);
  if (!sizes) return null;

  return (
    <>
      <div role="group" aria-label="Talles" className="mt-5 flex flex-wrap justify-center gap-0.5 lg:justify-start">
        {sizes.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={size === value}
            onClick={() => setSize(value)}
            className={`frame-btn press w-16 px-0 text-xl ${size === value ? "text-(--paper)" : ""}`}
          >
            <DoorFrame outlined />
            {size === value && (
              <motion.span layoutId="size-fill" aria-hidden className="frame-fill" transition={{ duration: 0.35, ease: EASE }}>
                <DoorFrame />
              </motion.span>
            )}
            <span>{value}</span>
          </button>
        ))}
      </div>

      {sizeGuide && (
        <table className="mt-5 w-full text-center text-sm tabular-nums">
          <caption className="pb-2 font-display text-lg font-bold uppercase lg:text-left">
            Medidas <span className="opacity-50">en cm</span>
          </caption>
          <thead>
            <tr className="border-b border-current/30 font-display uppercase">
              <th scope="col" className="py-1.5 font-bold">Talle</th>
              {sizeGuide.columns.map((column) => (
                <th key={column} scope="col" className="py-1.5 font-bold">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizes.map((value) => (
              <tr key={value} className={`border-b border-current/15 transition-colors ${size === value ? "bg-(--ink) text-(--paper)" : ""}`}>
                <th scope="row" className="py-2 font-bold">{value}</th>
                {sizeGuide.rows[value].map((cm, i) => (
                  <td key={sizeGuide.columns[i]} className="py-2">{cm.toLocaleString("es-AR")}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
