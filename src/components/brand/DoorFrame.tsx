const OUTER =
  "M200 15C300 15 389.4 10.5 388 13C381 45 381 75 388 107C389.4 109.5 300 105 200 105C100 105 10.6 109.5 12 107C19 75 19 45 12 13C10.6 10.5 100 15 200 15Z";
/** Hueco corrido hacia la derecha: el contorno queda más grueso a la izquierda. */
const HOLE =
  "M204.5 20C299.5 20 384.4 15.5 383.1 18.4C376.5 46.4 376.5 72.6 383.1 100.6C384.4 103.5 299.5 100 204.5 100C109.5 100 24.6 103.5 25.9 100.6C32.5 72.6 32.5 46.4 25.9 18.4C24.6 15.5 109.5 20 204.5 20Z";

/**
 * Marco curvo de todos los botones de la marca (clase `.frame-btn` o `.door--frame`).
 * Lleno = elegido o principal; contorno = disponible. Toma `--ink` del tema.
 */
export function DoorFrame({ outlined = false }: { outlined?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 400 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
      <path d={outlined ? OUTER + HOLE : OUTER} fillRule="evenodd" fill="var(--ink)" />
    </svg>
  );
}
