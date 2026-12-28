"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { EASE } from "@/components/motion";
import { OrbitRing } from "@/components/ui/Orbit";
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

/** Dirección, horarios y mapa. El mapa se carga recién al pedirlo. */
export function StoreInfo() {
  const [open, setOpen] = useState(false);
  const mapId = useId();

  return (
    <footer className="mx-auto max-w-3xl px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10 text-center text-white">
      <h2 className="sr-only">El local</h2>
      <p className="flex items-center justify-center gap-2 font-display text-[clamp(2rem,9vw,3.25rem)] font-black uppercase leading-none">
        <Pin />
        {STORE.address}
      </p>
      <p className="mt-1 text-sm opacity-70">{STORE.city}</p>
      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-sm">
        <Clock />
        {STORE.days}
        <span className="font-display text-xl font-bold">{STORE.hours.join(" / ")}</span>
      </p>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={mapId}
        className="orbit-button orbit-button--solid press relative isolate mt-6 inline-flex h-12 cursor-pointer items-center gap-2 px-9 font-display text-xl font-black uppercase text-black"
      >
        <span aria-hidden className="orbit-fill absolute inset-0 -z-10 rounded-[50%] bg-white" />
        <OrbitRing className="rotate-6 text-white" />
        <Pin />
        {open ? "Cerrar mapa" : "Ver mapa"}
      </button>

      <div id={mapId}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
              onAnimationComplete={() => document.getElementById(mapId)?.scrollIntoView({ block: "nearest", behavior: "smooth" })}
            >
              <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-white/40">
                <iframe
                  title={`Mapa: ${STORE.address}, ${STORE.city}`}
                  src={MAPS_EMBED_URL}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="map-frame block h-[clamp(12rem,36svh,20rem)] w-full border-0"
                />
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="press flex min-h-12 items-center justify-center gap-2 border-t border-white/40 font-display text-lg font-bold uppercase">
                  <Pin />
                  Abrir en Google Maps
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
}
