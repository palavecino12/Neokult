"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  max?: number;
  /** `span` para usarlo dentro de un botón. */
  as?: "div" | "span";
};

/**
 * Inclina el contenido hacia el cursor. Escribe variables CSS directamente (sin
 * renders). Solo con mouse; el táctil y `reduced-motion` quedan quietos (CSS).
 */
export function Tilt({ children, className = "", max = 10, as: Tag = "span" }: Props) {
  const ref = useRef<HTMLElement>(null);

  const move = (event: PointerEvent) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
  };

  const reset = () => {
    ref.current?.style.removeProperty("--rx");
    ref.current?.style.removeProperty("--ry");
  };

  return (
    <Tag
      ref={ref as React.Ref<never>}
      onPointerMove={move} onPointerLeave={reset} className={`tilt block ${className}`}>
      <Tag className="tilt-body block size-full">{children}</Tag>
    </Tag>
  );
}
