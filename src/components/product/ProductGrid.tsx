"use client";

import { useShell, type Section } from "@/components/layout/context";
import type { Product } from "@/data/catalog";
import { ProductObject, type Frame } from "./ProductObject";

type Props<T extends Product> = {
  products: T[];
  variant: Section;
  /** Encuadre propio de la foto dentro de la tarjeta. */
  frameFor?: (product: T) => Frame;
};

/** Grilla de tarjetas, igual para las dos secciones. */
export function ProductGrid<T extends Product>({ products, variant, frameFor }: Props<T>) {
  const { openViewer } = useShell();

  return (
    <ul className="grid grid-cols-2 gap-2.5 px-2.5 pb-6 pt-3 md:grid-cols-3 md:gap-5 md:px-10 lg:grid-cols-4">
      {products.map((product) => {
        const source = `${variant}:${product.id}`;
        return (
          <li key={product.id}>
            <div className="object-in h-full">
              <ProductObject
                product={product}
                variant={variant}
                source={source}
                frame={frameFor?.(product)}
                onOpen={() => openViewer({ product, source, variant })}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
