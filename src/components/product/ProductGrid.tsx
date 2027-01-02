"use client";

import { useShell, type Section } from "@/components/layout/context";
import { photoSource, type ColorVariant, type Product } from "@/data/catalog";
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
  // Cada color tiene su propia tarjeta.
  const cards = products.flatMap((product) =>
    (product.colors ?? [undefined]).map((color: ColorVariant | undefined) => ({ product, color })),
  );

  return (
    <ul className="grid grid-cols-2 gap-2.5 px-2.5 pb-6 pt-3 md:grid-cols-3 md:gap-5 md:px-10 lg:grid-cols-4">
      {cards.map(({ product, color }, i) => {
        const source = photoSource(variant, product.id, color?.id);
        return (
          <li key={source}>
            <div className="object-in h-full">
              <ProductObject
                product={product}
                image={color?.photos[0].src}
                variant={variant}
                source={source}
                // Perfumes no tiene portada: su primera fila es lo primero que se ve.
                eager={variant === "perfume" && i < 4}
                frame={frameFor?.(product)}
                onOpen={() => openViewer({ product, colorId: color?.id, source, variant })}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
