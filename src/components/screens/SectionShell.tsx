import type { ReactNode } from "react";
import { StoreInfo } from "@/components/store/StoreInfo";

type Props = {
  title: string;
  light?: boolean;
  /** Portada propia antes del catálogo; su titular pasa a ser el h1. */
  intro?: ReactNode;
  children: ReactNode;
};

export const CATALOG_ID = "catalogo";

/** Pantalla de categoría: portada opcional, título, contenido y el local al pie. */
export function SectionShell({ title, light, intro, children }: Props) {
  const Title = intro ? "h2" : "h1";

  return (
    <main className={`min-h-svh overflow-x-clip bg-(--paper) pt-[calc(var(--header-h)+env(safe-area-inset-top))] ${light ? "theme-light" : "text-white"}`}>
      {intro}
      <div id={CATALOG_ID} className="scroll-mt-[calc(var(--header-h)+env(safe-area-inset-top))]">
        <Title className="title-in px-3 pb-2 pt-5 font-condensed text-[clamp(3.5rem,18vw,9rem)] font-black uppercase leading-[0.82] short:text-6xl md:px-12">
          {title}
        </Title>
        {children}
      </div>
      <StoreInfo />
    </main>
  );
}
