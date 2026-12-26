"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Emblem, Wordmark } from "@/components/brand/Logo";
import { StarField } from "@/components/brand/Star";
import { useExperience } from "@/components/layout/context";
import { Section } from "@/components/layout/Section";
import { findProduct, heroLookId, models } from "@/data/catalog";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { goTo, openViewer } = useExperience();
  const look = findProduct(heroLookId);

  return (
    <Section id="inicio" label="Inicio" className="bg-black text-white">
      {() => (
        <div className="hero-grid relative grid h-full pt-14">
          <StarField className="text-white/40" />

          <div className="hero-brand relative z-10 flex flex-col items-center px-6 lg:items-start lg:pl-12">
            {/* La entrada usa solo transform: el contenido es visible sin JavaScript. */}
            <motion.h1 initial={{ y: 14 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease }} className="w-full max-w-[420px] lg:max-w-none">
              <Wordmark className="h-auto w-full" />
            </motion.h1>
            <p className="mt-2 text-[10px] uppercase tracking-[0.45em] text-white/70 md:text-xs">
              Indumentaria streetwear
            </p>
          </div>

          <div className="hero-figure relative min-h-0">
            <Emblem className="absolute left-1/2 top-1/2 h-auto w-[112%] max-w-[620px] -translate-x-1/2 -translate-y-1/2 text-white/12" />
            <motion.div
              initial={{ scale: 1.04, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
              className="absolute inset-0"
            >
              <Image
                src={models.hero.src}
                alt={models.hero.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 45vh, 100vw"
                className="object-contain object-bottom"
              />
            </motion.div>
          </div>

          <div className="hero-foot relative z-10 flex items-end justify-between gap-4 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 lg:flex-col lg:items-end lg:justify-center lg:pr-16 lg:text-right">
            <div>
              <p className="font-display text-3xl font-semibold uppercase leading-[0.9] md:text-4xl lg:text-6xl">
                Vestí tu
                <br />
                propio culto
              </p>
              {look && (
                <button
                  type="button"
                  onClick={() => openViewer({ items: [look], index: 0, scope: "hero", variant: "clothing" })}
                  className="mt-2 cursor-pointer py-1 text-[11px] uppercase tracking-[0.2em] text-white/70 underline underline-offset-4 hover:text-white lg:mt-6"
                >
                  Ver la campera
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => goTo("indumentaria")}
              className="flex cursor-pointer flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] lg:mt-10"
            >
              Deslizá
              <span aria-hidden className="swipe-hint block h-9 w-px bg-white" />
            </button>
          </div>
        </div>
      )}
    </Section>
  );
}
