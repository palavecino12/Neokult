"use client";

import Link from "next/link";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { EmblemStar, Orbit, SplitWordmark } from "@/components/brand/Logo";
import { useShell } from "@/components/layout/context";
import { SECTIONS } from "@/components/layout/sections";
import { StoreInfo } from "@/components/store/StoreInfo";

/** Portada de marca y, debajo, el local. */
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
            const clothing = section.variant === "clothing";
            return (
              <Link
                key={section.href}
                href={section.href}
                onClick={(e) => enterSection(section.href, e)}
                className={`door press door--frame flex items-center justify-center text-center font-display text-[clamp(1.6rem,8vw,2.5rem)] font-black uppercase leading-none ${
                  clothing ? "text-black" : "text-white"
                }`}
                style={{ animationDelay: `${0.55 + i * 0.1}s` }}
              >
                <DoorFrame outlined={dark} />
                <span className="relative z-10">{section.label}</span>
              </Link>
            );
          })}
        </nav>

        <a href="#local" className="home-cue font-display text-sm font-bold uppercase tracking-wide" aria-label="Dónde encontrarnos">
          <span>¿Dónde encontrarnos?</span>
          <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.25]">
            <path d="m5 9 7 7 7-7" />
          </svg>
        </a>
      </div>

      <StoreInfo />
    </main>
  );
}
