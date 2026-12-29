"use client";

import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { Star } from "@/components/brand/Star";
import { MODELS } from "@/data/store";

/**
 * Portada de la sección Indumentaria: titular de fondo, los modelos en carrusel
 * (scroll nativo, el centrado toma protagonismo) y el paso al catálogo.
 */
export function ClothingIntro({ catalogId }: { catalogId: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const behavior = useReducedMotion() ? ("auto" as const) : ("smooth" as const);

  const offset = (i: number) => {
    const el = track.current!;
    const item = el.children[i] as HTMLElement;
    return item.offsetLeft + item.offsetWidth / 2 - el.clientWidth / 2;
  };

  const goTo = (i: number) => track.current?.scrollTo({ left: offset(i), behavior });

  // Arranca en el primero, con los demás a la derecha.
  useLayoutEffect(() => {
    track.current!.scrollLeft = offset(0);
  }, []);

  const onScroll = () => {
    const distances = MODELS.map((_, i) => Math.abs(offset(i) - track.current!.scrollLeft));
    setActive(distances.indexOf(Math.min(...distances)));
  };

  return (
    <section aria-labelledby="intro-title" className="intro">
      <h1 id="intro-title" className="intro-title title-in">
        <span className="block">Vestí tu</span>
        <span className="block">propio culto</span>
      </h1>

      <ul ref={track} onScroll={onScroll} aria-label="Modelos" className="models-track">
        {MODELS.map((model, i) => (
          <li
            key={model.src}
            data-model={model.id}
            data-pos={i === active ? "center" : i < active ? "left" : "right"}
            className="models-slide"
          >
            <button type="button" onClick={() => goTo(i)} aria-label={`Ver modelo ${model.id}`} className="relative block size-full cursor-pointer">
              <span className="models-figure">
                <Image
                  src={model.src}
                  alt={`Modelo ${model.id} con prendas NEOKULT`}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 30vw, 84vw"
                  draggable={false}
                  className="object-contain object-bottom"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="relative z-10 flex flex-col items-center gap-1 pb-[max(1rem,env(safe-area-inset-bottom))] short:flex-row short:justify-center short:gap-4 short:pb-2">
        <div className="flex">
          {MODELS.map((model, i) => (
            <button
              key={model.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Modelo ${model.id}`}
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
          className="frame-btn press px-6 text-lg text-(--paper)"
        >
          <DoorFrame />
          <span className="flex items-center gap-1.5">
            Ver la colección
            <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
              <path d="m5 9 7 7 7-7" />
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
