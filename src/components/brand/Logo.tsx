import { emblem, wordmark } from "./paths";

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

export const Wordmark = (p: Props) => <Mark shape={wordmark} title="NEOKULT" {...p} />;
export const Emblem = (p: Props) => <Mark shape={emblem} {...p} />;

// El emblema trae tres trazos: dos forman la órbita y el último es la estrella.
const [, outer, inner, star] = emblem.d.split("M");

export const Orbit = (p: Props) => <Mark shape={{ viewBox: emblem.viewBox, d: `M${outer}M${inner}` }} {...p} />;
export const EmblemStar = (p: Props) => <Mark shape={{ viewBox: emblem.viewBox, d: `M${star}` }} {...p} />;
