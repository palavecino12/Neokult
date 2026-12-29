"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { useShell } from "@/components/layout/context";
import { EASE } from "@/components/motion";
import { ProductObject } from "@/components/product/ProductObject";
import { ClothingIntro } from "@/components/store/ClothingIntro";
import { categories } from "@/data/catalog";
import { CATALOG_ID, SectionShell } from "./SectionShell";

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
    <SectionShell title="Indumentaria" light snapIntro intro={<ClothingIntro catalogId={CATALOG_ID} />}>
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
      <ul key={filter} className="grid grid-cols-2 gap-2.5 px-2.5 pb-6 pt-3 md:grid-cols-3 md:gap-5 md:px-10 lg:grid-cols-4">
        {products.map((product) => (
          <li key={product.id}>
            <div className="object-in">
              <ProductObject
                product={product}
                variant="clothing"
                source={`clothing:${product.id}`}
                onOpen={() => openViewer({ product, source: `clothing:${product.id}`, variant: "clothing" })}
              />
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
