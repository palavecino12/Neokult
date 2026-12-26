<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# NEOKULT — guía del proyecto

## Objetivo

Web de presentación de NEOKULT (indumentaria urbana y perfumes). Prioridad absoluta: **mobile**. Navegación por pantallas: inicio → Indumentaria / Perfumería → categoría → producto.

## Alcance actual

Solo frontend. **No** hay carrito, checkout, pagos, backend, base de datos, autenticación ni panel. No agregarlos sin pedido explícito.

**No inventar** nombres comerciales, precios, marcas, talles ni descripciones. Lo que no existe no se muestra.

## Stack

- Next.js 16 (App Router, página única estática), React 19, TypeScript estricto
- Tailwind CSS 4 (vía `@tailwindcss/turbopack`, ver `next.config.ts`)
- Motion (`motion/react`)
- `next/image` (AVIF/WebP bajo demanda)
- Fuentes autoalojadas: `@fontsource/barlow-condensed` (títulos) y `@fontsource-variable/jost` (texto). No se usa Google Fonts.

## Comandos

```bash
npm run dev      # desarrollo
npm run lint     # ESLint
npm run build    # build de producción (incluye chequeo de tipos)
npm start        # sirve el build
```

`npx tsc --noEmit` requiere haber corrido antes `build` o `dev` (genera el tipo `LayoutProps`). No hay tests automatizados.

## Estructura

```
src/app/                  layout (Shell), rutas, globals.css, icon.svg
src/data/catalog.ts       productos, rutas de imágenes, geometría de la estantería
src/fonts/neokult.woff2   tipografía de marca (generada)
scripts/                  build-brand-font.py y neokult-glyphs.json
src/components/
  brand/                  Logo (Wordmark, Emblem), Star, Tape, paths.ts (emblema)
  layout/                 Shell, Header, Screen, crumbs.ts, context.ts
  screens/                Home, ClothingMenu, CategoryScreen, Perfumery
  carousel/               ProductCarousel
  viewer/                 ProductViewer (detalle a pantalla completa)
public/images/            Indumentaria/…, Perfumes/…
```

## Tipografía de marca

`font-brand` ("Neokult Display") tiene **solo N E O K U L T y espacio** (mayúsculas; las minúsculas usan el mismo glifo). Cualquier otra letra cae en Barlow Condensed: no usarla en textos generales. Para editar o sumar letras: `scripts/neokult-glyphs.json` (CAP 700, UPM 1000, hueco en sentido contrario al exterior) y `python3 scripts/build-brand-font.py` (requiere `fonttools` y `brotli`).

## Convenciones de código

- Componentes en `PascalCase.tsx` con exportación nombrada; datos y utilidades en `camelCase.ts`.
- Alias `@/` → `src/`. Identificadores en inglés; textos visibles (voseo rioplatense) y comentarios en español.
- Estilos con utilidades Tailwind; `globals.css` solo para lo que Tailwind no expresa bien (container queries, keyframes, LED, sombras).
- Variante propia `short:` = celular en horizontal.

## Imágenes

- Originales PNG/JPEG sin modificar en `public/images/`, respetando las carpetas originales (con espacios y mayúsculas).
- Las rutas se declaran **solo** en `catalog.ts`.
- Archivos: `tipo-N.png` (`remera-1.png`, `perfume-3.png`). Prendas y perfumes: PNG cuadrado 1024×1024 con transparencia.
- Usar siempre `next/image` con `fill` + `sizes` dentro de una caja de proporción fija (evita CLS).

### Agregar una prenda

1. Copiar el PNG a la carpeta de su categoría con el número siguiente.
2. Subir el `count` en la llamada `series(...)`.

Las categorías declaradas con `soon(...)` **no se muestran** (ni el grupo si queda vacío). No agregar carteles de "Próximamente". Al reemplazar `soon` por `series`, aparecen solas la ruta, el menú y las pestañas.

### Agregar un perfume

1. PNG en `public/images/Perfumes/`.
2. Agregar `perfume(n, contentBox, shelfScale)`; `contentBox` es el área no transparente `[x0, y0, x1, y1]` (con Pillow: `im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox()`).
3. Ubicar su índice en `shelf.rows` (máximo 2 por estante; los 5 estantes ya están ocupados).

