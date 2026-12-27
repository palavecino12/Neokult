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
      </h1>

      <div className="home-mark">
        <div className="relative w-full">
          <Orbit className="hero-orbit h-auto w-full" />
          <EmblemStar className="hero-star absolute inset-0 size-full" />
        </div>
        <p className="hero-orbit mt-3 text-center text-sm">Indumentaria streetwear</p>
      </div>

      <nav aria-label="Secciones" className="home-doors">
        {SECTIONS.map((section, i) => {
          const dark = section.variant === "perfume";
          return (
            <Link
              key={section.href}
              href={section.href}
              onClick={(e) => enterSection(section.href, e)}
              className={`door press relative isolate flex items-end px-4 pb-3 font-display text-[clamp(1.6rem,8vw,2.5rem)] font-black uppercase leading-none ${dark ? "text-white" : "text-black"}`}
              style={{ animationDelay: `${0.55 + i * 0.1}s` }}
            >
              <span aria-hidden className="notch absolute inset-0 -z-10 bg-white" />
              {dark && <span aria-hidden className="notch absolute inset-[2px] -z-10 bg-black" />}
              {section.label}
            </Link>
          );
        })}
      </nav>
    </main>
  );
}
