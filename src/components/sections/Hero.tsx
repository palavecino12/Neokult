"use client";

import Image from "next/image";
import { EmblemStar, Orbit, Wordmark } from "@/components/brand/Logo";
import { Tape } from "@/components/brand/Tape";
import { useExperience } from "@/components/layout/context";
import { Section } from "@/components/layout/Section";
import { findProduct, heroLookId, models } from "@/data/catalog";

export function Hero() {
  const { goTo, openViewer } = useExperience();
  const look = findProduct(heroLookId);

  return (
    <Section id="inicio" label="Inicio" className="bg-black text-white">
      {() => (
        <div className="relative flex h-full flex-col">
          {/* El modelo es fondo: en blanco y negro y atenuado. */}
          <div className="hero-model absolute inset-x-0 bottom-0 top-12">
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
          <div className="hero-lockup relative flex min-h-0 flex-1 flex-col items-center justify-center pt-12">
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
            <div className="flex items-end justify-between px-5 pb-4">
              {look ? (
                <button
                  type="button"
                  onClick={() => openViewer({ items: [look], index: 0, scope: "hero", variant: "clothing" })}
                  className="cursor-pointer border border-white bg-black px-4 py-2 text-xs uppercase tracking-wider hover:bg-white hover:text-black"
                >
                  Ver la campera
                </button>
              ) : <span />}
              <button
                type="button"
                onClick={() => goTo("indumentaria")}
                className="flex cursor-pointer flex-col items-center gap-2 text-xs uppercase tracking-widest"
              >
                Deslizá
                <span aria-hidden className="swipe-hint block h-8 w-0.5 bg-white" />
              </button>
            </div>
            <div className="relative h-16 short:h-9">
              <Tape inverted className="absolute -inset-x-6 top-3 -rotate-3 short:top-0" />
              <Tape reverse className="absolute -inset-x-6 top-5 rotate-3 short:hidden" />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
