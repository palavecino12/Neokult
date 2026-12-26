"use client";

import Link from "next/link";
import { EmblemStar, Orbit } from "@/components/brand/Logo";
import { Tape } from "@/components/brand/Tape";
import { ProductCarousel } from "@/components/carousel/ProductCarousel";
import { useShell } from "@/components/layout/context";
import { Screen } from "@/components/layout/Screen";
import { catalog, categoryHref } from "@/data/catalog";

export function CategoryScreen({ groupId, categoryId }: { groupId: string; categoryId: string }) {
  const { openViewer } = useShell();
  const group = catalog.find((g) => g.id === groupId)!;
  const category = group.categories.find((c) => c.id === categoryId)!;
  const scope = `category-${category.id}`;

  return (
    <Screen label={category.label} className="bg-white text-black">
      <div className="flex h-full flex-col pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {/* Bloque negro de título, cerrado por la cinta de marca. */}
        <div className="relative z-10 shrink-0 bg-black pb-7 pt-3 text-white md:pb-10 short:pb-5 short:pt-1">
          <h1 className="px-5 font-display text-[clamp(3rem,15vw,7rem)] font-black uppercase leading-[0.85] md:px-12 short:text-3xl">
            {group.label}
          </h1>
          <nav aria-label="Categorías" className="mt-3 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:px-12 short:mt-1">
            {group.categories.map((c) => (
              <Link
                key={c.id}
                href={categoryHref(group.id, c.id)}
                // Cambiar de categoría no suma historial: "volver" sale al menú.
                replace
                aria-current={c.id === category.id ? "page" : undefined}
                className={`shrink-0 border border-white px-4 py-2 text-xs uppercase tracking-wider short:py-1 ${c.id === category.id ? "bg-white text-black" : "hover:bg-white/20"}`}
              >
                {c.label}
              </Link>
            ))}
          </nav>
        </div>
        <Tape className="relative z-10 -mx-6 -mt-3 shrink-0 -rotate-2 md:-rotate-1" />

        <div className="relative min-h-0 flex-1">
          {/* Emblema gigante detrás de la prenda. */}
          <div aria-hidden className="absolute inset-0 flex items-center justify-center overflow-hidden text-black/10">
            <Orbit className="h-auto w-[135%] max-w-[900px] shrink-0" />
            <EmblemStar className="absolute h-auto w-[135%] max-w-[900px]" />
          </div>
          <ProductCarousel
            products={category.products}
            scope={scope}
            label={category.label}
            onOpen={(i) =>
              openViewer({ items: category.products, index: i, scope, variant: "clothing" })
            }
          />
        </div>
      </div>
    </Screen>
  );
}
