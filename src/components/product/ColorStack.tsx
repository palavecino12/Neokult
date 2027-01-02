import { useEffect, useState, type ReactNode, type Ref } from "react";
import type { ColorVariant, ContentBox } from "@/data/catalog";

const DEFAULT_BOX: ContentBox = [64, 128, 960, 896];
/** Lado de la foto: el mayor cuadrado que entra en la zona. */
const SIDE = "min(100cqw, 100cqh)";

/** Tamaño de la elegida y cuánto sube, como fracciones del lado. */
const MAIN = { scale: 0.84, lift: 0.07 };
/** Altura de la primera vista previa y recorrido hacia arriba que comparten las demás. */
const PEEK = { y: 0.2, band: 0.42, step: 0.16 };
/** Inclinación de las vistas previas, en grados hacia la derecha (horario). */
const TILT = 35;
const RAD = (TILT * Math.PI) / 180;
const COS = Math.cos(RAD);
const SIN = Math.sin(RAD);
/** Corrimiento extra (fracción del lado) desde donde entran las vistas previas al abrir. */
const ENTER_SHIFT = 0.32;
/** Lo que tarda la vista previa en entrar; coincide con la transición de CSS. */
const ENTER_MS = 550;

/** Intro de las vistas previas al abrir el detalle: espera, entra y queda lista. */
type Intro = "wait" | "enter" | "done";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * `depth` 0 es la elegida, centrada y derecha. Las demás asoman cortadas por el
 * borde izquierdo de la zona, giradas `TILT` grados: la primera abajo y cada
 * siguiente más arriba, más chica y detrás. Con más colores, la misma franja se
 * reparte y se compactan. Todas parten de la misma lista de funciones para que
 * la transición interpole posición, giro y escala por separado.
 */
function place(depth: number, count: number, [x0, y0, x1, y1]: ContentBox, shift = 0) {
  if (depth === 0) {
    return `translate(0px, calc(${-MAIN.lift} * ${SIDE})) rotate(0deg) scale(${MAIN.scale})`;
  }
  const scale = MAIN.scale * Math.max(0.6, 0.75 - 0.03 * (depth - 1));
  /** Parte del ancho de la prenda (ya girada) que queda a la vista. */
  const visible = Math.max(0.34, 0.48 - 0.04 * (depth - 1));
  // La caja visible gira con la capa alrededor del centro del cuadrado: se
  // recalcula su ancho y su borde derecho para conservar la franja asomada.
  const cx = (x0 + x1) / 2048 - 0.5;
  const cy = (y0 + y1) / 2048 - 0.5;
  const halfW = (x1 - x0) / 2048;
  const halfH = (y1 - y0) / 2048;
  const rotatedW = 2 * (halfW * COS + halfH * SIN);
  const rotatedRight = cx * COS - cy * SIN + halfW * COS + halfH * SIN;
  const inward = scale * (visible * rotatedW - rotatedRight) - shift;
  const step = Math.min(PEEK.step, PEEK.band / Math.max(1, count - 2));
  // Compensa el corrimiento vertical del centro de la prenda al girarla.
  const y = PEEK.y - step * (depth - 1) - scale * (cx * SIN + cy * (COS - 1));
  return `translate(calc(-50cqw + ${inward} * ${SIDE}), calc(${y} * ${SIDE})) rotate(${TILT}deg) scale(${scale})`;
}

type Props = {
  colors: ColorVariant[];
  selected: string;
  onSelect: (id: string) => void;
  contentBox?: ContentBox;
  /** Oculta las vistas previas (foto en vuelo, acercamiento o cierre). */
  quiet?: boolean;
  children: (color: ColorVariant, isSelected: boolean) => ReactNode;
  /** Caja de la foto elegida, para el viaje entre tarjeta y detalle. */
  selectedRef?: Ref<HTMLSpanElement>;
  selectedHidden?: boolean;
};

/**
 * Colores de un producto en el detalle. Necesita un contenedor de consulta de
 * tamaño, que además recorta las vistas previas. Los toques sobre la elegida
 * suben al contenedor (acercar); los de otra, la eligen.
 */
export function ColorStack({
  colors,
  selected,
  onSelect,
  contentBox = DEFAULT_BOX,
  quiet,
  children,
  selectedRef,
  selectedHidden,
}: Props) {
  const others = colors.filter((c) => c.id !== selected);
  const [x0, y0, x1, y1] = contentBox.map((v) => (v / 1024) * 100);
  const area = { left: `${x0}%`, top: `${y0}%`, width: `${x1 - x0}%`, height: `${y1 - y0}%` };
  const [intro, setIntro] = useState<Intro>(() => (reducedMotion() ? "done" : "wait"));

  // Al abrir desde el catálogo: espera a que la prenda elegida termine de
  // centrarse y recién ahí deja entrar las vistas previas desde la izquierda.
  useEffect(() => {
    if (intro === "wait") {
      if (quiet) return;
      const raf = requestAnimationFrame(() => setIntro("enter"));
      return () => cancelAnimationFrame(raf);
    }
    if (intro === "enter") {
      const timer = window.setTimeout(() => setIntro("done"), ENTER_MS);
      return () => window.clearTimeout(timer);
    }
  }, [intro, quiet]);

  const waiting = intro === "wait";

  return colors.map((color) => {
    const isSelected = color.id === selected;
    const depth = isSelected ? 0 : others.indexOf(color) + 1;
    return (
      <span
        key={color.id}
        data-color={color.id}
        data-depth={depth}
        className={`color-layer ${waiting ? "color-layer--waiting" : ""}`}
        style={{
          transform: place(depth, colors.length, contentBox, !isSelected && waiting ? ENTER_SHIFT : 0),
          zIndex: colors.length - depth,
          opacity: (quiet || waiting) && !isSelected ? 0 : 1,
        }}
      >
        <span
          ref={isSelected ? selectedRef : undefined}
          className="absolute inset-0 block"
          style={isSelected && selectedHidden ? { visibility: "hidden" } : undefined}
        >
          {children(color, isSelected)}
        </span>
        {isSelected ? (
          <span aria-hidden className="color-hit" style={area} />
        ) : (
          !quiet &&
          intro === "done" && (
            <button
              type="button"
              aria-label={`Ver color ${color.label.toLowerCase()}`}
              className="color-hit cursor-pointer"
              style={area}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(color.id);
              }}
            />
          )
        )}
      </span>
    );
  });
}
