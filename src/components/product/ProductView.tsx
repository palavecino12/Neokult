"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Arch } from "@/components/brand/Arch";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { THEME, type ViewerRequest } from "@/components/layout/context";
import { EASE } from "@/components/motion";
import { Tilt } from "@/components/ui/Tilt";
import { photoSource } from "@/data/catalog";
import { IS_EXAMPLE_DATA } from "@/data/commerce";
import { formatPrice } from "@/data/format";
import { MAPS_URL } from "@/data/store";
import { Gallery } from "./Gallery";
import { SizePicker } from "./SizePicker";
import { Stage, StageWord } from "./Stage";

/** Cómo tiene que transformarse la caja de destino para verse como en la tarjeta. */
type Pose = { x: number; y: number; scaleX: number; scaleY: number; rotate: number };
type Flight = { left: number; top: number; width: number; height: number; pose: Pose };

const REST: Pose = { x: 0, y: 0, scaleX: 1, scaleY: 1, rotate: 0 };

/**
 * Mide el viaje entre la foto de la tarjeta (`source`) y la del detalle (`target`).
 * Si la foto de la tarjeta está rotada (zapatillas), `getBoundingClientRect` da la
 * caja que envuelve al cuadrado girado: hay que descontarlo o arranca más grande.
 */
function measure(source: HTMLElement, target: HTMLElement): Flight {
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const rotate = parseFloat(getComputedStyle(source).rotate) || 0;
  const angle = (Math.abs(rotate) * Math.PI) / 180;
  const spread = Math.cos(angle) + Math.sin(angle);
  return {
    left: to.left,
    top: to.top,
    width: to.width,
    height: to.height,
    pose: {
      x: from.left + from.width / 2 - (to.left + to.width / 2),
      y: from.top + from.height / 2 - (to.top + to.height / 2),
      scaleX: from.width / spread / to.width,
      scaleY: from.height / spread / to.height,
      rotate,
    },
  };
}

type Props = { request: ViewerRequest; onClose: () => void; onClosed: () => void };

/** Color de partida (la tarjeta) y de llegada (el detalle). */
const SURFACE = {
  clothing: { card: "#cfcfcf", page: "#e2e2e2" },
  perfume: { card: "#303030", page: "#1d1d1d" },
};
const FULL = "inset(0px 0px 0px 0px round 0px 0px 0px 0px)";

/** Recorte de pantalla completa que coincide con la tarjeta de origen. */
function cardClip(source: string) {
  const card = document.querySelector(`[data-source="${source}"]`)?.closest("[data-card]");
  if (!card) return null;
  const box = card.getBoundingClientRect();
  const style = getComputedStyle(card);
  // El arco se define en unidades relativas: se limita al semicírculo real.
  const radius = (value: string) => `${Math.min(parseFloat(value) || 0, box.width / 2)}px`;
  const top = radius(style.borderTopLeftRadius);
  const bottom = radius(style.borderBottomLeftRadius);
  return `inset(${box.top}px ${document.documentElement.clientWidth - box.right}px ${window.innerHeight - box.bottom}px ${box.left}px round ${top} ${top} ${bottom} ${bottom})`;
}

/**
 * Detalle: galería sobre su propia luz y, al lado o debajo, precio, talles y
 * medidas. La tarjeta de origen se expande y cambia de color, la foto viaja
 * con ella, y todo vuelve a su lugar al cerrar.
 */
