import { groups } from "@/data/catalog";

export type SectionMeta = { id: string; label: string; theme: "dark" | "light" };

/** Orden vertical de la experiencia. */
export const sections: SectionMeta[] = [
  { id: "inicio", label: "Inicio", theme: "dark" },
  { id: "indumentaria", label: "Indumentaria", theme: "light" },
  ...groups.map((g): SectionMeta => ({
    id: g.id,
    label: g.label,
    theme: g.categories.some((c) => c.products.length) ? "light" : "dark",
  })),
  { id: "perfumeria", label: "Perfumería", theme: "light" },
];
