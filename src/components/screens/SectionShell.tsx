import type { ReactNode } from "react";
import { THEME, type Section } from "@/components/layout/context";
import { StoreInfo } from "@/components/store/StoreInfo";

type Props = {
  title: string;
  variant: Section;
  /** Portada propia antes del catálogo; su titular es el h1. Sin ella, el h1 es `title`. */
  intro?: ReactNode;
  children: ReactNode;
};

export const CATALOG_ID = "catalogo";

/** Pantalla de sección: portada, título, contenido y el local al pie. */
export function SectionShell({ title, variant, intro, children }: Props) {
  const Heading = intro ? "h2" : "h1";
  return (
    <main
      data-page="section"
      className={`${THEME[variant]} min-h-svh overflow-x-clip bg-(--paper) pt-[calc(var(--header-h)+env(safe-area-inset-top))]`}
    >
      {intro}
      <div id={CATALOG_ID}>
        <Heading className="title-in px-3 pb-2 pt-5 font-condensed text-[clamp(3.5rem,18vw,9rem)] font-black uppercase leading-[0.82] short:text-6xl md:px-12">
          {title}
        </Heading>
        {children}
      </div>
      <StoreInfo />
    </main>
  );
}
