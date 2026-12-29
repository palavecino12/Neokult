"use client";

import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Star } from "@/components/brand/Star";
import { MODELS } from "@/data/store";

const number = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Portada de la sección Ropa: titular, los modelos en carrusel (scroll nativo,
 * el centrado toma protagonismo) y el paso al catálogo.
 */
export function ClothingIntro({ catalogId }: { catalogId: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(1);
  const behavior = useReducedMotion() ? ("auto" as const) : ("smooth" as const);

  const offset = (i: number) => {
    const el = track.current!;
    const item = el.children[i] as HTMLElement;
    return item.offsetLeft + item.offsetWidth / 2 - el.clientWidth / 2;
  };

  const goTo = (i: number) => track.current?.scrollTo({ left: offset(i), behavior });

  // Arranca en el del medio, con los otros dos asomando.
  useLayoutEffect(() => {
    track.current!.scrollLeft = offset(1);
  }, []);

  const onScroll = () => {
    const distances = MODELS.map((_, i) => Math.abs(offset(i) - track.current!.scrollLeft));
    setActive(distances.indexOf(Math.min(...distances)));
  };

  return (
    <section aria-labelledby="intro-title" className="intro">
      <div className="title-in px-4 pt-5 text-center short:pt-2">
        <h1 id="intro-title" className="text-balance font-display text-[clamp(3rem,min(15vw,11svh),7.5rem)] font-black uppercase leading-[0.85] short:text-4xl">
          Vestí tu propio culto
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-balance text-sm opacity-70 short:hidden">
          Oversize, baggy y calle. Elegí tu próxima pieza y armá un look que se note.
        </p>
      </div>

      <ul ref={track} onScroll={onScroll} aria-label="Modelos" className="models-track">
        {MODELS.map((src, i) => (
          <li key={src} className="models-slide" data-pos={i === active ? "center" : i < active ? "left" : "right"}>
            <button type="button" onClick={() => goTo(i)} aria-label={`Ver modelo ${i + 1}`} className="relative block size-full cursor-pointer">
              <span aria-hidden className="models-number">{number(i)}</span>
              <span className="models-figure">
                <Image
                  src={src}
                  alt={`Modelo ${i + 1} con prendas NEOKULT`}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 30vw, 76vw"
                  draggable={false}
                  className="object-contain object-bottom"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="flex flex-col items-center gap-1 pb-[max(1rem,env(safe-area-inset-bottom))] short:pb-2 short:flex-row short:justify-center short:gap-4">
        <div className="flex">
          {MODELS.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Modelo ${i + 1}`}
              aria-current={i === active}
              className="press flex size-11 cursor-pointer items-center justify-center"
            >
              <Star className={`transition-all duration-500 ${i === active ? "size-5" : "size-2.5 rotate-45 opacity-40"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => document.getElementById(catalogId)?.scrollIntoView({ behavior })}
          className="btn btn--solid press flex h-12 cursor-pointer items-center gap-2 px-5 font-display text-xl font-black uppercase"
        >
          Ver la colección
          <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
            <path d="M12 4v15M6 13l6 6 6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
