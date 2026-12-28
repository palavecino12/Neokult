"use client";

import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
};

/** `true` cuando ya se bajó más allá de la primera pantalla. */
export function usePastHero(enabled: boolean) {
  return useSyncExternalStore(
    subscribe,
    () => enabled && window.scrollY > window.innerHeight * 0.6,
    () => false,
  );
}
