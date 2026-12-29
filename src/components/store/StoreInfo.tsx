import { Arch } from "@/components/brand/Arch";
import { DoorFrame } from "@/components/brand/DoorFrame";
import { Star } from "@/components/brand/Star";
import { MAPS_EMBED_URL, MAPS_URL, STORE } from "@/data/store";

// "Lavalle 338" → calle y número, para componerlos en dos renglones.
const split = STORE.address.lastIndexOf(" ");
const [street, number] = [STORE.address.slice(0, split), STORE.address.slice(split + 1)];

/** El local: dirección gigante, cómo llegar, horarios y mapa. */
export function StoreInfo() {
  return (
    <footer id="local" aria-labelledby="local-title" className="store mt-11">
      {/* Borde en arco: el mismo del header, mirando hacia arriba. */}
      <div aria-hidden className="store-edge">
        <svg viewBox="0 0 1000 44" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path d="M0 23Q500-1 1000 23V44H0Z" fill="#000" />
        </svg>
        <Arch className="absolute inset-x-0 top-0 h-[1.56rem] text-white" />
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 text-center md:grid-cols-2 md:items-center md:gap-12 md:px-12 md:py-16 short:grid-cols-2 short:items-center">
        <div>
          <h2 id="local-title" className="font-display text-2xl font-bold uppercase">Encontranos</h2>
          <address className="mt-3 not-italic">
            <span className="store-address block">
              <span className="block">{street}</span>
              <span className="block">{number}</span>
            </span>
            <span className="mt-3 flex items-center justify-center gap-2 text-base">
              <Star className="size-3" />
              {STORE.city}
              <Star className="size-3" />
            </span>
          </address>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="frame-btn press mx-auto mt-5 min-h-14 w-full max-w-xs text-2xl text-black">
            <DoorFrame />
            <span>Cómo llegar</span>
            <span className="sr-only"> (abre Google Maps)</span>
          </a>
        </div>

        <div className="mx-auto w-full max-w-md">
          <h3 className="font-display text-xl font-bold uppercase">{STORE.days}</h3>
          <dl className="mt-2 grid grid-cols-2">
            {STORE.hours.map((slot, i) => (
              <div key={slot.label} className={i > 0 ? "border-l border-white/25" : ""}>
                <dt className="text-sm text-white/60">{slot.label}</dt>
                <dd className="font-display text-5xl font-black tabular-nums leading-none">{slot.range}</dd>
              </div>
            ))}
          </dl>

          <div className="store-map mt-6 h-[clamp(11rem,28svh,16rem)]">
            {/* Queda a la vista mientras el mapa carga o si no puede mostrarse. */}
            <p aria-hidden className="absolute inset-0 grid place-content-center text-sm text-white/50">{STORE.address}</p>
            <iframe
              title={`Mapa: ${STORE.address}, ${STORE.city}`}
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="map-frame relative block size-full border-0"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
