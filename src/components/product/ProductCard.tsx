"use client";

import Image from "next/image";
import type { Product } from "@/data/catalog";

/** Posición del lienzo de la foto dentro de la tarjeta (en % de la caja). */
export type Frame = { width: string; left: string; top: string };

type Props = {
  product: Product;
  source: string;
  dark?: boolean;
  eager?: boolean;
  frame?: Frame;
  onOpen: () => void;
};

export function ProductCard({ product, source, dark, eager, frame, onOpen }: Props) {
  return (
    <button type="button" onClick={onOpen} className="press block w-full cursor-pointer text-left">
      <span className={`relative isolate block overflow-hidden ${dark ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
        <span aria-hidden className={`notch absolute inset-0 -z-10 ${dark ? "plate-dark" : "bg-[#f1f1f1]"}`} />
        <span className={`absolute ${frame ? "inset-x-[8%] inset-y-[10%]" : "inset-x-[4%] top-1/2 aspect-square -translate-y-1/2"}`}>
          <span data-source={source} className="absolute block aspect-square" style={frame ?? { width: "100%" }}>
            <Image
              src={product.image}
              alt=""
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
              draggable={false}
              className="object-contain"
            />
          </span>
        </span>
      </span>
      <span className="block px-1 pt-2">
        {product.brand && <span className="block text-xs opacity-60">{product.brand}</span>}
        <span className="block font-display text-lg font-bold uppercase leading-tight">{product.name}</span>
        {product.price && <span className="block text-sm">{product.price}</span>}
      </span>
    </button>
  );
}
