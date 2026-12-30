"use client";

import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { Star } from "@/components/brand/Star";
import type { Section } from "@/components/layout/context";

export type Slide = {
  id: string | number;
  src: string;
  alt: string;
  /** Nombre del elemento para los controles ("modelo 1", "Perfume 01"). */
  label: string;
};

type Props = {
  catalogId: string;
  title: ReactNode;
  titleClassName?: string;
  slides: Slide[];
  /** Nombre de la lista para lectores de pantalla. */
  listLabel: string;
  variant: Section;
};

/**
 * Portada de sección: titular de fondo, carrusel (scroll nativo, el centrado
 * toma protagonismo) y el paso al catálogo.
 */
export function SectionIntro({ catalogId, title, titleClassName = "", slides, listLabel, variant }: Props) {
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
    const distances = slides.map((_, i) => Math.abs(offset(i) - track.current!.scrollLeft));
    setActive(distances.indexOf(Math.min(...distances)));
  };

  return (
    <section aria-labelledby="intro-title" className="intro">
      <h1 id="intro-title" className={`intro-title title-in ${titleClassName}`}>
        {title}
      </h1>

      <ul ref={track} onScroll={onScroll} aria-label={listLabel} className="models-track">
        {slides.map((slide, i) => (
          <li
            key={slide.src}
            data-model={variant === "clothing" ? slide.id : undefined}
            data-pos={i === active ? "center" : i < active ? "left" : "right"}
            className="models-slide"
          >
            <button type="button" onClick={() => goTo(i)} aria-label={`Ver ${slide.label}`} className="relative block size-full cursor-pointer">
              <span className="models-figure">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 30vw, 84vw"
                  draggable={false}
                  className={`object-contain ${variant === "clothing" ? "object-bottom" : ""}`}
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="relative z-10 flex flex-col items-center gap-1 pb-[max(1rem,env(safe-area-inset-bottom))] short:flex-row short:justify-center short:gap-4 short:pb-2">
        <div className="flex">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={slide.label}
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
