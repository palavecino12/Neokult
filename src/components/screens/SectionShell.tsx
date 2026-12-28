import type { ReactNode } from "react";
import { StoreInfo } from "@/components/store/StoreInfo";

/** Pantalla de categoría: título grande, contenido y el local al pie. */
export function SectionShell({ title, light, children }: { title: string; light?: boolean; children: ReactNode }) {
  return (
    <main className={`min-h-svh overflow-x-clip bg-(--paper) pt-[calc(4.25rem+env(safe-area-inset-top))] ${light ? "theme-light" : "text-white"}`}>
      <h1 className="title-in px-3 pb-2 pt-5 font-display text-[clamp(3.5rem,18vw,9rem)] font-black uppercase leading-[0.82] short:text-6xl md:px-12">
        {title}
      </h1>
      {children}
      <StoreInfo />
    </main>
  );
}
