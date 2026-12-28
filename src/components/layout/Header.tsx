"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { EASE } from "@/components/motion";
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
        <button type="button" onClick={onClose} className="btn press flex h-10 cursor-pointer items-center gap-1.5 px-2.5 font-display text-lg font-bold uppercase">
          <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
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

      <nav aria-label="Categorías" className="flex gap-1.5">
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
              className={`btn press relative isolate flex h-10 items-center px-3 font-display text-lg font-black uppercase ${active ? "text-black" : ""}`}
            >
              {active && (
                <motion.span layoutId="section-fill" aria-hidden className="btn btn--solid absolute -inset-0.5 -z-10" transition={{ duration: 0.45, ease: EASE }} />
              )}
              {section.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
