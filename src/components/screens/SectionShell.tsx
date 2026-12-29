import type { ReactNode } from "react";
import { Orbit } from "@/components/brand/Logo";
import { StoreInfo } from "@/components/store/StoreInfo";

type Props = {
  title: string;
  light?: boolean;
  snapIntro?: boolean;
  /** Portada propia antes del catálogo; su titular pasa a ser el h1. */
  intro?: ReactNode;
  children: ReactNode;
};

export const CATALOG_ID = "catalogo";

/** Pantalla de categoría: portada opcional, título, contenido y el local al pie. */
export function SectionShell({ title, light, snapIntro, intro, children }: Props) {
  const Title = intro ? "h2" : "h1";

  return (
    <main
      data-page={snapIntro ? "clothing" : undefined}
      className={`min-h-svh overflow-x-clip pt-[calc(var(--header-h)+env(safe-area-inset-top))] ${light ? "theme-light bg-(--paper)" : "perfume-page text-white"}`}
    >
      {intro}
      <div id={CATALOG_ID}>
        {light ? (
          <Title className="title-in px-3 pb-2 pt-5 font-condensed text-[clamp(3.5rem,18vw,9rem)] font-black uppercase leading-[0.82] short:text-6xl md:px-12">
            {title}
          </Title>
        ) : (
          // Perfumes tiene voz propia: título fino, centrado, dentro de la órbita.
          <div className="title-in relative mx-auto grid h-44 max-w-md place-items-center short:h-28">
            <Orbit className="absolute h-full w-auto text-white/25" />
            <Title className="relative font-sans text-[clamp(3rem,15vw,5rem)] font-extralight leading-none">{title}</Title>
          </div>
        )}
        {children}
      </div>
      <StoreInfo />
    </main>
  );
}
