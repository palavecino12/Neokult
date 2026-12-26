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
 */
export function Wordmark({ className }: Props) {
  return (
    <svg viewBox="0 0 3924 704" className={className} fill="currentColor" role="img" aria-label="NEOKULT">
      <text x="0" y="702" fontSize="1000" textLength="3924" style={{ fontFamily: "var(--font-brand)" }}>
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
