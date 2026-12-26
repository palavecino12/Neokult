"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Product } from "@/data/catalog";

type Props = {
  products: Product[];
  scope: string;
  label: string;
  onOpen: (index: number) => void;
};

export function ProductCarousel({ products, scope, label, onOpen }: Props) {
  const scroller = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const { scrollXProgress } = useScroll({ container: scroller });
  const last = products.length - 1;
  // Posición continua: 0 = primer producto centrado, 1 = segundo, etc.
  const position = useTransform(scrollXProgress, (p) => p * last);

  useMotionValueEvent(position, "change", (v) => setCurrent(Math.round(v)));

  const scrollToIndex = (i: number) => {
    const slot = scroller.current?.children[i] as HTMLElement | undefined;
    if (!slot || !scroller.current) return;
    scroller.current.scrollTo({
      left: slot.offsetLeft - (scroller.current.clientWidth - slot.clientWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex h-full flex-col"
    >
      <div className="carousel relative min-h-0 flex-1">
        <ul
          ref={scroller}
          data-carousel
          aria-label={label}
          className="carousel-track relative flex h-full snap-x snap-mandatory items-center overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none]"
        >
          {products.map((product, i) => (
            <Slide
              key={product.id}
              product={product}
              index={i}
              position={position}
              sourceId={`${scope}:${product.id}`}
              onSelect={() => (i === current ? onOpen(i) : scrollToIndex(i))}
              onFocus={() => i !== current && scrollToIndex(i)}
            />
          ))}
        </ul>
        {[-1, 1].map((dir) => (
          <button
            key={dir}
            type="button"
            aria-label={dir < 0 ? "Anterior" : "Siguiente"}
            disabled={dir < 0 ? current === 0 : current === last}
            onClick={() => scrollToIndex(current + dir)}
            className={`absolute top-1/2 hidden size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black bg-white/80 text-xl hover:bg-black hover:text-white disabled:pointer-events-none disabled:opacity-20 md:flex ${dir < 0 ? "left-8" : "right-10"}`}
          >
            {dir < 0 ? "←" : "→"}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between px-5 py-2 md:justify-center md:gap-8 short:py-0">
        <p className="font-display text-xl font-semibold uppercase" aria-live="polite">
          {products[current]?.name}
        </p>
        <p className="text-xs tabular-nums opacity-60">
          {current + 1} / {products.length}
        </p>
      </div>
    </motion.div>
  );
}

function Slide({
  product,
  index,
  position,
  sourceId,
  onSelect,
  onFocus,
}: {
  product: Product;
  index: number;
  position: MotionValue<number>;
  sourceId: string;
  onSelect: () => void;
  onFocus: () => void;
}) {
  const reduced = useReducedMotion();
  const offset = useTransform(position, (p) => Math.max(-1.5, Math.min(1.5, index - p)));
  const rotateY = useTransform(offset, (o) => (reduced ? 0 : o * -32));
  const rotate = useTransform(offset, (o) => (reduced ? 0 : o * 6));
  const scale = useTransform(offset, (o) => 1 - Math.min(Math.abs(o), 1) * 0.28);
  // En pantallas angostas acerca los vecinos para que asomen.
  const x = useTransform(offset, (o) => `${o * -16}%`);
  const y = useTransform(offset, (o) => (reduced ? 0 : Math.abs(o) * 24));
  const opacity = useTransform(offset, (o) => 1 - Math.min(Math.abs(o), 1) * 0.45);

  return (
    <li className="carousel-item shrink-0 snap-center snap-always [perspective:900px]">
      <motion.button
        type="button"
        onClick={onSelect}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && onFocus()}
        aria-label={`Ver ${product.name}`}
        style={{ x, rotateY, rotate, scale, y, opacity }}
        className="block w-full cursor-pointer"
      >
        <span data-source={sourceId} className="relative block aspect-square w-full">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 768px) 40vw, 80vw"
            draggable={false}
            className="object-contain drop-shadow-[0_22px_18px_rgba(0,0,0,0.28)]"
          />
        </span>
      </motion.button>
    </li>
  );
}
