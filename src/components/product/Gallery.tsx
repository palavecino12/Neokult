"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent, type Ref, type RefObject } from "react";
import { DoorFrame } from "@/components/brand/DoorFrame";
import type { Photo, Product, View } from "@/data/catalog";
import { ColorStack } from "./ColorStack";

const VIEW_LABEL: Record<View, string> = {
  front: "Frente",
  back: "Detrás",
  worn: "Puesta",
  detail: "Detalle",
};

type Props = {
  product: Product;
  /** Fotos del color elegido. */
  photos: Photo[];
  colorId?: string;
  onColor: (id: string) => void;
  /** Versión chica ya cargada, visible mientras llega la grande. */
  placeholder?: string;
  /** La primera foto está "volando": se oculta hasta que aterriza. */
  flying: boolean;
  /** El detalle se está cerrando: las miniaturas se retiran primero. */
  closing: boolean;
  trackRef: RefObject<HTMLDivElement | null>;
  firstRef: Ref<HTMLSpanElement>;
};

/**
 * Foto principal con swipe nativo, miniaturas y acercamiento al tocar. El giro
 * entre fotos es CSS ligado al scroll (`.gallery-turn`), sin JS.
 */
export function Gallery({ product, photos, colorId, onColor, placeholder, flying, closing, trackRef, firstRef }: Props) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const press = useRef({ x: 0, y: 0, dragged: false });
  // La versión chica corresponde al color con el que se abrió.
  const [opened] = useState(colorId);
  const [landed, setLanded] = useState(false);
  const several = photos.length > 1;

  const goTo = (i: number) => {
    setZoom(false);
    trackRef.current?.scrollTo({ left: i * trackRef.current.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = trackRef.current!;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    if (next !== index) {
      setIndex(next);
      setZoom(false);
    }
  };

  /** El punto bajo el dedo o el cursor es el centro del acercamiento. */
  const aim = (event: PointerEvent<HTMLElement> | React.MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--zx", `${((event.clientX - box.left) / box.width) * 100}%`);
    event.currentTarget.style.setProperty("--zy", `${((event.clientY - box.top) / box.height) * 100}%`);
  };

  return (
    <div className="flex h-full flex-col">
      <div
        ref={trackRef}
        onScroll={onScroll}
        role="group"
        aria-label={`Fotos de ${product.name}`}
        className={`flex min-h-0 flex-1 overscroll-x-contain [scrollbar-width:none] ${zoom ? "overflow-hidden" : "snap-x snap-mandatory overflow-x-auto overflow-y-hidden"}`}
      >
        {photos.map((photo, i) => {
          const zoomed = zoom && i === index && !closing;
          const stacked = i === 0 && product.colors && colorId;
          const toggle = {
            onPointerDown: (e: PointerEvent<HTMLElement>) => (press.current = { x: e.clientX, y: e.clientY, dragged: false }),
            onPointerMove: (e: PointerEvent<HTMLElement>) => {
              if (!zoomed) return;
              if (Math.hypot(e.clientX - press.current.x, e.clientY - press.current.y) > 8) press.current.dragged = true;
              aim(e);
            },
            onClick: (e: React.MouseEvent<HTMLElement>) => {
              if (zoomed && press.current.dragged && e.detail) return;
              if (e.detail) aim(e);
              setZoom(!zoomed);
            },
          };
          const label = zoomed ? "Alejar foto" : `Acercar foto: ${VIEW_LABEL[photo.view]}`;
          const cursor = zoomed ? "cursor-zoom-out touch-none" : "cursor-zoom-in";
          const square = "absolute left-1/2 top-1/2 block aspect-square w-[min(100cqw,100cqh)] -translate-x-1/2 -translate-y-1/2";
          const picture = (src: string, own: boolean) => (
            <>
              {photo.view !== "worn" && own && !zoomed && !flying && <span aria-hidden className="floor floor--detail" />}
              <span className="zoomable absolute inset-0 block" data-zoom={zoomed && own}>
                <Image
                  src={src}
                  alt={own ? `${product.name}, ${VIEW_LABEL[photo.view].toLowerCase()}` : ""}
                  fill
                  loading={i < 2 ? "eager" : "lazy"}
                  sizes={zoomed ? "200vw" : "(min-width: 1024px) 55vw, 100vw"}
                  draggable={false}
                  // La primera foto releva a la que venía volando: sin cuadro en blanco.
                  decoding={i === 0 ? "sync" : "async"}
                  className={`object-contain ${photo.view === "worn" ? "object-bottom" : ""}`}
                  style={
                    i === 0 && own && placeholder && !landed && colorId === opened
                      ? { background: `url("${placeholder}") center / contain no-repeat` }
                      : undefined
                  }
                  onLoad={(e) => {
                    e.currentTarget.style.background = "none";
                    if (i === 0 && own) setLanded(true);
                  }}
                />
              </span>
            </>
          );
          return (
            <div key={photo.view} className="relative h-full w-full shrink-0 snap-center snap-always overflow-clip">
              {stacked ? (
                <div {...toggle} className={`gallery-turn [container-type:size] absolute inset-0 ${cursor}`}>
                  <button type="button" aria-pressed={zoomed} aria-label={label} className={`absolute inset-0 ${cursor}`} />
                  <span className="pointer-events-none absolute inset-0 block">
                    <ColorStack
                      colors={product.colors!}
                      selected={colorId}
                      onSelect={onColor}
                      contentBox={product.contentBox}
                      quiet={flying || zoomed || closing}
                      selectedRef={firstRef}
                      selectedHidden={flying}
                    >
                      {(color, own) => picture(color.photos[0].src, own)}
                    </ColorStack>
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  aria-pressed={zoomed}
                  aria-label={label}
                  {...toggle}
                  className={`gallery-turn [container-type:size] absolute inset-0 ${cursor}`}
                >
                  <span
                    ref={i === 0 ? firstRef : undefined}
                    className={photo.view === "worn" ? "absolute inset-0 block" : square}
                    style={i === 0 && flying ? { visibility: "hidden" } : undefined}
                  >
                    {picture(photo.src, true)}
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {several && (
        <ul aria-label="Vistas" className={`thumbs flex justify-center gap-4 pt-2 short:pt-1 ${closing ? "invisible opacity-0" : ""}`}>
          {photos.map((photo, i) => (
            <li key={photo.view}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === index}
                className={`press flex w-18 cursor-pointer flex-col items-center gap-0.5 transition-opacity ${i === index ? "" : "opacity-70 hover:opacity-100"}`}
              >
                <span className="spotlight spotlight--strong relative block h-14 w-16 short:h-11 short:w-14">
                  {i === index && <DoorFrame outlined />}
                  <Image src={photo.src} alt="" fill sizes="64px" className="object-contain p-2" />
                </span>
                <span className="font-display text-sm font-bold uppercase">{VIEW_LABEL[photo.view]}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
