/** Estrella de cuatro puntas del logo. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 0c.6 7.4 4.6 11.4 12 12-7.4.6-11.4 4.6-12 12C11.4 16.6 7.4 12.6 0 12 7.4 11.4 11.4 7.4 12 0Z" />
    </svg>
  );
}

// Posiciones fijas (sin azar) para que servidor y cliente rendericen igual.
const FIELD = [
  [8, 14, 10], [86, 9, 16], [93, 38, 8], [5, 52, 14],
  [78, 63, 9], [16, 81, 8], [90, 86, 12], [38, 7, 7],
];

export function StarField({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {FIELD.map(([x, y, size], i) => (
        <span
          key={i}
          className={`absolute block ${i % 3 === 0 ? "twinkle" : ""}`}
          style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
        >
          <Star className="size-full" />
        </span>
      ))}
    </div>
  );
}