export function ProductView({ request, onClose, onClosed }: Props) {
  const { product, variant } = request;
  const surface = SURFACE[variant];
  const [colorId, setColorId] = useState(request.colorId);
  const photos = product.colors?.find((c) => c.id === colorId)?.photos ?? product.photos;
  // Al cambiar de color, el detalle vuelve a la tarjeta de ese color.
  const origin = photoSource(variant, product.id, colorId);
  const [from] = useState(() => cardClip(request.source));
  const [to, setTo] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLSpanElement>(null);
  const [placeholder, setPlaceholder] = useState(
    () => document.querySelector<HTMLImageElement>(`[data-source="${request.source}"] img`)?.currentSrc,
  );
  /** La foto mientras viaja entre la tarjeta y el detalle. */
  const [flight, setFlight] = useState<Flight | null>(null);
  const [closing, setClosing] = useState(false);
  const [opener] = useState(() => document.activeElement as HTMLElement | null);
  const source = () => document.querySelector<HTMLElement>(`[data-source="${origin}"]`);

  // La foto de la tarjeta queda oculta mientras el detalle muestra ese color.
  useLayoutEffect(() => {
    const original = source();
    if (original) original.style.visibility = "hidden";
    return () => {
      if (original) original.style.visibility = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [origin]);

  // Bloquea el scroll del listado y devuelve el foco al cerrar.
  useLayoutEffect(() => {
    const original = source();
    document.documentElement.style.overflow = "hidden";
    dialog.current?.focus({ preventScroll: true });
    // Se mide y se monta antes del primer pintado: no hay cuadro intermedio.
    if (original && first.current && placeholder && !reduced) {
      setFlight(measure(original, first.current));
    }
    if (original) original.style.visibility = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      requestAnimationFrame(() => opener?.focus({ preventScroll: true }));
    };
    // Solo al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const close = () => {
      // Solo hace el recorrido inverso si la primera foto está a la vista y sin zoom.
      const onFirst =
        (track.current?.scrollLeft ?? 0) < 8 &&
        (dialog.current?.scrollTop ?? 0) < 8 &&
        !dialog.current?.querySelector('[data-zoom="true"]');
      setClosing(true);
      setTo(cardClip(origin));
      if (reduced) return onClosed();
      const original = source();
      // La foto que vuela es la del color que está elegido al cerrar.
      const current = first.current?.querySelector("img")?.currentSrc;
      if (onFirst && first.current && placeholder && original) {
        if (current) setPlaceholder(current);
        setFlight(measure(original, first.current));
      } else {
        // Sin vuelo, la tarjeta se descubre ya con su foto (no aparece de golpe al final).
        setFlight(null);
        if (original) original.style.visibility = "";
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
  }, [onClose, onClosed, origin, placeholder, reduced]);

  const morph = !reduced && from !== null;

  return (
    <div
      ref={dialog}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className={`fixed inset-0 z-50 overflow-y-auto overscroll-contain pt-[calc(var(--header-h)+env(safe-area-inset-top))] outline-none short:overflow-hidden lg:overflow-hidden ${THEME[variant]} detail`}
    >
      {/* La tarjeta que se expande hasta ser la pantalla. */}
      <motion.div
        aria-hidden
        className="fixed inset-0"
        initial={
          morph
            ? { clipPath: from, backgroundColor: surface.card, opacity: 0 }
            : { clipPath: FULL, backgroundColor: surface.page, opacity: 0 }
        }
        animate={
          closing
            ? {
                clipPath: morph ? (to ?? from) : FULL,
                backgroundColor: morph ? surface.card : surface.page,
                opacity: morph ? [1, 1, 0] : 0,
              }
            : { clipPath: FULL, backgroundColor: surface.page, opacity: 1 }
        }
        transition={{
          duration: reduced ? 0 : closing ? 0.45 : 0.6,
          ease: EASE,
          backgroundColor: { duration: reduced ? 0 : closing ? 0.35 : 0.7, ease: "easeInOut" },
          opacity: closing ? { duration: reduced ? 0 : 0.5, times: [0, 0.75, 1] } : { duration: reduced ? 0 : 0.12 },
        }}
        onAnimationComplete={() => closing && onClosed()}
      />

      <StageWord word={variant === "clothing" ? product.category.split(" ")[0] : "Perfumes"} closing={closing} />

      <div className="relative short:grid short:h-full short:grid-cols-2 lg:grid lg:h-full lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          className="relative h-[min(64svh,125vw)] min-h-72 short:h-full short:min-h-0 short:pb-2 lg:h-full lg:min-h-0 lg:pb-6"
          animate={{ opacity: closing && !flight ? 0 : 1 }}
        >
          <Stage closing={closing} />
          <Tilt as="div" max={6} className="relative h-full">
            <Gallery
              product={product}
              photos={photos}
              colorId={colorId}
              onColor={setColorId}
              placeholder={placeholder}
              flying={flight !== null}
              closing={closing}
              trackRef={track}
              firstRef={first}
            />
          </Tilt>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: closing ? 0 : 1, y: 0 }}
          transition={{ duration: closing ? 0.12 : 0.4, delay: closing || reduced ? 0 : 0.25, ease: EASE }}
          className="relative px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 text-center short:min-h-0 short:overflow-y-auto lg:overflow-y-auto lg:pr-12 lg:pt-10 lg:text-left"
        >
          <div className="mx-auto max-w-md">
            {product.brand && <p className="text-sm opacity-60">{product.brand}</p>}
            <h2 className="text-balance font-display text-[clamp(2.25rem,10vw,4rem)] font-black uppercase leading-[0.9] short:text-3xl lg:text-[clamp(2.25rem,3.4vw,3.5rem)]">{product.name}</h2>
            {product.price && <p className="mt-2 font-display text-4xl font-bold tabular-nums short:text-2xl">{formatPrice(product.price)}</p>}
            <Arch className="mt-3 h-3 text-(--edge)" />
            {product.description && <p className="mt-3 text-base font-light text-current/70">{product.description}</p>}
            <SizePicker product={product} />
            {IS_EXAMPLE_DATA && product.price && (
              <p className="mt-3 text-xs opacity-60">Precio, talles y medidas de ejemplo: no son datos reales.</p>
            )}
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="frame-btn press mx-auto mt-6 w-fit px-7 text-lg lg:mx-0">
              <DoorFrame outlined />
              <span>Cómo llegar al local</span>
            </a>
          </div>
        </motion.div>
      </div>

      {flight && placeholder && (
        <div
          aria-hidden
          className="pointer-events-none fixed z-20"
          style={{ left: flight.left, top: flight.top, width: flight.width, height: flight.height }}
        >
          {/* La foto viaja plana: solo posición, escala y rotación de la tarjeta. */}
          <motion.img
            src={placeholder}
            alt=""
            decoding="sync"
            className="size-full object-contain"
            initial={closing ? REST : flight.pose}
            animate={closing ? flight.pose : REST}
            transition={{ duration: closing ? 0.42 : 0.6, ease: EASE }}
            // Al cerrar, quien avisa que terminó es la tarjeta.
            onAnimationComplete={() => !closing && setFlight(null)}
          />
        </div>
      )}
    </div>
  );
}
