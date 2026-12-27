"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Emblem } from "@/components/brand/Logo";
import { Star } from "@/components/brand/Star";
import { EASE } from "@/components/motion";
import { SECTIONS } from "./sections";

type Props = {
  pathname: string;
  /** Hay un producto abierto: el header pasa a ser "volver". */
  onClose: (() => void) | null;
};

export function Header({ pathname, onClose }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-[60] flex h-[calc(3.5rem+env(safe-area-inset-top))] items-center justify-between bg-black px-3 pt-[env(safe-area-inset-top)] text-white md:px-12">
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="press relative isolate flex h-10 cursor-pointer items-center px-5 font-display text-lg font-black uppercase text-black"
        >
          <span aria-hidden className="notch absolute inset-0 -z-10 bg-white [--cut:9px]" />
          Volver
        </button>
      ) : (
        <Link href="/" aria-label="Ir al inicio" className="press flex h-11 items-center">
          <Emblem className="h-8 w-auto" />
        </Link>
      )}

      <nav aria-label="Secciones" className="flex">
        {SECTIONS.map((section) => {
          const active = pathname === section.href;
          return (
            <Link
              key={section.href}
              href={section.href}
              aria-current={active ? "page" : undefined}
              // Con un producto abierto, las secciones quedan fuera de juego.
              inert={onClose !== null}
              className={`relative flex h-11 items-center px-2.5 font-display text-lg font-black uppercase transition-opacity ${active ? "" : "opacity-45"} ${onClose && !active ? "invisible" : ""}`}
            >
              {section.label}
              {active && (
                <motion.span
                  layoutId="nav-star"
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-x-0 -bottom-0.5 flex justify-center"
                >
                  <Star className="size-2.5" />
                </motion.span>
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
