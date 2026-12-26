"use client";

import { createContext, useContext } from "react";
import type { Product } from "@/data/catalog";

export type ViewerRequest = {
  items: Product[];
  index: number;
  /** Prefijo de los elementos `data-source` desde los que "sale" la imagen. */
  scope: string;
  variant: "clothing" | "perfume";
};

type Shell = { openViewer: (request: ViewerRequest) => void };

export const ShellContext = createContext<Shell | null>(null);

export function useShell() {
  const value = useContext(ShellContext);
  if (!value) throw new Error("useShell requiere <Shell>");
  return value;
}
