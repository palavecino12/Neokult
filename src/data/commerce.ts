/**
 * DATOS DE EJEMPLO (ficticios). Precios, talles y medidas para completar el diseño.
 * Para cargar los reales alcanza con editar este archivo y poner
 * `IS_EXAMPLE_DATA = false` (se oculta el aviso de la interfaz).
 */
export const IS_EXAMPLE_DATA = true;

export type SizeGuide = {
  /** Encabezados de las medidas, en centímetros. */
  columns: string[];
  /** Una fila por talle, en el mismo orden que `columns`. */
  rows: Record<string, number[]>;
};

type Offer = { price: number; sizes: string[] };

const LETTERS = ["S", "M", "L", "XL"];
const SHOES = ["39", "40", "41", "42", "43"];

/** Precio en pesos argentinos y talles disponibles, por id de producto. */
export const OFFERS: Record<string, Offer> = {
  "remera-1": { price: 34900, sizes: LETTERS },
  "remera-2": { price: 29900, sizes: LETTERS },
  "remera-3": { price: 28500, sizes: ["M", "L", "XL"] },
  "camisa-1": { price: 39900, sizes: LETTERS },
  "camisa-2": { price: 42000, sizes: ["S", "M", "L"] },
  "camisa-3": { price: 41000, sizes: LETTERS },
  "buzo-1": { price: 68000, sizes: LETTERS },
  "buzo-2": { price: 79900, sizes: ["M", "L", "XL"] },
  "buzo-3": { price: 75000, sizes: LETTERS },
  "bermuda-1": { price: 48000, sizes: LETTERS },
  "bermuda-2": { price: 55000, sizes: ["S", "M", "L"] },
  "bermuda-3": { price: 52000, sizes: LETTERS },
  "pantalon-baggy-1": { price: 62000, sizes: LETTERS },
  "pantalon-baggy-2": { price: 64000, sizes: LETTERS },
  "pantalon-baggy-3": { price: 59900, sizes: ["M", "L", "XL"] },
  "campera-1": { price: 119000, sizes: LETTERS },
  "campera-2": { price: 98000, sizes: ["S", "M", "L"] },
  "campera-3": { price: 109000, sizes: LETTERS },
  "zapatilla-1": { price: 125000, sizes: SHOES },
  "zapatilla-2": { price: 118000, sizes: SHOES },
  "zapatilla-3": { price: 132000, sizes: SHOES },
  "zapatilla-4": { price: 139000, sizes: SHOES },
};

const guide = (columns: string[], ...rows: number[][]): SizeGuide => ({
  columns,
  rows: Object.fromEntries(LETTERS.map((size, i) => [size, rows[i]])),
});

/** Tabla de medidas por id de categoría. */
export const SIZE_GUIDES: Record<string, SizeGuide> = {
  remeras: guide(["Ancho", "Largo", "Manga"], [56, 70, 23], [59, 72, 24], [62, 74, 25], [65, 76, 26]),
  camisas: guide(["Ancho", "Largo", "Manga"], [57, 68, 24], [60, 70, 25], [63, 72, 26], [66, 74, 27]),
  buzos: guide(["Ancho", "Largo", "Manga"], [60, 66, 60], [63, 68, 61], [66, 70, 62], [69, 72, 63]),
  camperas: guide(["Ancho", "Largo", "Manga"], [60, 65, 61], [63, 67, 62], [66, 69, 63], [69, 71, 64]),
  bermudas: guide(["Cintura", "Largo", "Botamanga"], [76, 58, 25], [80, 60, 26], [84, 62, 27], [88, 64, 28]),
  "pantalones-baggy": guide(["Cintura", "Largo", "Botamanga"], [76, 102, 21], [80, 104, 22], [84, 106, 23], [88, 108, 24]),
  zapatillas: {
    columns: ["Largo del pie"],
    rows: { "39": [25], "40": [25.5], "41": [26.5], "42": [27], "43": [28] },
  },
};
