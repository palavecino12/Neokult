"use client";

import Link from "next/link";
import { EmblemStar, Orbit, SplitWordmark } from "@/components/brand/Logo";
import { useShell } from "@/components/layout/context";
import { SECTIONS } from "@/components/layout/sections";
import { ModelsCarousel } from "@/components/store/ModelsCarousel";
import { StoreInfo } from "@/components/store/StoreInfo";
import { OrbitRing } from "@/components/ui/Orbit";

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
          {SECTIONS.map((section, i) => (
            <Link
              key={section.href}
              href={section.href}
              onClick={(e) => enterSection(section.href, e)}
              className="door orbit-button press relative flex items-center justify-center font-display text-[clamp(1.5rem,7vw,2.25rem)] font-black uppercase leading-none"
              style={{ animationDelay: `${0.55 + i * 0.1}s` }}
            >
              <OrbitRing className={i ? "rotate-6" : "-rotate-6"} />
              {section.label}
            </Link>
          ))}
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
