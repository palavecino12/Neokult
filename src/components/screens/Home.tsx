"use client";

import Image from "next/image";
import Link from "next/link";
import { EmblemStar, Orbit, Wordmark } from "@/components/brand/Logo";
import { Tape } from "@/components/brand/Tape";
import { useShell } from "@/components/layout/context";
import { Screen } from "@/components/layout/Screen";
import { findProduct, heroLookId, models } from "@/data/catalog";

const SECTIONS = [
  { href: "/indumentaria", label: "Indumentaria" },
  { href: "/perfumeria", label: "Perfumería" },
];

export function Home() {
  const { openViewer } = useShell();
  const look = findProduct(heroLookId);

  return (
    <Screen label="Inicio" className="bg-black text-white">
        <div className="relative flex h-full flex-col">
          {/* El modelo es fondo: en blanco y negro y atenuado. */}
          <div className="hero-model absolute inset-0">
            <Image
              src={models.hero.src}
              alt={models.hero.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vh, 100vw"
              className="object-contain object-bottom brightness-[0.6] contrast-125 grayscale"
            />
          </div>

          {/* La marca manda: estrella arriba, nombre a todo el ancho. */}
          <div className="hero-lockup relative flex min-h-0 flex-1 flex-col items-center justify-center">
            <div className="lockup flex flex-col items-center">
              <div className="hero-emblem relative w-[58%]">
                <Orbit className="h-auto w-full" />
                <EmblemStar className="hero-star absolute inset-0 size-full" />
              </div>
              <h1 className="hero-name mt-[4%] w-full">
                <Wordmark className="h-auto w-full" />
              </h1>
              <p className="mt-[4%] flex w-full justify-between text-[clamp(10px,3cqw,22px)] uppercase" aria-label="Indumentaria streetwear">
                {"INDUMENTARIA STREETWEAR".split("").map((letter, i) => (
                  <span key={i} aria-hidden>{letter === " " ? "\u00a0" : letter}</span>
                ))}
              </p>
            </div>
          </div>

          <div className="relative shrink-0">
            {look && (
              <button
                type="button"
                onClick={() => openViewer({ items: [look], index: 0, scope: "hero", variant: "clothing" })}
                className="mx-auto mb-3 block cursor-pointer text-xs uppercase tracking-wider underline underline-offset-4 short:hidden"
              >
                Ver la campera
              </button>
            )}
            <div className="relative h-14 short:hidden">
              <Tape inverted className="absolute -inset-x-6 top-2 -rotate-3 md:-rotate-1" />
              <Tape reverse className="absolute -inset-x-6 top-3 rotate-3 md:rotate-1" />
            </div>
            {/* Las dos puertas de entrada. */}
            <nav aria-label="Secciones" className="relative grid grid-cols-2 border-t-2 border-white pb-[env(safe-area-inset-bottom)]">
              {SECTIONS.map((section, i) => (
                <Link
                  key={section.href}
                  href={section.href}
                  className={`flex items-center justify-center py-6 font-display text-2xl font-black uppercase md:text-4xl short:py-2 ${i === 0 ? "bg-white text-black hover:bg-black hover:text-white" : "bg-black text-white hover:bg-white hover:text-black"}`}
                >
                  {section.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
    </Screen>
  );
}
