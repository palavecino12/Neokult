import { MAPS_EMBED_URL, MAPS_URL, STORE } from "@/data/store";

const Pin = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-current stroke-[1.5]">
    <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const Clock = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-current stroke-[1.5]">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

/** Mapa, dirección y horarios del local. */
export function StoreInfo() {
  return (
    <footer id="local" className="mx-auto max-w-3xl px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10 text-center">
      <h2 className="sr-only">El local</h2>
      <div className="mx-auto max-w-md overflow-hidden">
        <iframe
          title={`Mapa: ${STORE.address}, ${STORE.city}`}
          src={MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="map-frame btn block h-[clamp(10rem,25svh,15rem)] w-full"
        />
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn press mt-2 flex min-h-10 items-center justify-center gap-2 font-display text-base font-black uppercase">
          <Pin />
          Abrir en Google Maps
        </a>
      </div>

      <p className="mt-6 flex items-center justify-center gap-2 font-display text-[clamp(1.75rem,8vw,2.75rem)] font-black uppercase leading-none">
        <Pin />
        {STORE.address}
      </p>
      <p className="mt-1 text-sm opacity-70">{STORE.city}</p>
      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-sm">
        <Clock />
        {STORE.days}
        <span className="font-display text-xl font-bold">{STORE.hours.join(" / ")}</span>
      </p>
    </footer>
  );
}
