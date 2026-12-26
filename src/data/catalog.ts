/**
 * Única fuente de verdad de productos y rutas de imágenes.
 * Los componentes nunca escriben rutas a mano.
 *
 * `name` es un identificador neutro (categoría + número de archivo). Precio,
 * talles, marca y descripción quedan sin definir hasta que existan datos reales:
 * la interfaz oculta lo que falta.
 */
export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  brand?: string;
  price?: string;
  sizes?: string[];
  description?: string;
};

export type Perfume = Product & {
  /** Área visible dentro del PNG de 1024×1024: [x0, y0, x1, y1]. */
  contentBox: [number, number, number, number];
  /** Ajuste de altura relativa sobre la estantería. */
  shelfScale: number;
};

/** Las categorías sin productos no se muestran en el sitio. */
export type Category = { id: string; label: string; products: Product[] };
export type Group = { id: string; label: string; categories: Category[] };

const BASE = "/images";
const CLOTHING = `${BASE}/Indumentaria`;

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
    products: Array.from({ length: count }, (_, i) => ({
      id: `${file}-${i + 1}`,
      name: `${singular} ${String(i + 1).padStart(2, "0")}`,
      category: label,
      image: `${CLOTHING}/${folder}/${file}-${i + 1}.png`,
    })),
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

/** Grupos y categorías que se publican: solo los que ya tienen productos. */
export const catalog: Group[] = groups
  .map((g) => ({ ...g, categories: g.categories.filter((c) => c.products.length > 0) }))
  .filter((g) => g.categories.length > 0);

export const categoryHref = (groupId: string, categoryId: string) =>
  `/indumentaria/${groupId}/${categoryId}`;

export const findProduct = (id: string) =>
  groups.flatMap((g) => g.categories.flatMap((c) => c.products)).find((p) => p.id === id);

export const models = {
  /** Modelo 2: protagonista de la portada. */
  hero: {
    src: `${CLOTHING}/modelos/modelo-2.png`,
    width: 672,
    height: 1479,
    alt: "Modelo de NEOKULT con campera estampada, pantalón ancho verde y un ramo de flores",
  },
};

/** Prenda del catálogo que coincide visualmente con la que viste el modelo 2. */
export const heroLookId = "campera-2";

const perfume = (
  n: number,
  contentBox: Perfume["contentBox"],
  shelfScale = 1,
  extra: Partial<Product> = {},
): Perfume => ({
  id: `perfume-${n}`,
  name: `Perfume ${String(n).padStart(2, "0")}`,
  category: "Perfumería",
  image: `${BASE}/Perfumes/perfume-${n}.png`,
  contentBox,
  shelfScale,
  ...extra,
});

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

/**
 * Geometría de estanteria.jpeg (767×1312). `floor` es la línea donde apoyan
 * los frascos y `top` el borde inferior del estante de arriba (luz LED).
 * `items` son índices de `perfumes`, en orden de recorrido.
 */
export const shelf = {
  image: `${BASE}/Perfumes/estanteria.jpeg`,
  width: 767,
  height: 1312,
  rows: [
    { top: 38, floor: 258, items: [0, 1] },
    { top: 292, floor: 515, items: [2] },
    { top: 546, floor: 764, items: [3, 4] },
    { top: 800, floor: 1010, items: [5] },
    { top: 1056, floor: 1250, items: [6, 7] },
  ],
};
