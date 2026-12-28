"use client";

import Link from "next/link";
import { EmblemStar, Orbit, SplitWordmark } from "@/components/brand/Logo";
import { useShell } from "@/components/layout/context";
import { SECTIONS } from "@/components/layout/sections";
import { ModelsCarousel } from "@/components/store/ModelsCarousel";
import { StoreInfo } from "@/components/store/StoreInfo";

/** Portada de marca y, debajo, los modelos y el local. */
export function Home() {
  const { enterSection } = useShell();

  return (
    <main aria-label="Inicio" className="overflow-x-clip bg-black text-white">
      <div className="home relative">
        <h1 className="home-name">
          <SplitWordmark className="home-word" />
          <span className="hero-orbit home-subtitle mt-2 block text-center font-display text-base font-bold uppercase tracking-wide">
            Indumentaria streetwear
          </span>
        </h1>

        <div className="home-mark">
          <div className="relative w-full">
            <Orbit className="hero-orbit h-auto w-full" />
            <EmblemStar className="hero-star absolute inset-0 size-full" />
          </div>
        </div>

        <nav aria-label="Secciones" className="home-doors">
          {[...SECTIONS].reverse().map((section, i) => {
            const dark = section.variant === "perfume";
            return (
              <Link
                key={section.href}
                href={section.href}
                onClick={(e) => enterSection(section.href, e)}
                className={`door press flex items-center justify-center text-center font-display text-[clamp(1.6rem,8vw,2.5rem)] font-black uppercase leading-none ${dark ? "door--dark text-white" : "text-black"}`}
                style={{ animationDelay: `${0.55 + i * 0.1}s` }}
              >
                {dark ? section.label : "Indumentaria"}
              </Link>
            );
          })}
        </nav>

        <a href="#modelos" className="home-cue" aria-label="Ver modelos y local">
          <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.25]">
            <path d="m5 9 7 7 7-7" />
          </svg>
        </a>
      </div>

      <ModelsCarousel />
      <StoreInfo />
    </main>
  );
}
