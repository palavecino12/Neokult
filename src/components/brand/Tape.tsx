import { Star } from "./Star";

type Props = { className?: string; inverted?: boolean; reverse?: boolean };

/** Cinta de marca. Solo se mueve en la sección visible (ver globals.css). */
export function Tape({ className = "", inverted, reverse }: Props) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none overflow-hidden border-y-2 py-1 ${inverted ? "border-black bg-white text-black" : "border-white bg-black text-white"} ${className}`}
    >
      {/* Dos mitades iguales: al correr -50% el ciclo no se nota. */}
      <div className={`tape-track flex w-max ${reverse ? "tape-reverse" : ""}`}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className="flex items-center gap-3 pr-3 font-display text-base font-black uppercase leading-none md:text-xl">
                <span className="font-brand font-normal">NEOKULT</span>
                <Star className="size-3" />
                Streetwear
                <Star className="size-3" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
