"use client";

import Image from "next/image";
import Link from "next/link";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { useShell } from "./context";
import { SECTIONS } from "./sections";

type Props = {
  pathname: string;
  /** Hay un producto abierto: aparece "Volver". */
  onClose: (() => void) | null;
};

/** Barra fija: marca (o volver) y el botón para pasar a la otra sección. */
export function Header({ pathname, onClose }: Props) {
  const { enterSection } = useShell();
  const target = SECTIONS.find((section) => section.href !== pathname)!;

  return (
    <header className="header-in fixed inset-x-0 top-0 z-[60] h-[calc(var(--header-h)+env(safe-area-inset-top))] text-white">
      {/* Borde inferior en arco: negro arriba, contorno blanco como la estrella. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 bottom-4 bg-black" />
      <svg
        aria-hidden
        viewBox="0 0 1000 44"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-[-1.25rem] h-11 w-full"
      >
        <defs>
          {/* Sombra bajo el arco: gradiente, sin blur ni drop-shadow. */}
          <linearGradient id="header-shadow" gradientUnits="userSpaceOnUse" x1="0" y1="23" x2="0" y2="44">
            <stop offset="0" stopColor="#000" stopOpacity="0.3" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 23Q500-1 1000 23V44H0Z" fill="url(#header-shadow)" />
        <path d="M0 0H1000V23Q500-1 0 23Z" fill="#000" />
        {/* Contorno con grosor variable: 12px a la izquierda, 3px a la derecha. */}
        <path d="M0 11Q500-8.5 1000 20L1000 23Q500-1 0 23Z" fill="#fff" />
      </svg>

      {/* La fila conserva la altura original: el header crece por debajo. */}
      <div className="relative flex h-[calc(4.5rem+env(safe-area-inset-top))] items-center justify-between px-3 pb-1 pt-[env(safe-area-inset-top)] md:px-12">
        {onClose ? (
          <button type="button" onClick={onClose} className="door door--frame press relative flex h-10 -rotate-[2deg] cursor-pointer items-center gap-1.5 px-2.5 font-display text-lg font-bold uppercase text-black">
            <DoorFrame outlined={false} />
            <span className="relative z-10 flex items-center gap-1.5">
              <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
                <path d="M20 12H5M11 6l-6 6 6 6" />
              </svg>
              Volver
            </span>
          </button>
        ) : (
          <Link href="/" aria-label="Ir al inicio" className="press flex h-11 items-center">
            <span className="relative h-8 aspect-[718/392]">
              <Image src="/images/logo/nk-mark.png" alt="" fill sizes="59px" loading="eager" className="object-contain" />
            </span>
          </Link>
        )}

        {/* Un solo botón: siempre muestra a dónde se puede ir. */}
        <nav aria-label="Cambiar de sección">
          <Link
            href={target.href}
            // Con un producto abierto, la entrada extra del historial se reemplaza.
            replace={onClose !== null}
            onClick={(event) => enterSection(target.href, event, onClose !== null)}
            className={`door door--frame press relative flex h-10 min-w-30 rotate-[2deg] items-center justify-center px-3 font-display text-lg font-black uppercase ${
              target.variant === "clothing" ? "text-black" : "text-white"
            }`}
          >
            <DoorFrame outlined={target.variant === "perfume"} />
            <span className="relative z-10">{target.label}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
