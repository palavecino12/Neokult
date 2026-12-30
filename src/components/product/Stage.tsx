import { FitWord } from "@/components/brand/FitWord";

/** Palabra gigante de fondo, de borde a borde de la pantalla. Decorativa. */
export function StageWord({ word, closing }: { word: string; closing: boolean }) {
  return (
    <div aria-hidden className={`stage-word ${closing ? "opacity-0" : ""}`}>
      <FitWord word={word} />
    </div>
  );
}

/** Loma detrás de las fotos del detalle, con el trazo del header. Sus colores salen del tema. */
export function Stage({ closing }: { closing: boolean }) {
  return (
    <div aria-hidden className={`stage ${closing ? "opacity-0" : ""}`}>
      {/* Se funde con el fondo antes de los datos. */}
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="stage-hill">
        <defs>
          <linearGradient id="stage-hill-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.25" style={{ stopColor: "var(--hill)" }} />
            <stop offset="1" style={{ stopColor: "var(--hill)", stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        <path d="M0 190C220 20 640 0 1000 110V400H0Z" fill="url(#stage-hill-fill)" />
        <path d="M0 190C220 20 640 0 1000 110V113C640 9 220 38 0 214Z" style={{ fill: "var(--edge)" }} />
      </svg>
    </div>
  );
}
