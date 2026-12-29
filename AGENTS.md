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

Web de presentación de NEOKULT (indumentaria urbana y perfumes). Prioridad absoluta: **mobile**. Navegación: inicio (presentación de marca) → Indumentaria / Perfumería → producto. La marca se siente propia y mínima: pocos elementos, cada uno con intención.

## Alcance actual

Solo frontend. **No** hay carrito, checkout, pagos, backend, base de datos, autenticación ni panel. No agregarlos sin pedido explícito.

**No inventar** nombres comerciales, marcas, materiales ni descripciones. Precios, talles y medidas de indumentaria son **datos de ejemplo** (pedidos para completar el diseño): viven solo en `src/data/commerce.ts` y la interfaz los avisa mientras `IS_EXAMPLE_DATA` sea `true`.

## Stack

- Next.js 16 (App Router, página única estática), React 19, TypeScript estricto
- Tailwind CSS 4 (vía `@tailwindcss/turbopack`, ver `next.config.ts`)
- Motion (`motion/react`)
- `next/image` (AVIF/WebP bajo demanda)
- Fuentes autoalojadas: `@fontsource/saira-extra-condensed` (titular de fondo de Indumentaria), `@fontsource/barlow-condensed` (títulos) y `@fontsource-variable/jost` (texto). No se usa Google Fonts.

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
src/data/                 catalog.ts (productos y fotos), commerce.ts (precios, talles,
                          medidas), store.ts (local y modelos), format.ts
src/fonts/neokult.woff2   tipografía de marca (generada)
scripts/                  build-brand-font.py y neokult-glyphs.json
src/components/
  brand/                  Logo (Wordmark, SplitWordmark, Emblem), Star, DoorFrame, Arch, paths.ts
  layout/                 Shell, Header, StarVeil, sections.ts, context.ts
  screens/                Home, Clothing, Perfumery, SectionShell
  product/                ProductObject, ProductView, Stage, Gallery, SizePicker
  store/                  ClothingIntro, StoreInfo
  ui/                     Tilt (inclinación con mouse)
  motion.ts               curva de animación compartida
