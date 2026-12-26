"use client";

import { useState } from "react";
import { StarField, Star } from "@/components/brand/Star";
import { ProductCarousel } from "@/components/carousel/ProductCarousel";
import { useExperience } from "@/components/layout/context";
import { Section } from "@/components/layout/Section";
import type { Group } from "@/data/catalog";

const BACKGROUNDS = ["#f2f2f0", "#dcdcda", "#ebebe9", "#d2d2d0"];

export function ClothingGroup({ group, index }: { group: Group; index: number }) {
  const { openViewer } = useExperience();
  const available = group.categories.filter((c) => c.products.length > 0);
  const upcoming = group.categories.filter((c) => c.products.length === 0);
  const [categoryId, setCategoryId] = useState(available[0]?.id);
  const category = available.find((c) => c.id === categoryId) ?? available[0];
  const scope = `group-${group.id}`;

  return (
    <Section
      id={group.id}
      label={group.label}
      className={category ? "text-black" : "bg-[#111] text-white"}
    >
      {({ near }) => (
        <div
          className="flex h-full flex-col pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-16 short:pb-1 short:pt-11"
          style={category ? { background: BACKGROUNDS[index % BACKGROUNDS.length] } : undefined}
        >
          <StarField className={category ? "text-black/15" : "text-white/35"} />

          <div className="relative px-5 md:px-12">
            <p className="text-[10px] uppercase tracking-[0.35em] opacity-60 short:hidden">
              Indumentaria · 0{index + 1}
            </p>
            <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] md:text-7xl short:text-3xl">
              {group.label}
            </h2>
          </div>

          {category ? (
            <>
              <div className="relative mt-3 short:mt-1 flex shrink-0 gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:px-12">
                {available.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={c.id === category.id}
                    onClick={() => setCategoryId(c.id)}
                    className={`shrink-0 cursor-pointer rounded-full border border-black px-4 py-2 short:py-1 text-xs uppercase tracking-wider transition-colors ${c.id === category.id ? "bg-black text-white" : "hover:bg-black/10"}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="relative min-h-0 flex-1">
                {near && (
                  <ProductCarousel
                    key={category.id}
                    products={category.products}
                    scope={scope}
                    label={category.label}
                    onOpen={(i) =>
                      openViewer({ items: category.products, index: i, scope, variant: "clothing" })
                    }
                  />
                )}
              </div>

              {upcoming.length > 0 && (
                <p className="relative px-5 text-[10px] uppercase leading-relaxed tracking-[0.2em] text-black/60 md:px-12 short:hidden">
                  Próximamente: {upcoming.map((c) => c.label).join(" · ")}
                </p>
              )}
            </>
          ) : (
            <div className="relative flex flex-1 flex-col justify-center px-5 md:px-12">
              <Star className="mb-6 size-10 short:hidden" />
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Próximamente</p>
              <ul className="mt-4 short:mt-2 short:grid short:grid-cols-2 short:gap-x-6">
                {upcoming.map((c) => (
                  <li
                    key={c.id}
                    className="border-t border-white/15 py-3 font-display text-4xl font-semibold uppercase md:text-6xl short:py-2 short:text-3xl"
                  >
                    {c.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
