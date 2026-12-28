"use client";

import Image from "next/image";
import type { Ref } from "react";
import type { Photo, Product } from "@/data/catalog";

const VIEW_LABEL: Record<Photo["view"], string> = {
  front: "",
  back: ", reverso",
  worn: ", puesta",
  detail: ", detalle",
};

type Props = {
  product: Product;
  /** Versión chica ya cargada, visible mientras llega la grande. */
  placeholder?: string;
  /** La primera foto está "volando": se oculta hasta que aterriza. */
  flying: boolean;
  /** Inclinación leve de cada foto (grados). */
  tilt?: number;
  trackRef: Ref<HTMLDivElement>;
  firstRef: Ref<HTMLDivElement>;
};

/**
 * Galería horizontal con scroll nativo (sin JS durante el gesto). Con más de
 * una foto, la siguiente asoma a la derecha; con una sola, ocupa todo.
 */
export function Gallery({ product, placeholder, flying, tilt = 0, trackRef, firstRef }: Props) {
  const several = product.photos.length > 1;

  return (
    <div
      ref={trackRef}
      role="group"
      aria-label={`Fotos de ${product.name}`}
      tabIndex={several ? 0 : -1}
      className={`flex h-full gap-2 overscroll-x-contain p-2 [scrollbar-width:none] ${several ? "snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-px-2" : "overflow-hidden"}`}
    >
      {product.photos.map((photo, i) => {
        const worn = photo.view === "worn";
        const last = i === product.photos.length - 1;
        return (
          <div
            key={photo.src}
            className={`gallery-slide relative flex h-full shrink-0 snap-always items-center justify-center overflow-hidden ${several ? "w-[86%]" : "w-full"} ${last && i > 0 ? "snap-end" : "snap-start"}`}
          >
            <div
              ref={i === 0 ? firstRef : undefined}
              className={worn ? "absolute inset-0" : "gallery-box relative aspect-square"}
              style={i === 0 && flying ? { visibility: "hidden" } : undefined}
            >
              <div
                className="absolute inset-0"
                style={{ rotate: `${tilt}deg`, scale: worn ? "1.06" : undefined }}
              >
                <Image
                  src={photo.src}
                  alt={`${product.name}${VIEW_LABEL[photo.view]}`}
                  fill
                  loading={i < 2 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  draggable={false}
                  className={worn ? "object-cover" : "object-contain"}
                  style={
                    i === 0 && placeholder
                      ? { background: `url("${placeholder}") center / contain no-repeat` }
                      : undefined
                  }
                  onLoad={(e) => (e.currentTarget.style.background = "none")}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
