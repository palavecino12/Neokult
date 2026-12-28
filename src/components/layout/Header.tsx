"use client";

import Image from "next/image";
import Link from "next/link";
import { SECTIONS } from "./sections";

type Props = {
  pathname: string;
  /** Hay un producto abierto: el header pasa a ser "volver". */
  onClose: (() => void) | null;
};

export function Header({ pathname, onClose }: Props) {
  const otherSection = SECTIONS.find((section) => section.href !== pathname) ?? SECTIONS[0];

  return (
    <header className="fixed inset-x-0 top-0 z-[60] flex h-[calc(4.25rem+env(safe-area-inset-top))] items-center justify-between bg-black px-3 pt-[env(safe-area-inset-top)] text-white md:px-12">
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
        <Link href="/" aria-label="Ir al inicio" className="press flex h-12 items-center">
          <span className="relative h-8 aspect-[718/392]">
            <Image
              src="/images/logo/nk-mark.png"
              alt=""
              fill
              sizes="59px"
              priority
              className="object-contain"
            />
          </span>
        </Link>
      )}

      {!onClose && (
        <nav aria-label="Cambiar de sección">
          <Link
            href={otherSection.href}
            className="header-switch press flex h-10 items-center gap-2 px-1.5 font-display text-lg font-black uppercase text-black"
          >
            {otherSection.variant === "perfume" ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[2.2]">
                <path d="M9 5h6M10 5v3h4V5M8 8h8l1 2v9H7v-9l1-2Z" />
                <path d="M10 12h4" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[2.2]">
                <path d="m8 5 4 3 4-3 3 3v5l-3-1v8H8v-8l-3 1V8l3-3Z" />
                <path d="M8 12h8" />
              </svg>
            )}
            {otherSection.label}
          </Link>
        </nav>
      )}
    </header>
  );
}
