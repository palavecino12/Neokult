"use client";

import Image from "next/image";
import { Tilt } from "@/components/ui/Tilt";
import type { Product } from "@/data/catalog";
import { formatPrice } from "@/data/format";

/** Posición del lienzo de la foto dentro del área de imagen (unidades de container query). */
export type Frame = { width: string; left: string; bottom: string };

type Props = {
  product: Product;
  source: string;
  eager?: boolean;
  frame?: Frame;
  onOpen: () => void;
};

/** Producto como objeto: luz detrás, sombra en el piso, sin tarjeta. */
export function ProductObject({ product, source, eager, frame, onOpen }: Props) {
  return (
    <button type="button" onClick={onOpen} className="product press block w-full cursor-pointer text-center">
      <Tilt className="aspect-[4/5]">
        <span className="spotlight relative block size-full [container-type:size]">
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
      </Tilt>
      {product.brand && <span className="block text-xs opacity-60">{product.brand}</span>}
      <span className="block font-display text-lg font-bold uppercase leading-tight">{product.name}</span>
      {product.price && <span className="block text-sm opacity-60">{formatPrice(product.price)}</span>}
    </button>
  );
}
