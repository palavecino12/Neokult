import type { CSSProperties } from "react";
import { Star } from "@/components/brand/Star";
import type { Section } from "@/components/layout/context";
import type { Perfume, Product } from "@/data/catalog";

type Props = { product: Product; variant: Section; closing: boolean };

/** Ambientación detrás de las fotos del detalle. Decorativa y sin imágenes. */
export function Stage({ product, variant, closing }: Props) {
  const fade = closing ? "opacity-0" : "";

  if (variant === "perfume") {
    return (
      <div aria-hidden className={`stage stage--perfume ${fade}`} style={{ "--tint": (product as Perfume).tint } as CSSProperties}>
        <div className="stage-light" />
        <div className="stage-arch" />
        <div className="stage-arch" />
      </div>
    );
  }

  const word = product.category.split(" ")[0];
  return (
    <div aria-hidden className={`stage ${fade}`}>
      <Star className="stage-star" />
      <div className="stage-word" style={{ "--letters": word.length } as CSSProperties}>{word}</div>
      {/* Loma con el trazo del header; se funde con el fondo antes de los datos. */}
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="stage-hill">
        <defs>
          <linearGradient id="stage-hill-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.25" stopColor="#cacaca" />
            <stop offset="1" stopColor="#cacaca" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 190C220 20 640 0 1000 110V400H0Z" fill="url(#stage-hill-fill)" />
        <path d="M0 190C220 20 640 0 1000 110V113C640 9 220 38 0 214Z" fill="#fff" />
      </svg>
    </div>
  );
}
