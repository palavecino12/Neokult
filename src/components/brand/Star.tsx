export const STAR_PATH =
  "M12 0c.6 7.4 4.6 11.4 12 12-7.4.6-11.4 4.6-12 12C11.4 16.6 7.4 12.6 0 12 7.4 11.4 11.4 7.4 12 0Z";

/** Estrella de cuatro puntas del logo. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={STAR_PATH} />
    </svg>
  );
}
