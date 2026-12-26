import { catalog, categoryHref } from "@/data/catalog";

export type Crumb = { label: string; href: string };

/** Camino desde el inicio hasta la pantalla actual. */
export function crumbsFor(pathname: string): Crumb[] {
  const crumbs: Crumb[] = [{ label: "Inicio", href: "/" }];
  const [section, groupId, categoryId] = pathname.split("/").filter(Boolean);

  if (section === "perfumeria") crumbs.push({ label: "Perfumería", href: "/perfumeria" });
  if (section !== "indumentaria") return crumbs;

  const group = catalog.find((g) => g.id === groupId);
  const category = group?.categories.find((c) => c.id === categoryId);
  // Ruta inexistente (404): solo "Inicio", igual que en el prerender del servidor.
  if (groupId && !category) return crumbs;

  crumbs.push({ label: "Indumentaria", href: "/indumentaria" });
  if (group && category) {
    // El grupo lleva a su primera categoría.
    crumbs.push({ label: group.label, href: categoryHref(group.id, group.categories[0].id) });
    crumbs.push({ label: category.label, href: pathname });
  }
  return crumbs;
}

/** A dónde lleva "volver": un nivel más arriba (las categorías son hermanas). */
export function parentOf(pathname: string) {
  return pathname.split("/").filter(Boolean).length > 1 ? "/indumentaria" : "/";
}
