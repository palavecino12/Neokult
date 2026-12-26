"use client";

import { createContext, useContext, type RefObject } from "react";
import type { Product } from "@/data/catalog";

export type ViewerRequest = {
  items: Product[];
  index: number;
  /** Prefijo de los elementos `data-source` desde los que "sale" la imagen. */
  scope: string;
  variant: "clothing" | "perfume";
};

type Experience = {
  scrollerRef: RefObject<HTMLElement | null>;
  activeId: string;
  goTo: (sectionId: string) => void;
  openViewer: (request: ViewerRequest) => void;
};

export const ExperienceContext = createContext<Experience | null>(null);

export function useExperience() {
  const value = useContext(ExperienceContext);
  if (!value) throw new Error("useExperience requiere <Experience>");
  return value;
}
