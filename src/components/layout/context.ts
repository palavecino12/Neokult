"use client";

import { createContext, useContext } from "react";
import type { Product } from "@/data/catalog";

export type Section = "clothing" | "perfume";

/** Indumentaria es clara; perfumes usa la misma paleta invertida (globals.css). */
export const THEME: Record<Section, string> = { clothing: "theme-light", perfume: "theme-dark" };

export type ViewerRequest = {
  product: Product;
  /** Color de la tarjeta que se abrió, si el producto tiene varios. */
  colorId?: string;
  /** Elemento `data-source` desde el que "sale" la imagen. */
  source: string;
  variant: Section;
};

type Shell = {
  openViewer: (request: ViewerRequest) => void;
  /** Cambia de sección con el estallido de la estrella. */
  enterSection: (href: string, event: React.MouseEvent, replace?: boolean) => void;
};

export const ShellContext = createContext<Shell | null>(null);

export function useShell() {
  const value = useContext(ShellContext);
  if (!value) throw new Error("useShell requiere <Shell>");
  return value;
}
