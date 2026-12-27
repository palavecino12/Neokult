"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Orbit } from "@/components/brand/Logo";
import type { ViewerRequest } from "@/components/layout/context";
import { EASE } from "@/components/motion";
import { Gallery } from "./Gallery";

type Box = { left: number; top: number; width: number; height: number };

/** Transform que hace que la caja `to` se vea en el lugar de `from`. */
const delta = (from: DOMRect, to: DOMRect) => ({
  x: from.left + from.width / 2 - (to.left + to.width / 2),
  y: from.top + from.height / 2 - (to.top + to.height / 2),
  scale: from.width / to.width,
});

/**
 * Vista de un producto: un marco fijo y, adentro, las fotos que se deslizan.
 * La imagen viaja desde su tarjeta hasta el marco y vuelve al cerrar.
 */
type Props = { request: ViewerRequest; onClose: () => void; onClosed: () => void };

export function ProductView({ request, onClose, onClosed }: Props) {
  const { product, variant } = request;
  const dark = variant === "perfume";
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLImageElement>(null);
  const [placeholder] = useState(
    () => document.querySelector<HTMLImageElement>(`[data-source="${request.source}"] img`)?.currentSrc,
  );
  const [flight, setFlight] = useState<Box | null>(null);
  const [closing, setClosing] = useState(false);
  const [opener] = useState(() => document.activeElement as HTMLElement | null);
  const source = () => document.querySelector<HTMLElement>(`[data-source="${request.source}"]`);

  // Bloquea el scroll del listado, oculta el original y devuelve el foco al cerrar.
  useLayoutEffect(() => {
    const original = source();
    document.documentElement.style.overflow = "hidden";
    dialog.current?.focus({ preventScroll: true });
    const target = first.current;
    if (original && target && placeholder && !reduced) {
      const { left, top, width, height } = target.getBoundingClientRect();
      setFlight({ left, top, width, height });
    }
    if (original) original.style.visibility = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      if (original) original.style.visibility = "";
      requestAnimationFrame(() => opener?.focus({ preventScroll: true }));
    };
    // Solo al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // El "doble" vuela entre la tarjeta y el marco.
  useLayoutEffect(() => {
    const img = ghost.current;
    const from = source();
    if (!img || !from) return;
    // El destino sale de `flight`: la imagen puede tener un transform a medias.
    const d = delta(from.getBoundingClientRect(), new DOMRect(flight!.left, flight!.top, flight!.width, flight!.height));
    const controls = animate(
      img,
      closing
        ? { x: [0, d.x], y: [0, d.y], scale: [1, d.scale] }
        : { x: [d.x, 0], y: [d.y, 0], scale: [d.scale, 1] },
      { duration: closing ? 0.38 : 0.5, ease: EASE },
    );
    controls.then(() => (closing ? onClosed() : setFlight(null)));
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flight]);

  useEffect(() => {
    const close = () => {
      // Solo vuela de vuelta si se está viendo la primera foto.
      const target = first.current;
      const onFirst = (track.current?.scrollLeft ?? 0) < 8;
      setClosing(true);
      if (onFirst && target && placeholder && source() && !reduced) {
        const { left, top, width, height } = target.getBoundingClientRect();
        setFlight({ left, top, width, height });
      } else {
        window.setTimeout(onClosed, reduced ? 0 : 250);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("popstate", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", close);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, onClosed, placeholder, reduced]);

  const fade = {
    initial: { opacity: 0 },
    animate: { opacity: closing ? 0 : 1 },
    transition: { duration: reduced ? 0 : 0.28 },
  };

  return (
    <div
      ref={dialog}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className={`fixed inset-0 z-50 flex flex-col pt-[calc(3.5rem+env(safe-area-inset-top))] outline-none lg:flex-row short:flex-row ${dark ? "text-white" : "text-black"}`}
    >
      <motion.div aria-hidden {...fade} className={`absolute inset-0 ${dark ? "bg-black" : "bg-white"}`} />

      {/* El marco queda quieto; lo que se desplaza es su contenido. */}
      <div className="relative m-3 mb-0 min-h-0 flex-1 lg:mb-3 short:mb-3">
        <motion.div aria-hidden {...fade} className={`notch absolute inset-0 overflow-hidden [--cut:28px] ${dark ? "plate-dark" : "bg-[#f1f1f1]"}`}>
          <Orbit className={`absolute left-1/2 top-1/2 h-auto w-[120%] max-w-[760px] -translate-x-1/2 -translate-y-1/2 ${dark ? "text-white/10" : "text-black/[0.06]"}`} />
        </motion.div>
        <motion.div
          className="relative h-full"
          animate={{ opacity: closing && !flight ? 0 : 1 }}
        >
          <Gallery
            product={product}
            placeholder={placeholder}
            flying={flight !== null}
            trackRef={track}
            firstRef={first}
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: closing ? 0 : 1, y: 0 }}
        transition={{ duration: 0.3, delay: closing || reduced ? 0 : 0.18, ease: EASE }}
        className="relative px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 lg:flex lg:w-[36%] lg:flex-col lg:justify-center lg:pr-16 short:flex short:w-[38%] short:flex-col short:justify-center"
      >
        <p className="text-sm opacity-60">{product.brand ?? product.category}</p>
        <h2 className="font-display text-4xl font-black uppercase leading-none lg:text-6xl short:text-3xl">
          {product.name}
        </h2>
        {product.price && <p className="mt-2 text-xl">{product.price}</p>}
        {product.sizes && (
          <ul aria-label="Talles" className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <li key={size} className="border border-current px-3 py-1 text-sm">{size}</li>
            ))}
          </ul>
        )}
        {product.description && <p className="mt-2 max-w-md text-sm opacity-80">{product.description}</p>}
      </motion.div>

      {flight && placeholder && (
        <motion.img ref={ghost} src={placeholder} alt="" aria-hidden style={flight} className="pointer-events-none fixed object-contain" />
      )}
    </div>
  );
}
