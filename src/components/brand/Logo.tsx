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
