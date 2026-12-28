"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { EASE } from "@/components/motion";
import { OrbitRing } from "@/components/ui/Orbit";
import { SECTIONS } from "./sections";

type Props = {
  pathname: string;
  /** Hay un producto abierto: aparece "Volver". */
  onClose: (() => void) | null;
};

/** Barra fija: marca (o volver) y el cambio Ropa / Perfumes, siempre a mano. */
export function Header({ pathname, onClose }: Props) {
  return (
    <header className="header-in fixed inset-x-0 top-0 z-[60] flex h-[calc(4.25rem+env(safe-area-inset-top))] items-center justify-between bg-black px-3 pt-[env(safe-area-inset-top)] text-white md:px-12">
      {onClose ? (
        <button type="button" onClick={onClose} className="press flex h-11 cursor-pointer items-center gap-2 pr-3 font-display text-lg font-bold uppercase">
          <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.5]">
            <path d="M20 12H5M11 6l-6 6 6 6" />
          </svg>
          Volver
        </button>
      ) : (
        <Link href="/" aria-label="Ir al inicio" className="press flex h-11 items-center">
          <span className="relative h-8 aspect-[718/392]">
            <Image src="/images/logo/nk-mark.png" alt="" fill sizes="59px" loading="eager" className="object-contain" />
          </span>
        </Link>
      )}

      <nav aria-label="Categorías" className="flex gap-1">
        {SECTIONS.map((section) => {
          const active = section.href === pathname;
          return (
            <Link
              key={section.href}
              href={section.href}
              aria-current={active ? "page" : undefined}
              // Con un producto abierto, la entrada extra del historial se reemplaza.
              replace={onClose !== null}
              onClick={(event) => {
                if (!active || !onClose) return;
                event.preventDefault();
                onClose();
              }}
              className={`press relative flex h-11 items-center px-4 font-display text-lg font-bold uppercase transition-opacity ${active ? "" : "opacity-55 hover:opacity-100"}`}
            >
              {active && (
                <motion.span layoutId="section-orbit" aria-hidden className="absolute inset-x-0 inset-y-1" transition={{ duration: 0.45, ease: EASE }}>
                  <OrbitRing className="-rotate-6" />
                </motion.span>
              )}
              {section.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
