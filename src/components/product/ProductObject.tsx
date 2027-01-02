"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { Arch } from "@/components/brand/Arch";
import { Tilt } from "@/components/ui/Tilt";
import type { Section } from "@/components/layout/context";
import type { Product } from "@/data/catalog";
import { formatPrice } from "@/data/format";

/** Posición del lienzo de la foto dentro del área de imagen (unidades de container query). */
export type Frame = { width: string; left: string; bottom: string };

type Props = {
  product: Product;
  /** Foto del color que muestra esta tarjeta. */
  image?: string;
  source: string;
  variant: Section;
  eager?: boolean;
  frame?: Frame;
  onOpen: () => void;
};

const SIZES = "(min-width: 1024px) 27vw, (min-width: 768px) 36vw, 54vw";

/**
 * Tarjeta con el producto apoyado: placa de lados curvos, sombra de apoyo y
 * rótulo bajo el arco del header. Es la misma en las dos secciones; los colores
 * salen del tema. Al abrirla, `data-card` se expande (ProductView).
 */
export function ProductObject({ product, image = product.image, source, variant, eager, frame, onOpen }: Props) {
  const isSneaker = product.id.startsWith("zapatilla-");
  const clipId = `card-clip-${variant}-${product.id}`;
  const { price, brand, name } = product;

  return (
    <button type="button" onClick={onOpen} className="product block h-full w-full cursor-pointer [container-type:inline-size]">
      <svg aria-hidden className="absolute size-0">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M.5 .03C.75 .03 .9735 .025 .97 .03C.9525 .375 .9525 .625 .97 .97C.9735 .975 .75 .97 .5 .97C.25 .97 .0265 .975 .03 .97C.0475 .625 .0475 .375 .03 .03C.0265 .025 .25 .03 .5 .03Z" />
          </clipPath>
        </defs>
      </svg>
      <Tilt className="h-full" max={6}>
        <span data-card className="card flex h-full flex-col" style={{ "--card-clip": `url(#${clipId})` } as CSSProperties}>
          <span className="relative block aspect-[4/5] [container-type:size]">
            <span aria-hidden className="floor" />
            <span className="lift absolute inset-0 block">
              <span
                data-source={source}
                className={`absolute block aspect-square ${
                  frame
                    ? ""
                    : `left-1/2 top-[54%] w-[min(108cqw,100cqh)] -translate-y-1/2 ${
                        isSneaker ? "rotate-[16deg] -translate-x-[calc(50%-12px)]" : "-translate-x-1/2"
                      }`
                }`}
                style={frame}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  loading={eager ? "eager" : "lazy"}
                  sizes={SIZES}
                  draggable={false}
                  className="object-contain"
                />
              </span>
            </span>
          </span>

          <span className="flex grow flex-col px-[9cqw] pb-[10cqw] text-left">
            <Arch className="h-2.5 text-(--edge)" />
            {price ? (
              <>
                <span className="mt-1.5 block text-[clamp(0.75rem,8.2cqw,0.9375rem)] font-medium leading-tight opacity-70">{name}</span>
                <span className="mt-auto pt-1 font-display leading-none">
                  <span className="whitespace-nowrap text-[clamp(1.3rem,14cqw,1.75rem)] font-black tabular-nums">{formatPrice(price)}</span>
                </span>
              </>
            ) : (
              // Sin precio cargado, el nombre toma el lugar protagonista.
              <>
                {brand && <span className="mt-1.5 block text-xs opacity-70">{brand}</span>}
                <span className="mt-1.5 block font-display text-[clamp(1.1rem,12cqw,1.6rem)] font-black uppercase leading-none">{name}</span>
              </>
            )}
          </span>
        </span>
      </Tilt>
    </button>
  );
}
