"use client";

import Link from "next/link";
import { EmblemStar, Orbit, SplitWordmark } from "@/components/brand/Logo";
import { useShell } from "@/components/layout/context";
import { SECTIONS } from "@/components/layout/sections";

/**
 * Presentación de la marca. En vertical el nombre recorre todo el alto; en
 * horizontal y desktop se acuesta (ver `.home` en globals.css).
 */
export function Home() {
  const { enterSection } = useShell();

  return (
    <main aria-label="Inicio" className="home bg-black text-white">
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
              {section.label}
            </Link>
          );
        })}
      </nav>
    </main>
  );
}
