"use client";

import Image from "next/image";
import type { Product } from "@/data/catalog";
import { CardFace } from "./CardFace";
import { CardFooter } from "./CardFooter";

/** Posición del lienzo de la foto dentro del área de imagen (unidades de container query). */
export type Frame = { width: string; left: string; bottom: string };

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
      <span
        data-card={source}
        className={`relative isolate flex aspect-square flex-col overflow-hidden rounded-2xl ${
          dark ? "text-white" : "text-black"
        }`}
      >
        <CardFace dark={dark} className="absolute inset-0 -z-10" />
        <span className="relative min-h-0 flex-1 [container-type:size]">
          <span
            data-source={source}
            className={`absolute block aspect-square ${
              frame ? "" : "left-1/2 top-1/2 w-[min(100cqw,112cqh)] -translate-x-1/2 -translate-y-1/2"
            }`}
            style={frame}
          >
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
        <CardFooter product={product} dark={dark} className="relative z-10" />
      </span>
    </button>
  );
}
