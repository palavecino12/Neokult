"use client";

import Image from "next/image";
import { Tape } from "@/components/brand/Tape";
import { useExperience } from "@/components/layout/context";
import { Section } from "@/components/layout/Section";
import { perfumes, shelf, type Perfume } from "@/data/catalog";

const BOTTLE_HEIGHT = 168; // en píxeles de la imagen de la estantería
const pct = (value: number, total: number) => `${(value / total) * 100}%`;

export function Perfumery() {
  const { openViewer } = useExperience();
  const open = (index: number) =>
    openViewer({ items: perfumes, index, scope: "shelf", variant: "perfume" });

  return (
    <Section id="perfumeria" label="Perfumería" className="bg-black text-white">
      {({ near }) => (
        <div className="relative flex h-full flex-col pt-14 lg:flex-row lg:items-stretch short:flex-row short:pt-11">
          <div className="flex items-end justify-between gap-3 px-5 pb-2 md:px-12 lg:w-[34%] lg:flex-col lg:items-start lg:justify-center short:w-[40%] short:flex-col short:items-start short:justify-center">
            <h2 className="font-display text-5xl font-black uppercase leading-[0.85] md:text-7xl lg:text-[7vw] short:text-5xl">
              Perfu
              <br className="hidden lg:block" />
              mería
            </h2>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/70 lg:mt-5 lg:text-xs short:mt-3">
              Tocá un frasco
            </p>
          </div>

          <Tape inverted className="relative z-[1] -mx-6 -rotate-2 lg:hidden short:hidden" />

          <div className="shelf-area relative flex min-h-0 flex-1 items-end justify-center pb-[env(safe-area-inset-bottom)] lg:items-center lg:py-4">
            <div className="shelf-stage relative" style={{ aspectRatio: `${shelf.width} / ${shelf.height}` }}>
              {near && (
                <Image
                  src={shelf.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60vh, 100vw"
                  className="object-fill brightness-[1.07] grayscale-[0.8]"
                />
              )}
              {shelf.rows.map((row) => (
                <div key={row.floor}>
                  {/* Tira LED cálida y su haz hacia abajo. */}
                  <div
                    aria-hidden
                    className="led absolute inset-x-[7.5%]"
                    style={{ top: pct(row.top, shelf.height), height: pct(row.floor - row.top, shelf.height) }}
                  />
                  {row.items.map((index, column) => (
                    <Bottle
                      key={perfumes[index].id}
                      perfume={perfumes[index]}
                      centerX={row.items.length === 1 ? 50 : column === 0 ? 31 : 69}
                      floor={row.floor}
                      near={near}
                      onOpen={() => open(index)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

function Bottle({
  perfume,
  centerX,
  floor,
  near,
  onOpen,
}: {
  perfume: Perfume;
  centerX: number;
  floor: number;
  near: boolean;
  onOpen: () => void;
}) {
  const [x0, y0, x1, y1] = perfume.contentBox;
  const height = BOTTLE_HEIGHT * perfume.shelfScale;
  const width = (height * (x1 - x0)) / (y1 - y0);

  return (
    // El botón mide lo mismo que el frasco visible y apoya su base en el estante.
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ver ${perfume.brand ? `${perfume.brand} ` : ""}${perfume.name}`}
      className="bottle absolute -translate-x-1/2 cursor-pointer"
      style={{
        left: `${centerX}%`,
        top: pct(floor - height, shelf.height),
        height: pct(height, shelf.height),
        width: pct(width, shelf.width),
      }}
    >
      <span aria-hidden className="contact-shadow" />
      {/* Lienzo cuadrado original, desplazado para que su área visible llene el botón. */}
      <span
        data-source={`shelf:${perfume.id}`}
        className="bottle-art absolute block aspect-square"
        style={{
          width: pct(1024, x1 - x0),
          left: pct(-x0, x1 - x0),
          top: pct(-y0, y1 - y0),
        }}
      >
        {near && (
          <Image
            src={perfume.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vh, 40vw"
            draggable={false}
            className="object-contain"
          />
        )}
      </span>
    </button>
  );
}
