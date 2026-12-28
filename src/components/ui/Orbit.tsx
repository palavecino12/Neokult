/** La órbita del logo como trazo: es el "botón" y el indicador de selección de la marca. */
export function OrbitRing({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className={`orbit-ring pointer-events-none absolute inset-0 size-full overflow-visible ${className}`}
    >
      <ellipse
        cx="50"
        cy="20"
        rx="49"
        ry="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
