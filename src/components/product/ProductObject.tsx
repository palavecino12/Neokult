"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { Arch } from "@/components/brand/Arch";
import { Tilt } from "@/components/ui/Tilt";
import type { Section } from "@/components/layout/context";
import type { Perfume, Product } from "@/data/catalog";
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

const SIZES = "(min-width: 1024px) 27vw, (min-width: 768px) 36vw, 54vw";

/**
 * Tarjeta con el producto apoyado. Indumentaria: placa gris de lados curvos con
 * su rótulo bajo el arco del header. Perfumes: nicho iluminado con el color del
 * frasco y reflejo. Al abrirla, `data-card` se expande (ProductView).
 */
export function ProductObject({ product, source, variant, eager, frame, onOpen }: Props) {
  const clothing = variant === "clothing";
  const clipId = `card-clip-${variant}-${product.id}`;
  const perfume = clothing ? null : (product as Perfume);
  const style = perfume
    ? ({ "--tint": perfume.tint } as CSSProperties)
    : ({ "--card-clip": `url(#${clipId})` } as CSSProperties);
  const { sizes, price, brand, name } = product;

  return (
    <button type="button" onClick={onOpen} className="product block h-full w-full cursor-pointer [container-type:inline-size]">
      {clothing && (
        <svg aria-hidden className="absolute size-0">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d="M.5 .03C.75 .03 .9735 .025 .97 .03C.9525 .375 .9525 .625 .97 .97C.9735 .975 .75 .97 .5 .97C.25 .97 .0265 .975 .03 .97C.0475 .625 .0475 .375 .03 .03C.0265 .025 .25 .03 .5 .03Z" />
            </clipPath>
          </defs>
        </svg>
      )}
      <Tilt className="h-full" max={6}>
        <span data-card className={`card card--${variant} flex h-full flex-col`} style={style}>
          {perfume && <span aria-hidden className="niche-light" />}
          <span className={`relative block [container-type:size] ${clothing ? "aspect-[4/5]" : "mb-[7cqw] mt-[16cqw] aspect-[4/5]"}`}>
            {clothing && <span aria-hidden className="floor" />}
            <span className="lift absolute inset-0 block">
              {perfume && frame && (
                <span aria-hidden className="absolute block aspect-square" style={frame}>
                  <span
                    className="reflection"
                    style={{ "--base": `${(perfume.contentBox[3] / 1024) * 100}%` } as CSSProperties}
                  >
                    <Image src={product.image} alt="" fill loading={eager ? "eager" : "lazy"} sizes={SIZES} draggable={false} className="object-contain" />
                  </span>
                </span>
              )}
              <span
                data-source={source}
                className={`absolute block aspect-square ${
                  frame ? "" : "left-1/2 top-[54%] w-[min(108cqw,100cqh)] -translate-x-1/2 -translate-y-1/2"
                }`}
                style={frame}
              >
                <Image
                  src={product.image}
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

          {clothing ? (
            <span className="flex grow flex-col px-[9cqw] pb-[10cqw] text-left">
              <Arch className="h-2.5 text-white" />
              <span className="mt-1.5 block text-[clamp(0.75rem,8.2cqw,0.9375rem)] font-medium leading-tight text-black/70">{name}</span>
              {(price || sizes) && (
                <span className="mt-auto flex items-baseline justify-between gap-1 pt-1 font-display leading-none">
                  {price && <span className="whitespace-nowrap text-[clamp(1.3rem,14cqw,1.75rem)] font-black tabular-nums">{formatPrice(price)}</span>}
                  {sizes && (
                    <span className="whitespace-nowrap text-[clamp(0.75rem,8cqw,0.9375rem)] font-bold text-black/55">
                      <span className="sr-only">Talles </span>
                      {sizes[0]}–{sizes[sizes.length - 1]}
                    </span>
                  )}
                </span>
              )}
            </span>
          ) : (
            <span className="relative mt-1 flex min-h-16 grow flex-col justify-center px-3 pb-3 text-center">
              {brand && <span className="block text-xs text-white/55">{brand}</span>}
              <span className="perfume-name block text-[clamp(0.9375rem,10.5cqw,1.25rem)] leading-tight">{name}</span>
              {price && <span className="block text-sm text-white/70">{formatPrice(price)}</span>}
            </span>
          )}
        </span>
      </Tilt>
    </button>
  );
}
