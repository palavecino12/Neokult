"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { Tape } from "@/components/brand/Tape";
import { Screen } from "@/components/layout/Screen";
import { catalog, categoryHref, findProduct } from "@/data/catalog";

// Cada prenda flota en una capa distinta (posición, tamaño, giro, ritmo).
const FLOATING = [
  { id: "campera-1", className: "left-[14%] top-[10%] w-[72%] z-10", rotate: -4, delay: "0s" },
  { id: "pantalon-baggy-1", className: "-left-[12%] top-[40%] w-[52%]", rotate: 9, delay: "-2s" },
  { id: "buzo-2", className: "-right-[10%] top-[44%] w-[55%]", rotate: -8, delay: "-4s" },
  { id: "zapatilla-1", className: "left-[24%] bottom-[-4%] w-[52%] z-20", rotate: -12, delay: "-1s" },
  { id: "remera-1", className: "-right-[8%] -top-[4%] w-[40%]", rotate: 14, delay: "-3s" },
];

export function ClothingMenu() {
  return (
    <Screen label="Indumentaria" className="bg-white text-black">
        <div className="relative flex h-full flex-col px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 md:px-12 lg:flex-row lg:items-center lg:gap-10 short:flex-row short:items-center short:gap-6 short:pt-1">
          {/* Muro de marca detrás de las prendas. */}
          <div aria-hidden className="absolute inset-0 flex flex-col justify-center gap-[3%] overflow-hidden text-black/[0.07]">
            {[0, 1, 2, 3, 4].map((row) => (
              <Wordmark key={row} className={`h-auto w-[150%] shrink-0 md:w-full ${row % 2 ? "-translate-x-[30%] md:translate-x-0" : ""}`} />
            ))}
          </div>
          <div className="relative z-30 lg:w-[40%] short:w-[40%]">
            <h2 className="-mx-5 bg-black px-5 py-2 text-center font-display text-[15.5vw] font-black uppercase leading-[0.85] text-white md:-mx-12 md:text-[13vw] lg:mx-0 lg:text-[5.6vw] short:mx-0 short:text-[5.4vw]">
              Indumentaria
            </h2>
            <ul className="mt-8 hidden lg:block short:mt-3 short:block">
              <GroupLinks />
            </ul>
          </div>

          <Tape inverted className="relative z-20 -mx-6 -rotate-2 lg:hidden short:hidden" />

          <div className="stage relative my-3 min-h-0 flex-1 lg:my-0 lg:h-full short:my-0 short:h-full">
            <div className="stage-box absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              {FLOATING.map((f, i) => {
                  const product = findProduct(f.id);
                  if (!product) return null;
                  return (
                    <motion.div
                      key={f.id}
                      className={`absolute aspect-square ${f.className}`}
                      initial={{ y: 40 + i * 14, rotate: 0 }}
                      animate={{ y: 0, rotate: f.rotate }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="float relative size-full" style={{ animationDelay: f.delay }}>
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 35vw, 70vw"
                          className="object-contain drop-shadow-[0_18px_16px_rgba(0,0,0,0.25)]"
                        />
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </div>

          <ul className="relative z-30 lg:hidden short:hidden">
            <GroupLinks />
          </ul>
        </div>
    </Screen>
  );
}

function GroupLinks() {
  return catalog.map((group) => (
    <li key={group.id} className="border-t-2 border-black">
      <Link
        href={categoryHref(group.id, group.categories[0].id)}
        className="flex w-full items-center justify-between bg-white px-1 py-2.5 hover:bg-black hover:text-white lg:py-4 short:py-1"
      >
        <span className="font-display text-2xl font-black uppercase lg:text-4xl short:text-lg">
          {group.label}
        </span>
        <span aria-hidden className="text-xl">→</span>
      </Link>
    </li>
  ));
}
