"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { Wordmark } from "@/components/brand/Logo";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ViewerRequest } from "@/components/layout/context";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Transform que hace que `target` ocupe el lugar de `source`. */
function delta(source: DOMRect, target: DOMRect) {
  return {
    x: source.left + source.width / 2 - (target.left + target.width / 2),
    y: source.top + source.height / 2 - (target.top + target.height / 2),
    scale: source.width / target.width,
  };
}

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

export function ProductViewer({ request, onClosed }: { request: ViewerRequest; onClosed: () => void }) {
  const { items, scope, variant } = request;
  const [index, setIndex] = useState(request.index);
  const [closing, setClosing] = useState(false);
  // Imagen que ya estaba en pantalla: se muestra mientras carga la versión grande.
  const [placeholder] = useState(
    () =>
      document.querySelector<HTMLImageElement>(
        `[data-source="${request.scope}:${request.items[request.index].id}"] img`,
      )?.currentSrc,
  );
  const indexRef = useRef(request.index);
  const closingRef = useRef(false);
  const slider = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLDivElement | null)[]>([]);
  const closeButton = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  // Mientras la imagen "vuela", el carrusel no recorta (deja de ser scroll).
  const [flying, setFlying] = useState(!reduced);
  const dark = variant === "perfume";
  const product = items[index];

  const sourceOf = useCallback(
    (i: number) => document.querySelector<HTMLElement>(`[data-source="${scope}:${items[i].id}"]`),
    [items, scope],
  );

  // Entrada: la imagen "sale" de su lugar original hasta el primer plano.
  useLayoutEffect(() => {
    const frame = frames.current[request.index]!;
    const source = sourceOf(request.index);
    closeButton.current?.focus({ preventScroll: true });
    const from =
      source && !reduced
        ? delta(source.getBoundingClientRect(), frame.getBoundingClientRect())
        : { x: 0, y: 24, scale: 0.92 };
    const controls = animate(
      frame,
      { x: [from.x, 0], y: [from.y, 0], scale: [from.scale, 1] },
      { duration: reduced ? 0 : 0.5, ease: EASE },
    );
    controls.then(() => setFlying(false));
    return () => controls.stop();
    // Solo al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Al terminar el vuelo, el scroll horizontal retoma la misma posición.
  useLayoutEffect(() => {
    const track = slider.current;
    if (track && !flying && !closing) track.scrollLeft = indexRef.current * track.clientWidth;
  }, [flying, closing]);

  // El original se oculta mientras su "doble" está en primer plano.
  useEffect(() => {
    const source = sourceOf(index);
    if (!source) return;
    source.style.visibility = "hidden";
    return () => {
      source.style.visibility = "";
    };
  }, [index, sourceOf]);

  const close = useCallback(async () => {
    if (closingRef.current) return;
    closingRef.current = true;
    const i = indexRef.current;
    const source = sourceOf(i);
    const carousel = source?.closest<HTMLElement>("[data-carousel]");
    const slot = source?.closest("li");
    if (carousel && slot) {
      // Deja centrado en el carrusel el producto que se estaba viendo.
      carousel.scrollLeft = slot.offsetLeft - (carousel.clientWidth - slot.clientWidth) / 2;
      await nextFrame();
      await nextFrame();
    }
    setClosing(true);
    const frame = frames.current[i];
    if (source && frame && !reduced) {
      const to = delta(source.getBoundingClientRect(), frame.getBoundingClientRect());
      await animate(frame, { x: to.x, y: to.y, scale: to.scale }, { duration: 0.4, ease: EASE });
    }
    if (source) source.style.visibility = "";
    onClosed();
  }, [onClosed, reduced, sourceOf]);

  const goTo = useCallback(
    (i: number) => {
      const track = slider.current;
      if (track) track.scrollTo({ left: i * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") window.history.back();
      if (e.key === "ArrowRight") goTo(Math.min(indexRef.current + 1, items.length - 1));
      if (e.key === "ArrowLeft") goTo(Math.max(indexRef.current - 1, 0));
    };
    const onResize = () => {
      const track = slider.current;
      if (track) track.scrollLeft = indexRef.current * track.clientWidth;
    };
    window.addEventListener("popstate", close);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("popstate", close);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [close, goTo, items.length]);

  const fade = { initial: { opacity: 0 }, animate: { opacity: closing ? 0 : 1 }, transition: { duration: 0.3 } };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      className={`fixed inset-0 z-50 flex flex-col lg:flex-row short:flex-row ${dark ? "text-white" : "text-black"}`}
    >
      <motion.div
        aria-hidden
        {...fade}
        className={`absolute inset-0 overflow-hidden ${dark ? "viewer-dark" : "bg-white"}`}
      >
        <Wordmark className={`absolute left-0 top-[20%] h-auto w-full ${dark ? "text-white/10" : "text-black/[0.07]"}`} />
      </motion.div>

      <motion.button
        ref={closeButton}
        {...fade}
        type="button"
        onClick={() => window.history.back()}
        className="absolute right-4 top-[max(0.75rem,env(safe-area-inset-top))] z-10 cursor-pointer border-2 border-current px-4 py-2 text-xs uppercase tracking-wider"
      >
        Cerrar ✕
      </motion.button>

      <div className={`relative min-h-0 flex-1 ${flying || closing ? "z-[5]" : ""}`}>
        <div
          ref={slider}
          onScroll={(e) => {
            const t = e.currentTarget;
            const i = Math.max(0, Math.min(items.length - 1, Math.round(t.scrollLeft / t.clientWidth)));
            if (i !== indexRef.current && !closingRef.current) {
              indexRef.current = i;
              setIndex(i);
            }
          }}
          className={`flex h-full snap-x snap-mandatory overscroll-contain [scrollbar-width:none] ${flying || closing ? "overflow-visible" : "overflow-x-auto overflow-y-hidden"}`}
          style={flying || closing ? { transform: `translateX(${-index * 100}%)` } : undefined}
        >
          {items.map((item, i) => (
            <div key={item.id} className="viewer-slide flex h-full w-full shrink-0 snap-center snap-always items-center justify-center pt-14">
              <div ref={(el) => void (frames.current[i] = el)} className="viewer-frame relative aspect-square">
                {Math.abs(i - index) <= 1 && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    draggable={false}
                    className="object-contain drop-shadow-[0_28px_24px_rgba(0,0,0,0.35)]"
                    // Mientras carga la versión grande se ve la que ya estaba en pantalla.
                    style={
                      i === request.index && placeholder
                        ? { backgroundImage: `url("${placeholder}")`, backgroundSize: "contain" }
                        : undefined
                    }
                    onLoad={(e) => (e.currentTarget.style.backgroundImage = "none")}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        {...fade}
        className="relative px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 lg:flex lg:w-[36%] lg:flex-col lg:justify-center lg:pr-16 short:flex short:w-[40%] short:flex-col short:justify-center"
      >
        <motion.div key={product.id} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
          <p className="text-[10px] uppercase tracking-[0.35em] opacity-60">
            {product.brand ?? product.category}
          </p>
          <h2 className="font-display text-4xl font-black uppercase leading-none lg:text-7xl short:text-3xl">{product.name}</h2>
          {product.price && <p className="mt-2 text-xl">{product.price}</p>}
          {product.sizes && (
            <ul aria-label="Talles" className="mt-3 flex gap-2">
              {product.sizes.map((size) => (
                <li key={size} className="border border-current px-3 py-1 text-sm">{size}</li>
              ))}
            </ul>
          )}
          {product.description && <p className="mt-2 max-w-md text-sm opacity-80">{product.description}</p>}
        </motion.div>

        {items.length > 1 && (
          <div className="mt-4 flex items-center gap-4">
            <button type="button" aria-label="Anterior" disabled={index === 0} onClick={() => goTo(index - 1)} className="size-11 cursor-pointer border-2 border-current disabled:opacity-25">←</button>
            <span className="text-xs tabular-nums">{index + 1} / {items.length}</span>
            <button type="button" aria-label="Siguiente" disabled={index === items.length - 1} onClick={() => goTo(index + 1)} className="size-11 cursor-pointer border-2 border-current disabled:opacity-25">→</button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
