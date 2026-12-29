"use client";

import { useShell } from "@/components/layout/context";
import { ProductObject, type Frame } from "@/components/product/ProductObject";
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
    <SectionShell title="Perfumes">
      {/* Nichos en arco, desfasados: ritmo de vitrina. */}
      <ul className="grid grid-cols-2 gap-x-2.5 gap-y-2.5 px-2.5 pb-16 pt-3 md:grid-cols-4 md:gap-5 md:px-10">
        {perfumes.map((perfume, i) => (
          <li key={perfume.id} className="even:translate-y-8">
            <div className="object-in">
              <ProductObject
                product={perfume}
                variant="perfume"
                source={`perfume:${perfume.id}`}
                frame={frameFor(perfume)}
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
