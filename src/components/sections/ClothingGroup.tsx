"use client";

import { useState } from "react";
import { EmblemStar, Orbit } from "@/components/brand/Logo";
import { Tape } from "@/components/brand/Tape";
import { ProductCarousel } from "@/components/carousel/ProductCarousel";
import { useExperience } from "@/components/layout/context";
import { Section } from "@/components/layout/Section";
import type { Group } from "@/data/catalog";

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
      className={category ? "bg-white text-black" : "bg-black text-white"}
    >
      {({ near }) => (
        <div className="relative flex h-full flex-col pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {/* Bloque negro de título, cerrado por la cinta de marca. */}
          <div className="relative z-10 shrink-0 bg-black pb-7 pt-14 text-white md:pb-10 short:pb-5 short:pt-11">
            <h2 className="px-5 font-display text-[clamp(3rem,15vw,8rem)] font-black uppercase leading-[0.85] md:px-12 short:text-4xl">
              {group.label}
            </h2>
            {category && (
              <div className="mt-3 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:px-12 short:mt-1">
                {available.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={c.id === category.id}
                    onClick={() => setCategoryId(c.id)}
                    className={`shrink-0 cursor-pointer border border-white px-4 py-2 text-xs uppercase tracking-wider short:py-1 ${c.id === category.id ? "bg-white text-black" : "hover:bg-white/20"}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <Tape
            inverted={!category}
            reverse={index % 2 === 1}
            className={`relative z-10 -mx-6 -mt-3 shrink-0 ${index % 2 ? "rotate-2 md:rotate-1" : "-rotate-2 md:-rotate-1"}`}
          />

          {category ? (
            <>
              <div className="relative min-h-0 flex-1">
                {/* Emblema gigante detrás de la prenda. */}
                <div aria-hidden className="absolute inset-0 flex items-center justify-center overflow-hidden text-black/10">
                  <Orbit className="h-auto w-[135%] max-w-[900px] shrink-0" />
                  <EmblemStar className="absolute h-auto w-[135%] max-w-[900px]" />
                </div>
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
                <p className="relative px-5 text-[11px] uppercase leading-relaxed tracking-wider text-black/60 md:px-12 short:hidden">
                  Próximamente: {upcoming.map((c) => c.label).join(", ")}
                </p>
              )}
            </>
          ) : (
            <div className="relative flex flex-1 flex-col justify-center overflow-hidden px-5 md:px-12">
              <div aria-hidden className="absolute inset-0 flex items-center justify-center text-white/15">
                <Orbit className="h-auto w-[150%] max-w-[900px] shrink-0" />
                <EmblemStar className="absolute h-auto w-[150%] max-w-[900px]" />
              </div>
              <p className="relative text-sm uppercase tracking-widest">Próximamente</p>
              <ul className="relative mt-3 short:grid short:grid-cols-2 short:gap-x-6">
                {upcoming.map((c) => (
                  <li
                    key={c.id}
                    className="border-t-2 border-white py-2 font-display text-5xl font-black uppercase md:text-7xl short:py-1 short:text-2xl"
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