### Datos opcionales

`brand`, `price`, `sizes`, `description` aparecen en el detalle cuando se completan. Para prendas, extender `series` o sobrescribir el producto. El único perfume con marca es el 6 (Versace Crystal Emerald, Eau de Parfum), leído de su etiqueta.

## Identidad visual

La marca es **blanco y negro puros** e invasiva; el color lo aportan solo los productos (y la luz LED cálida de la estantería).

- Nombre: se escribe como texto con la tipografía propia (`Wordmark` o `font-brand`), nunca como imagen.
- Emblema: vector en `brand/paths.ts` (`Emblem`, `Orbit`, `EmblemStar`).
- Portada: estrella en su órbita arriba y NEOKULT a todo el ancho. El modelo es fondo secundario, en blanco y negro y atenuado; no devolverle protagonismo.
- `Tape`: cinta "NEOKULT ✦ STREETWEAR", recurso repetido en las secciones.
- Emblema o wordmark gigantes en baja opacidad detrás de productos, nunca encima.
- Secciones de ropa: bloque negro con título `font-black` + fondo blanco para las prendas.
- Bordes rectos en botones (sin píldoras ni círculos).
- Frase "Indumentaria streetwear" es la del logo; no sumar eslóganes sin aprobación.

## Navegación

| Ruta | Pantalla |
|---|---|
| `/` | Inicio: marca y dos entradas |
| `/indumentaria` | Menú de grupos |
| `/indumentaria/[grupo]/[categoria]` | Carrusel (estáticas; `dynamicParams = false`) |
| `/perfumeria` | Estantería |

- Cada ruta es una `Screen` de `h-dvh` **sin scroll vertical**. No volver al scroll continuo entre secciones.
- El header es fijo y siempre visible (también sobre el detalle): botón volver, migas (`layout/crumbs.ts`) y emblema al inicio. Toda pantalla nueva debe sumar su miga.
- "Volver" sube un nivel. Las pestañas de categoría usan `replace`.
- Carruseles: scroll horizontal nativo con `snap-x`. No fijar `touch-action`.

## Detalle de producto

- `openViewer({ items, index, scope, variant })`.
- La imagen "vuela" desde el elemento `data-source="scope:id"` (FLIP con `animate` de Motion) y vuelve al cerrar; el carrusel queda en el último producto visto. El origen debe ser una caja cuadrada, igual que el destino.
- Abrir agrega una entrada al historial: el volver del header, el "atrás" del celular y Escape cierran (`history.back()`). El nombre del producto aparece como última miga.
- El fondo queda `inert` mientras está abierto.

## Animaciones

- Solo `transform` y `opacity`. Duraciones de 0,25–0,9 s, sin rebotes.
- Carrusel 3D: valores derivados del scroll con `useScroll`/`useTransform` (sin re-render por frame).
- Animaciones continuas (CSS) livianas; solo está montada la pantalla actual.
- `prefers-reduced-motion`: `MotionConfig reducedMotion="user"`, `useReducedMotion` en carrusel y visor, y reglas en `globals.css`.

## Rendimiento

- Cada ruta carga solo sus imágenes.
- Solo la foto de portada usa `preload` + `fetchPriority="high"`.
- El visor carga el producto actual y sus dos vecinos.
- Sin `blur`/`backdrop-filter`, sin WebGL.

## Responsive

- Base mobile; `md` (≥768) carruseles más anchos y flechas; `lg` (≥1024) composiciones en columnas; `short` horizontal.
- Productos dimensionados con container queries (`cqw`/`cqh`) para entrar en cualquier alto.

## Verificación antes de entregar

`npm run lint`, `npm run build` y revisión manual en 360×560, 390×740, 844×390, 768×1024 y 1440×810: navegación y volver entre pantallas, swipe de carruseles, apertura/cierre del detalle, consola sin errores. Falta probar en dispositivos físicos (especialmente Safari iOS).

## Recursos faltantes

Sin imágenes (ocultos hasta tenerlas): chombas, suéteres, pantalones mom, jogging baggy con frisa, shorts, gorras, pilusos, boinas, bandoleras. Sin datos: nombres, precios, talles, descripciones (y marcas, salvo el perfume 6).
