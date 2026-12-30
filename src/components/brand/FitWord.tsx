"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

/** Alto de las mayúsculas de Saira Extra Condensed 900 (en un cuerpo de 1000), más aire. */
const CAP = 712;

/**
 * Una palabra que ocupa todo el ancho disponible. Mide el texto y lo estira con
 * el `viewBox` del SVG; el alto lo limita `.fit-word` (globals.css).
 */
export function FitWord({ word }: { word: string }) {
  const text = useRef<SVGTextElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    let mounted = true;
    const measure = () => mounted && text.current && setWidth(text.current.getComputedTextLength());
    measure();
    // Si la fuente llega después, se vuelve a medir.
    document.fonts.ready.then(measure);
    return () => {
      mounted = false;
    };
  }, [word]);

  return (
    <svg
      aria-hidden
      // Antes de medir, un ancho realista: con uno mínimo la escala se dispara y la medida sale mal.
      viewBox={`0 0 ${width || 3000} ${CAP}`}
      preserveAspectRatio="none"
      className="fit-word"
      style={{ "--ratio": CAP / (width || 3000), visibility: width ? undefined : "hidden" } as CSSProperties}
    >
      <text ref={text} x="0" y="700" fontSize="1000">
        {word.toUpperCase()}
      </text>
    </svg>
  );
}
