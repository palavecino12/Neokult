"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { Tilt } from "@/components/ui/Tilt";
import type { Section } from "@/components/layout/context";
import type { Product } from "@/data/catalog";
import { formatPrice } from "@/data/format";

/** Posición del lienzo de la foto dentro del área de imagen (unidades de container query). */
export type Frame = { width: string; left: string; bottom: string };

type Props = {
  product: Product;
  source: string;
  variant: Section;
  eager?: boolean;
  frame?: Frame;
  onOpen: () => void;
};

/**
 * Tarjeta con el producto apoyado sobre su sombra. Indumentaria: placa gris. Perfumes:
 * nicho en arco sobre grafito. Al abrirla, `data-card` se expande (ProductView).
 */
export function ProductObject({ product, source, variant, eager, frame, onOpen }: Props) {
  const clipId = `card-clip-${variant}-${product.id}`;

  return (
    <button type="button" onClick={onOpen} className="product block h-full w-full cursor-pointer text-center [container-type:inline-size]">
      {variant === "clothing" && (
        <svg aria-hidden className="absolute size-0">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d="M.5 .04C.75 .04 .9735 .035 .97 .04C.9525 .375 .9525 .625 .97 .96C.9735 .965 .75 .96 .5 .96C.25 .96 .0265 .965 .03 .96C.0475 .625 .0475 .375 .03 .04C.0265 .035 .25 .04 .5 .04Z" />
            </clipPath>
          </defs>
        </svg>
      )}
      <Tilt className="h-full" max={6}>
        <span
          data-card
          className={`card card--${variant} flex h-full flex-col px-1.5 pb-3`}
          style={variant === "clothing" ? ({ "--card-clip": `url(#${clipId})` } as CSSProperties) : undefined}
        >
            <span className={`spotlight relative block [container-type:size] ${variant === "perfume" ? "mt-[14cqw] aspect-[4/5]" : "aspect-[4/5.25]"}`}>
            <span aria-hidden className="floor" />
            <span className="lift absolute inset-0 block">
              <span
                data-source={source}
                className={`absolute block aspect-square ${
                  frame ? "" : "left-1/2 top-1/2 w-[min(108cqw,100cqh)] -translate-x-1/2 -translate-y-1/2"
                }`}
                style={frame}
              >
                <Image
                  src={product.image}
                  alt=""
                  fill
                  loading={eager ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 27vw, (min-width: 768px) 36vw, 54vw"
                  draggable={false}
                  className="object-contain"
                />
              </span>
            </span>
          </span>
          {product.brand && <span className="mt-1 block text-xs opacity-60">{product.brand}</span>}
          <span className="mt-1 block font-display text-[clamp(0.95rem,10cqw,1.125rem)] font-bold uppercase leading-tight">{product.name}</span>
          {product.price && <span className="block text-sm opacity-70">{formatPrice(product.price)}</span>}
        </span>
      </Tilt>
    </button>
  );
}
