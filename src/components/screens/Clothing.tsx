"use client";

import { useRef, useState } from "react";
import { useShell } from "@/components/layout/context";
import { ProductCard } from "@/components/product/ProductCard";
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
    <SectionShell title="Indumentaria">
      <div ref={top} className="scroll-mt-[calc(3.5rem+env(safe-area-inset-top))]" />
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-10 bg-white">
        <div role="group" aria-label="Filtrar por categoría" className="flex gap-1 overflow-x-auto overscroll-x-contain px-3 py-2 [scrollbar-width:none] md:px-12">
          {FILTERS.map((f) => {
            const active = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={(e) => choose(f.id, e.currentTarget)}
                className={`press relative isolate h-11 shrink-0 cursor-pointer px-4 font-display text-base font-bold uppercase ${active ? "text-white" : "text-black"}`}
              >
                <span aria-hidden className={`notch absolute inset-0 -z-10 [--cut:10px] ${active ? "bg-black" : "bg-[#f1f1f1]"}`} />
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* La key repite la entrada al cambiar de filtro. */}
      <ul key={filter} className="grid grid-cols-2 gap-x-1.5 gap-y-5 px-3 pt-2 md:grid-cols-3 md:px-12 lg:grid-cols-4">
        {products.map((product, i) => (
          <li key={product.id} className="reveal" style={{ animationDelay: `${Math.min(i, 5) * 45}ms` }}>
            <ProductCard
              product={product}
              source={`clothing:${product.id}`}
              eager={i < 4}
              onOpen={() => openViewer({ product, source: `clothing:${product.id}`, variant: "clothing" })}
            />
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
