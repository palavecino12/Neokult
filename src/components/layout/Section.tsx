"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useExperience } from "./context";

type Props = {
  id: string;
  label: string;
  className?: string;
  /** El contenido se monta recién cuando la sección está a una pantalla. */
  children: (state: { near: boolean; active: boolean }) => ReactNode;
};

export function Section({ id, label, className = "", children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollerRef, activeId } = useExperience();
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { root: scrollerRef.current, rootMargin: "100% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [scrollerRef]);

  const active = activeId === id;

  return (
    <section
      ref={ref}
      id={id}
      aria-label={label}
      data-active={active}
      className={`relative h-full w-full snap-start snap-always overflow-hidden ${className}`}
    >
      {children({ near, active })}
    </section>
  );
}
