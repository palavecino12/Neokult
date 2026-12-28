"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { useShell } from "@/components/layout/context";
import { EASE } from "@/components/motion";
import { ProductObject } from "@/components/product/ProductObject";
import { OrbitRing } from "@/components/ui/Orbit";
import { categories } from "@/data/catalog";
import { SectionShell } from "./SectionShell";

const FILTERS = [{ id: "todo", label: "Todo" }, ...categories];

export function Clothing() {
  const { openViewer } = useShell();
  const [filter, setFilter] = useState("todo");
  const top = useRef<HTMLDivElement>(null);
  const products = categories
    .filter((c) => filter === "todo" || c.id === filter)
    .flatMap((c) => c.products);

  const choose = (id: string, button: HTMLElement) => {
    setFilter(id);
    button.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    // Si ya se había bajado, vuelve al comienzo de la grilla.
    const anchor = top.current;
    if (anchor && anchor.getBoundingClientRect().top < 0) anchor.scrollIntoView();
  };

  return (
    <SectionShell title="Ropa">
      <div ref={top} className="scroll-mt-[calc(4.25rem+env(safe-area-inset-top))]" />
      <div className="sticky top-[calc(4.25rem+env(safe-area-inset-top))] z-10 bg-black">
        <div role="group" aria-label="Filtrar por categoría" className="flex gap-1 overflow-x-auto overscroll-x-contain px-3 py-1 [scrollbar-width:none] md:px-12">
          {FILTERS.map((f) => {
            const active = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={(e) => choose(f.id, e.currentTarget)}
                className={`press relative flex h-11 shrink-0 cursor-pointer items-center px-4 font-display text-base font-bold uppercase transition-opacity ${active ? "" : "opacity-55 hover:opacity-100"}`}
              >
                {active && (
                  <motion.span layoutId="filter-orbit" aria-hidden className="absolute inset-x-0.5 inset-y-1" transition={{ duration: 0.4, ease: EASE }}>
                    <OrbitRing className="-rotate-3" />
                  </motion.span>
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sin tarjetas: cada prenda es un objeto. La key repite la entrada al filtrar. */}
      <ul key={filter} className="grid grid-cols-2 gap-x-2 gap-y-6 px-2 pb-14 pt-3 md:grid-cols-3 md:gap-x-6 md:px-10 lg:grid-cols-4">
        {products.map((product, i) => (
          <li key={product.id} className="max-md:even:translate-y-10">
            <div className="object-in">
              <ProductObject
                product={product}
                source={`clothing:${product.id}`}
                eager={i < 4}
                onOpen={() => openViewer({ product, source: `clothing:${product.id}`, variant: "clothing" })}
              />
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
