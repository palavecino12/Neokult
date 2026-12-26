import { groups } from "@/data/catalog";

export type SectionMeta = { id: string; label: string };

/** Orden vertical de la experiencia. */
export const sections: SectionMeta[] = [
  { id: "inicio", label: "Inicio" },
  { id: "indumentaria", label: "Indumentaria" },
  ...groups.map((g) => ({ id: g.id, label: g.label })),
  { id: "perfumeria", label: "Perfumería" },
];
