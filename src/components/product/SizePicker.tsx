"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { EASE } from "@/components/motion";
import { OrbitRing } from "@/components/ui/Orbit";
import type { Product } from "@/data/catalog";

/** Talles y tabla de medidas. El talle elegido se marca en ambos. */
export function SizePicker({ product }: { product: Product }) {
  const { sizes, sizeGuide } = product;
  const [size, setSize] = useState<string | null>(null);
  if (!sizes) return null;

  return (
    <>
      <div role="group" aria-label="Talles" className="mt-5 flex flex-wrap justify-center gap-1 lg:justify-start">
        {sizes.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={size === value}
            onClick={() => setSize(value)}
            className={`press relative h-11 w-14 cursor-pointer font-display text-xl font-bold transition-opacity ${size === value ? "" : "opacity-55 hover:opacity-100"}`}
          >
            {size === value && (
              <motion.span layoutId="size-orbit" aria-hidden className="absolute inset-x-0 inset-y-1" transition={{ duration: 0.35, ease: EASE }}>
                <OrbitRing className="-rotate-12" />
              </motion.span>
            )}
            {value}
          </button>
        ))}
      </div>

      {sizeGuide && (
        <table className="mt-5 w-full text-center text-sm tabular-nums">
          <caption className="pb-2 font-display text-lg font-bold uppercase lg:text-left">
            Medidas <span className="opacity-50">en cm</span>
          </caption>
          <thead>
            <tr className="border-b border-white/30 font-display uppercase">
              <th scope="col" className="py-1.5 font-bold">Talle</th>
              {sizeGuide.columns.map((column) => (
                <th key={column} scope="col" className="py-1.5 font-bold">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizes.map((value) => (
              <tr key={value} className={`border-b border-white/10 transition-colors ${size === value ? "bg-white text-black" : ""}`}>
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
