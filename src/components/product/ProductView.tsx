"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ViewerRequest } from "@/components/layout/context";
import { EASE } from "@/components/motion";
import { CardFace } from "./CardFace";
import { CardFooter } from "./CardFooter";
import { Gallery } from "./Gallery";

type Box = { left: number; top: number; width: number; height: number };
type Flight = { card: Box; product: Box };

/** Inclinaciones opuestas de la tarjeta y del producto (grados). */
const CARD_TILT = -5;
const PRODUCT_TILT = 3;

const toBox = (rect: DOMRect): Box => ({
  left: rect.left,
  top: rect.top,
  width: rect.width,
  height: rect.height,
});

/** Transform que hace que la caja `to` se vea en el lugar de `from`. */
const delta = (from: DOMRect, to: DOMRect) => ({
  x: from.left + from.width / 2 - (to.left + to.width / 2),
  y: from.top + from.height / 2 - (to.top + to.height / 2),
  scale: from.width / to.width,
});

/**
 * Vista de un producto: la misma tarjeta del listado queda detrás, más abajo e
 * inclinada hacia un lado; la foto sale por delante, más arriba y hacia el otro.
 */
type Props = { request: ViewerRequest; onClose: () => void; onClosed: () => void };

export function ProductView({ request, onClose, onClosed }: Props) {
  const { product, variant } = request;
  const dark = variant === "perfume";
  const hasExtras = Boolean(product.sizes?.length || product.description);
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const ghostCard = useRef<HTMLDivElement>(null);
  const ghostProduct = useRef<HTMLImageElement>(null);
  const [placeholder] = useState(
    () => document.querySelector<HTMLImageElement>(`[data-source="${request.source}"] img`)?.currentSrc,
  );
  const [flight, setFlight] = useState<Flight | null>(null);
  const [closing, setClosing] = useState(false);
  const [opener] = useState(() => document.activeElement as HTMLElement | null);
  const source = () => document.querySelector<HTMLElement>(`[data-source="${request.source}"]`);
  const cardSource = () => document.querySelector<HTMLElement>(`[data-card="${request.source}"]`);

  // Bloquea el scroll del listado, oculta la tarjeta original y devuelve el foco al cerrar.
  useLayoutEffect(() => {
    const original = cardSource();
    document.documentElement.style.overflow = "hidden";
    dialog.current?.focus({ preventScroll: true });
    const productTarget = first.current;
    const cardTarget = plate.current;
    if (original && source() && productTarget && cardTarget && placeholder && !reduced) {
      setFlight({
        card: toBox(cardTarget.getBoundingClientRect()),
        product: toBox(productTarget.getBoundingClientRect()),
      });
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

  // Los "dobles" de la tarjeta y de la foto viajan entre la grilla y el detalle.
  useLayoutEffect(() => {
    const cardEl = ghostCard.current;
    const productEl = ghostProduct.current;
    if (!flight || !cardEl || !productEl) return;
    const cardFrom = cardSource();
    const productFrom = source();
    if (!cardFrom || !productFrom) return;
    const cardTarget = new DOMRect(flight.card.left, flight.card.top, flight.card.width, flight.card.height);
    const productTarget = new DOMRect(flight.product.left, flight.product.top, flight.product.width, flight.product.height);
    const dc = delta(cardFrom.getBoundingClientRect(), cardTarget);
    const dp = delta(productFrom.getBoundingClientRect(), productTarget);
    const cardControls = animate(
      cardEl,
      closing
        ? { x: [0, dc.x], y: [0, dc.y], scale: [1, dc.scale], rotate: [CARD_TILT, 0], rotateX: [0, 4] }
        : { x: [dc.x, 0], y: [dc.y, 0], scale: [dc.scale, 1], rotate: [0, CARD_TILT], rotateX: [4, 0] },
      { duration: closing ? 0.34 : 0.42, ease: EASE },
    );
    const productControls = animate(
      productEl,
      closing
        ? { x: [0, dp.x], y: [0, dp.y], scale: [1, dp.scale], rotate: [PRODUCT_TILT, 0], rotateX: [0, 8] }
        : { x: [dp.x, 0], y: [dp.y, 0], scale: [dp.scale, 1], rotate: [0, PRODUCT_TILT], rotateX: [8, 0] },
      { duration: closing ? 0.36 : 0.5, ease: EASE },
    );
    let finished = 0;
    const done = () => {
      finished += 1;
      if (finished < 2) return;
      if (closing) onClosed();
      else setFlight(null);
    };
    cardControls.then(done);
    productControls.then(done);
    return () => {
      cardControls.stop();
      productControls.stop();
    };
    // Solo cuando arranca o termina un vuelo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flight]);

  useEffect(() => {
    const close = () => {
      const productTarget = first.current;
      const cardTarget = plate.current;
      // Solo hace el recorrido inverso si se está viendo la primera foto.
      const onFirst = (track.current?.scrollLeft ?? 0) < 8;
      setClosing(true);
      if (onFirst && productTarget && cardTarget && placeholder && source() && cardSource() && !reduced) {
        setFlight({
          card: toBox(cardTarget.getBoundingClientRect()),
          product: toBox(productTarget.getBoundingClientRect()),
        });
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
      className={`fixed inset-0 z-50 flex flex-col pt-[calc(3.5rem+env(safe-area-inset-top))] outline-none ${dark ? "text-white" : "text-black"}`}
    >
      <motion.div aria-hidden {...fade} className={`absolute inset-0 ${dark ? "bg-black" : "bg-white"}`} />

      {/* La tarjeta queda atrás, más abajo e inclinada; la galería sale adelante. */}
      <div className="relative m-3 min-h-0 flex-1 [container-type:size]">
        <div
          ref={plate}
          aria-hidden
          className="absolute left-1/2 top-[calc(50%+5cqh)] aspect-square w-[min(76cqw,76cqh)] -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            className="relative size-full rotate-[-5deg] overflow-hidden rounded-2xl"
            animate={{ opacity: closing || flight ? 0 : 1 }}
            transition={{ duration: closing ? (reduced ? 0 : 0.2) : 0 }}
          >
            <CardFace dark={dark} className="absolute inset-0" />
            <CardFooter product={product} dark={dark} className="absolute inset-x-0 bottom-0 z-10" />
          </motion.div>
        </div>
        <motion.div
          className="relative h-full -translate-y-[4cqh]"
          animate={{ opacity: closing && !flight ? 0 : 1 }}
        >
          <Gallery
            product={product}
            placeholder={placeholder}
            flying={flight !== null}
            tilt={PRODUCT_TILT}
            trackRef={track}
            firstRef={first}
          />
        </motion.div>
      </div>

      {hasExtras && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: closing ? 0 : 1, y: 0 }}
          transition={{ duration: 0.3, delay: closing || reduced ? 0 : 0.3, ease: EASE }}
          className="relative px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-1 text-center"
        >
          {product.sizes && (
            <ul aria-label="Talles" className="flex flex-wrap justify-center gap-2">
              {product.sizes.map((size) => (
                <li key={size} className="border border-current px-3 py-1 text-sm">{size}</li>
              ))}
            </ul>
          )}
          {product.description && (
            <p className="mx-auto mt-1 max-w-md text-sm opacity-80">{product.description}</p>
          )}
        </motion.div>
      )}

      {flight && placeholder && (
        <>
          <div
            aria-hidden
            className="pointer-events-none fixed z-10"
            style={{ ...flight.card, perspective: "1000px" }}
          >
            <motion.div ref={ghostCard} className="relative size-full overflow-hidden rounded-2xl">
              <CardFace dark={dark} className="absolute inset-0" />
              <CardFooter product={product} dark={dark} className="absolute inset-x-0 bottom-0 z-10" />
            </motion.div>
          </div>
          <div
            aria-hidden
            className="pointer-events-none fixed z-20"
            style={{ ...flight.product, perspective: "1200px" }}
          >
            <motion.img ref={ghostProduct} src={placeholder} alt="" className="size-full object-contain" />
          </div>
        </>
      )}
    </div>
  );
}