public/images/            Indumentaria/…, Perfumes/…
```

## Tipografía de marca

`font-brand` ("Neokult Display") tiene **solo N E O K U L T y espacio** (mayúsculas; las minúsculas usan el mismo glifo). Cualquier otra letra cae en Barlow Condensed: no usarla en textos generales. El titular de fondo de Indumentaria (`.intro-title`) usa Saira Extra Condensed en peso 900. Para editar o sumar letras: `scripts/neokult-glyphs.json` (CAP 700, UPM 1000, hueco en sentido contrario al exterior; E, O, U y T tienen overshoot fuera de 0..700) y `python3 scripts/build-brand-font.py` (requiere `fonttools` y `brotli`). Los SVG del wordmark usan `viewBox` de alto 730 con la base en `y=716` para que ese overshoot no se recorte.

## Convenciones de código

- Componentes en `PascalCase.tsx` con exportación nombrada; datos y utilidades en `camelCase.ts`.
- Alias `@/` → `src/`. Identificadores en inglés; textos visibles (voseo rioplatense) y comentarios en español.
- Estilos con utilidades Tailwind; `globals.css` solo para lo que Tailwind no expresa bien (container queries, keyframes, LED, sombras).
- Variante propia `short:` = celular en horizontal.

## Imágenes

- Originales sin modificar en `public/images/`, respetando las carpetas (con espacios y mayúsculas).
- Las rutas se declaran **solo** en `catalog.ts` y `store.ts`.
- Foto principal: `tipo-N.png`, PNG cuadrado 1024×1024 con transparencia.
- Usar siempre `next/image` con `fill` + `sizes` dentro de una caja de proporción fija.

### Sumar fotos a un producto

1. Copiar los archivos en la carpeta de la categoría (o en una subcarpeta).
2. Declararlos en `photoSets` de `catalog.ts`, como `"remera-1"`:
   `{ folder: "remera 1", front, back, worn, detail }` (todo opcional).

El orden (frente, reverso, puesta, detalle) y las miniaturas son automáticos. La foto puesta se apoya abajo. Nunca reutilizar fotos de otro producto.

### Agregar una prenda o perfume

- Prenda: copiar el PNG, subir el `count` en `series(...)` y cargar precio y talles en `commerce.ts`. Las categorías `soon(...)` no se muestran.
- Perfume: copiar el PNG y agregar `perfume(n, tint, contentBox, scale)`; `tint` es el color dominante del frasco y `contentBox` el área no transparente `[x0, y0, x1, y1]`.

## Identidad visual

- Portada y perfumes sobre negro; **indumentaria sobre gris claro** (`.theme-light`), para diferenciarlas. El header siempre negro.
- Nombre: texto con la tipografía propia, nunca imagen.
- **Botones** (`.frame-btn` + `<DoorFrame />`): todos usan el marco de lados curvos del header. Lleno = principal o elegido; `outlined` = disponible. Toman `--ink`/`--paper`.
- **Arco** (`<Arch />`): el trazo del header, reutilizado como divisor en las tarjetas y el detalle, y como borde superior del local.
- **Indumentaria**: placa gris de lados curvos; nombre chico y precio grande bajo el arco, alineados a la izquierda. El detalle (`Stage`) es un estudio claro: estrella gigante, categoría apenas marcada, loma con el trazo del header y la prenda flotando sobre su sombra.
- **Perfumes**: voz propia: tipografía fina (Jost), nichos en arco iluminados con el color de cada frasco (`tint` en `catalog.ts`) y reflejo.
- **Local**: siempre negro. Los colores de tarjeta se repiten en `SURFACE` de `ProductView`.
- La estrella señala el modelo activo y es la transición desde la portada.

## Navegación

| Ruta | Pantalla |
|---|---|
| `/` | Portada; debajo, el local |
| `/indumentaria` | Portada con modelos (`ClothingIntro`), catálogo con filtro y local al pie |
| `/perfumeria` | Perfumes y local al pie |

- El scroll vertical es el del documento. No interceptar gestos.
- Header (no en la portada): emblema (o Volver) y **un** botón con la sección a la que se puede ir; usa el mismo `enterSection` que las puertas del inicio.
- Las rutas viejas por categoría redirigen a `/indumentaria`.

## Detalle de producto

- `openViewer({ product, source, variant })`. La foto viaja desde `data-source` y vuelve al cerrar.
- La tarjeta (`data-card`) se expande hasta la pantalla y cambia de color.
- Galería con swipe nativo, miniaturas y acercamiento al tocar; precio, talles y tabla al lado o debajo.
- Abrir agrega una entrada al historial: "Volver", el atrás del celular y Escape cierran.

## Animaciones y rendimiento

- Solo `transform` y `opacity`, sin rebotes. Sin JS durante los gestos táctiles.
- La inclinación (`Tilt`) es solo con mouse; la profundidad al hacer scroll usa `animation-timeline`.
- Sin `blur`, `backdrop-filter`, WebGL ni `drop-shadow`. Las máscaras CSS, solo en gradientes simples (reflejo y arcos).
- Respetar `prefers-reduced-motion` (CSS y `useReducedMotion`).

## Responsive

Base mobile. El detalle pasa a dos columnas en `lg` y `short`; las grillas suman columnas en `md`/`lg`; `short` es celular acostado.

## Verificación antes de entregar

`npm run lint`, `npm run build` y revisión en 320×568, 360×560, 390×844, 430×932, 844×390 y 1440×810: sin desborde horizontal, scroll vertical, swipe de la galería, apertura/cierre y consola limpia. Falta probar en dispositivos físicos.

## Recursos faltantes

Fotos de reverso y puestas (solo `remera-1` las tiene). Categorías sin imágenes: chombas, suéteres, pantalones mom, jogging baggy con frisa, shorts, gorras, pilusos, boinas, bandoleras. Sin datos reales: nombres, precios, talles, medidas, descripciones (y marcas, salvo el perfume 6).
