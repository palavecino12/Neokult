/**
 * El arco del header: trazo blanco de grosor variable (grueso a la izquierda,
 * fino a la derecha). Se reutiliza como divisor de tarjetas y borde del local.
 */
export function Arch({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 -1 1000 25" preserveAspectRatio="none" className={`pointer-events-none block w-full ${className}`}>
      <path d="M0 11Q500-8.5 1000 20L1000 23Q500-1 0 23Z" fill="currentColor" />
    </svg>
  );
}
