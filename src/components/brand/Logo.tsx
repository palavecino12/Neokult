import { emblem } from "./paths";

type Props = { className?: string; title?: string };

function Mark({ shape, className, title }: Props & { shape: { viewBox: string; d: string } }) {
  return (
    <svg
      viewBox={shape.viewBox}
      className={className}
      fill="currentColor"
      fillRule="evenodd"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <path d={shape.d} />
    </svg>
  );
}

/**
 * "NEOKULT" escrito con la tipografía propia. Va dentro de un SVG para que el
 * texto ocupe exactamente el ancho de su caja en cualquier pantalla.
 * El viewBox deja margen arriba y abajo para el overshoot de E, O, U y T.
 */
export function Wordmark({ className }: Props) {
  return (
    <svg viewBox="0 0 3924 730" className={className} fill="currentColor" role="img" aria-label="NEOKULT">
      <text x="0" y="716" fontSize="1000" textLength="3924" style={{ fontFamily: "var(--font-brand)" }}>
        NEOKULT
      </text>
    </svg>
  );
}
export const Emblem = (p: Props) => <Mark shape={emblem} {...p} />;

// El emblema trae tres trazos: dos forman la órbita y el último es la estrella.
const [, outer, inner, star] = emblem.d.split("M");

export const Orbit = (p: Props) => <Mark shape={{ viewBox: emblem.viewBox, d: `M${outer}M${inner}` }} {...p} />;
export const EmblemStar = (p: Props) => <Mark shape={{ viewBox: emblem.viewBox, d: `M${star}` }} {...p} />;

/** Ancho de cada letra de "NEOKULT" (scripts/neokult-glyphs.json). Suman 3924. */
const LETTERS = [["N", 585], ["E", 549], ["O", 568], ["K", 561], ["U", 571], ["L", 522], ["T", 568]] as const;

/** El nombre letra por letra, para que cada una entre por separado. */
export function SplitWordmark({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="NEOKULT" className={`flex ${className}`}>
      {LETTERS.map(([letter, width], i) => (
        <span key={letter} aria-hidden className="overflow-hidden" style={{ flex: `${width} 1 0` }}>
          <svg
            viewBox={`0 0 ${width} 730`}
            fill="currentColor"
            className="letter block h-auto w-full"
            style={{ animationDelay: `${0.1 + i * 0.06}s` }}
          >
            <text x="0" y="716" fontSize="1000" style={{ fontFamily: "var(--font-brand)" }}>
              {letter}
            </text>
          </svg>
        </span>
      ))}
    </span>
  );
}
