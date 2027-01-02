"use client";

import type { Frame } from "@/components/product/ProductObject";
import { ProductGrid } from "@/components/product/ProductGrid";
import { perfumes, type Perfume } from "@/data/catalog";
import { SectionShell } from "./SectionShell";

/**
 * Los PNG tienen márgenes distintos. Esto iguala la altura visible de todos los
 * frascos y los apoya sobre la sombra, usando `contentBox`.
 * El área de imagen es un contenedor de consulta: `cqw`/`cqh` son su ancho/alto.
 */
function frameFor({ contentBox: [x0, y0, x1, y1], scale }: Perfume): Frame {
  const maxHeight = `${(80 * 1024 * scale) / (y1 - y0)}cqh`;
  const maxWidth = `${(88 * 1024) / (x1 - x0)}cqw`;
  const side = `min(${maxHeight}, ${maxWidth})`;
  const center = (x0 + x1) / 2048;
  const bottomMargin = (1024 - y1) / 1024;
  return {
    width: side,
    left: `calc(50cqw - ${center} * ${side})`,
    bottom: `calc(7cqh - ${bottomMargin} * ${side})`,
  };
}

export function Perfumery() {
  return (
    <SectionShell title="Perfumes" variant="perfume">
      <ProductGrid products={perfumes} variant="perfume" frameFor={frameFor} />
    </SectionShell>
  );
}
