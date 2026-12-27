"use client";

import { useShell } from "@/components/layout/context";
import { ProductCard, type Frame } from "@/components/product/ProductCard";
import { perfumes, type Perfume } from "@/data/catalog";
import { SectionShell } from "./SectionShell";

/**
 * Los PNG tienen márgenes distintos. Esto iguala la altura visible de todos los
 * frascos y los apoya en la misma línea, usando `contentBox`.
 */
function frameFor({ contentBox: [x0, y0, x1, y1], scale }: Perfume): Frame {
  const box = 0.7; // ancho / alto de la zona útil de la tarjeta
  // Lado del lienzo, relativo al ancho de la zona útil.
  const side = Math.min((0.86 * scale * 1024) / (box * (y1 - y0)), (1.04 * 1024) / (x1 - x0));
  return {
    width: `${side * 100}%`,
    left: `${(0.5 - (side * (x0 + x1)) / 2048) * 100}%`,
    top: `${(0.96 - side * box * (y1 / 1024)) * 100}%`,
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
