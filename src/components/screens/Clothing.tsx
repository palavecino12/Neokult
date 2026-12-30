"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { EASE } from "@/components/motion";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionIntro } from "@/components/store/SectionIntro";
import { categories } from "@/data/catalog";
import { MODELS } from "@/data/store";
import { CATALOG_ID, SectionShell } from "./SectionShell";

const FILTERS = [{ id: "todo", label: "Todo" }, ...categories];

const SLIDES = MODELS.map((model) => ({
  id: model.id,
  src: model.src,
  alt: `Modelo ${model.id} con prendas NEOKULT`,
  label: `modelo ${model.id}`,
}));

const intro = (
  <SectionIntro
    catalogId={CATALOG_ID}
    variant="clothing"
    slides={SLIDES}
    listLabel="Modelos"
    title={
      <>
        <span className="block">Vestí tu</span>
        <span className="block">propio culto</span>
      </>
    }
  />
);

export function Clothing() {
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
    <SectionShell title="Indumentaria" variant="clothing" intro={intro}>
      <div ref={top} className="scroll-mt-[calc(var(--header-h)+env(safe-area-inset-top))]" />
      <div className="sticky top-[calc(var(--header-h)+env(safe-area-inset-top))] z-10 bg-(--paper)">
        <div role="group" aria-label="Filtrar por categoría" className="flex gap-0.5 overflow-x-auto overscroll-x-contain px-3 py-2 [scrollbar-width:none] md:px-12">
          {FILTERS.map((f) => {
            const active = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={(e) => choose(f.id, e.currentTarget)}
                className={`frame-btn press text-base ${active ? "text-(--paper)" : ""}`}
              >
                <DoorFrame outlined />
                {active && (
                  <motion.span layoutId="filter-fill" aria-hidden className="frame-fill" transition={{ duration: 0.4, ease: EASE }}>
                    <DoorFrame />
                  </motion.span>
                )}
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* La key repite la entrada al filtrar. */}
      <ProductGrid key={filter} products={products} variant="clothing" />
    </SectionShell>
  );
}
