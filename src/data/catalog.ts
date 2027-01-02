/**
 * Única fuente de verdad de productos y rutas de imágenes.
 * Los componentes nunca escriben rutas a mano.
 *
 * `name` es un identificador neutro (categoría + número de archivo). Precio,
 * talles y medidas salen de `commerce.ts` (por ahora, datos de ejemplo).
 */
import { OFFERS, SIZE_GUIDES, type SizeGuide } from "./commerce";

/** Orden de la galería: frente, reverso, puesta y, si hiciera falta, detalle. */
const VIEWS = ["front", "back", "worn", "detail"] as const;
export type View = (typeof VIEWS)[number];
export type Photo = { view: View; src: string };

/** Área visible dentro de un PNG de 1024×1024: [x0, y0, x1, y1]. */
export type ContentBox = [number, number, number, number];
/** Un color del producto, con sus propias fotos. */
export type ColorVariant = { id: string; label: string; photos: Photo[] };

export type Product = {
  id: string;
  name: string;
  category: string;
  /** Foto principal (la de la tarjeta). */
  image: string;
  /** Todas las fotos reales, en orden. Siempre empieza por `image`. */
  photos: Photo[];
  /** Solo si hay dos colores o más. El primero es el que se muestra al entrar. */
  colors?: ColorVariant[];
  contentBox?: ContentBox;
  brand?: string;
  /** En pesos argentinos. */
  price?: number;
  sizes?: string[];
  sizeGuide?: SizeGuide;
  description?: string;
};

export type Perfume = Product & {
  contentBox: ContentBox;
  /** Ajuste de altura relativa entre frascos. */
  scale: number;
};

/** Las categorías sin productos no se muestran en el sitio. */
export type Category = { id: string; label: string; products: Product[] };
export type Group = { id: string; label: string; categories: Category[] };

const BASE = "/images";
const CLOTHING = `${BASE}/Indumentaria`;

/**
 * Fotos de cada producto cuando hay más de una (o cuando no siguen el nombre
 * `id.png`). `folder` es una subcarpeta de la categoría. El orden de la galería
 * es siempre frente, reverso, puesta y detalle.
 *
 * Con `colors`, cada color tiene su subcarpeta (dentro de `folder`) con los
 * mismos nombres de archivo.
 */
type PhotoSet = {
  folder?: string;
  colors?: { id: string; label: string; folder: string }[];
  contentBox?: ContentBox;
} & Partial<Record<View, string>>;

const photoSets: Record<string, PhotoSet> = {
  "remera-1": {
    folder: "remera 1",
    front: "remera-1-frente.png",
    back: "remera-1-detras.png",
    worn: "remera-1-modelo.png",
    colors: [
      { id: "oscuro", label: "Oscuro", folder: "color-oscuro" },
      { id: "claro", label: "Claro", folder: "color-claro" },
    ],
    contentBox: [61, 176, 964, 886],
  },
};

function photosFor(id: string, categoryFolder: string, colorFolder?: string): Photo[] {
  const set = photoSets[id] ?? {};
  const folder = [categoryFolder, set.folder, colorFolder ?? set.colors?.[0].folder]
    .filter(Boolean)
    .join("/");
  return VIEWS.flatMap<Photo>((view) => {
    const file = set[view] ?? (view === "front" ? `${id}.png` : undefined);
    return file ? [{ view, src: `${folder}/${file}` }] : [];
  });
}

function series(
  id: string,
  label: string,
  singular: string,
  folder: string,
  file: string,
  count: number,
): Category {
  return {
    id,
    label,
    products: Array.from({ length: count }, (_, i) => {
      const productId = `${file}-${i + 1}`;
      const photos = photosFor(productId, `${CLOTHING}/${folder}`);
      return {
        id: productId,
        name: `${singular} ${String(i + 1).padStart(2, "0")}`,
        category: label,
        image: photos[0].src,
        photos,
        colors: photoSets[productId]?.colors?.map(({ id: color, label: colorLabel, folder: sub }) => ({
          id: color,
          label: colorLabel,
          photos: photosFor(productId, `${CLOTHING}/${folder}`, sub),
        })),
        contentBox: photoSets[productId]?.contentBox,
        ...OFFERS[productId],
        sizeGuide: SIZE_GUIDES[id],
      };
    }),
  };
}

const soon = (id: string, label: string): Category => ({ id, label, products: [] });

export const groups: Group[] = [
  {
    id: "parte-superior",
    label: "Parte superior",
    categories: [
      series("remeras", "Remeras oversize", "Remera oversize", "Parte superior/Remeras oversize", "remera", 3),
      series("camisas", "Camisas", "Camisa", "Parte superior/Camisas", "camisa", 3),
      series("buzos", "Buzos", "Buzo", "Parte superior/Buzos", "buzo", 3),
      soon("chombas", "Chombas"),
      soon("sueteres", "Suéteres"),
    ],
  },
  {
    id: "parte-inferior",
    label: "Parte inferior",
    categories: [
      series("bermudas", "Bermudas baggy", "Bermuda baggy", "Parte inferior/Bermudas baggy", "bermuda", 3),
      series("pantalones-baggy", "Pantalones baggy", "Pantalón baggy", "Parte inferior/Pantalones baggy", "pantalon-baggy", 3),
      soon("pantalones-mom", "Pantalones mom"),
      soon("jogging", "Jogging baggy con frisa"),
      soon("shorts", "Shorts"),
    ],
  },
  {
    id: "abrigos",
    label: "Abrigos",
    categories: [series("camperas", "Camperas", "Campera", "Camperas", "campera", 3)],
  },
  {
    id: "calzado",
    label: "Calzado",
    categories: [series("zapatillas", "Zapatillas", "Zapatilla", "Zapatillas", "zapatilla", 4)],
  },
  {
    id: "accesorios",
    label: "Accesorios",
    categories: [
      soon("gorras", "Gorras"),
      soon("pilusos", "Pilusos"),
      soon("boinas", "Boinas"),
      soon("bandoleras", "Bandoleras"),
    ],
  },
];

/** Categorías que se publican: solo las que ya tienen productos. */
export const categories: Category[] = groups
  .flatMap((g) => g.categories)
  .filter((c) => c.products.length > 0);

const perfume = (
  n: number,
  contentBox: Perfume["contentBox"],
  scale = 1,
  extra: Partial<Product> = {},
): Perfume => {
  const photos = photosFor(`perfume-${n}`, `${BASE}/Perfumes`);
  return {
  id: `perfume-${n}`,
  name: `Perfume ${String(n).padStart(2, "0")}`,
  category: "Perfumería",
  image: photos[0].src,
  photos,
  contentBox,
  scale,
  ...extra,
  };
};

export const perfumes: Perfume[] = [
  perfume(1, [150, 66, 866, 934]),
  perfume(2, [323, 82, 704, 951], 1.08),
  perfume(3, [205, 100, 800, 922], 0.98),
  perfume(4, [279, 92, 769, 937]),
  perfume(5, [201, 70, 827, 960]),
  // Marca y nombre leídos de la etiqueta visible en la propia imagen.
  perfume(6, [51, 117, 973, 915], 0.86, {
    brand: "Versace",
    name: "Crystal Emerald",
    description: "Eau de Parfum",
  }),
  perfume(7, [206, 37, 809, 985], 1.08),
  perfume(8, [250, 91, 782, 949]),
];

/** Identifica la foto de una tarjeta: de ahí sale y ahí vuelve el detalle. */
export function photoSource(section: string, productId: string, colorId?: string) {
  return [section, productId, colorId].filter(Boolean).join(":");
}
