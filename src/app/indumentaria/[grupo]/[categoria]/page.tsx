import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryScreen } from "@/components/screens/CategoryScreen";
import { catalog } from "@/data/catalog";

type Props = PageProps<"/indumentaria/[grupo]/[categoria]">;

// Solo existen las categorías con productos; el resto es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.flatMap((g) => g.categories.map((c) => ({ grupo: g.id, categoria: c.id })));
}

const find = (grupo: string, categoria: string) =>
  catalog.find((g) => g.id === grupo)?.categories.find((c) => c.id === categoria);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { grupo, categoria } = await params;
  return { title: `${find(grupo, categoria)?.label} — NEOKULT` };
}

export default async function Page({ params }: Props) {
  const { grupo, categoria } = await params;
  if (!find(grupo, categoria)) notFound();
  // La key reinicia el carrusel al cambiar de categoría.
  return <CategoryScreen key={categoria} groupId={grupo} categoryId={categoria} />;
}
