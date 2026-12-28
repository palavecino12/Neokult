"use client";

import { useShell } from "@/components/layout/context";
import { ProductCard, type Frame } from "@/components/product/ProductCard";
import { perfumes, type Perfume } from "@/data/catalog";
import { SectionShell } from "./SectionShell";

/**
 * Los PNG tienen márgenes distintos. Esto iguala la altura visible de todos los
 * frascos y los apoya en la misma línea, usando `contentBox`.
 * El área de imagen es un contenedor de consulta: `cqw`/`cqh` son su ancho/alto.
 */
function frameFor({ contentBox: [x0, y0, x1, y1], scale }: Perfume): Frame {
  const maxHeight = `${(88 * 1024 * scale) / (y1 - y0)}cqh`;
  const maxWidth = `${(90 * 1024) / (x1 - x0)}cqw`;
  const side = `min(${maxHeight}, ${maxWidth})`;
  const center = (x0 + x1) / 2048;
  const bottomMargin = (1024 - y1) / 1024;
  return {
    width: side,
    left: `calc(50cqw - ${center} * ${side})`,
    bottom: `calc(4cqh - ${bottomMargin} * ${side})`,
  };
}

export function Perfumery() {
  const { openViewer } = useShell();

  return (
    <SectionShell title="Perfumería" dark>
      {/* Dos columnas desfasadas: ritmo de vitrina, distinto al de la ropa. */}
      <ul className="grid grid-cols-2 gap-x-2 gap-y-6 px-3 pb-12 pt-3 md:grid-cols-4 md:px-12">
        {perfumes.map((perfume, i) => (
          <li key={perfume.id} className="even:translate-y-10">
            <div className="reveal" style={{ animationDelay: `${Math.min(i, 3) * 60}ms` }}>
              <ProductCard
                product={perfume}
                source={`perfume:${perfume.id}`}
                frame={frameFor(perfume)}
                dark
                eager={i < 4}
                onOpen={() => openViewer({ product: perfume, source: `perfume:${perfume.id}`, variant: "perfume" })}
              />
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
