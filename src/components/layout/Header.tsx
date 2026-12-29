"use client";

import Image from "next/image";
import Link from "next/link";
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

      {/* Un solo botón: siempre muestra a dónde se puede ir. */}
      <nav aria-label="Cambiar de sección">
        <Link
          href={target.href}
          // Con un producto abierto, la entrada extra del historial se reemplaza.
          replace={onClose !== null}
          onClick={(event) => enterSection(target.href, event, onClose !== null)}
          className={`btn press flex h-10 min-w-30 items-center justify-center px-3 font-display text-lg font-black uppercase ${
            target.variant === "clothing" ? "btn--solid" : ""
          }`}
        >
          {target.label}
        </Link>
      </nav>
    </header>
  );
}
