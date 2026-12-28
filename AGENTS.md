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
src/data/catalog.ts       productos, fotos y categorías
src/fonts/neokult.woff2   tipografía de marca (generada)
scripts/                  build-brand-font.py y neokult-glyphs.json
src/components/
  brand/                  Logo (Wordmark, SplitWordmark, Emblem), Star, paths.ts
  layout/                 Shell, Header, StarVeil, sections.ts, context.ts
  screens/                Home, Clothing, Perfumery, SectionShell
  product/                ProductCard, ProductView, Gallery
  motion.ts               curva de animación compartida
public/images/            Indumentaria/…, Perfumes/…
```

## Tipografía de marca

`font-brand` ("Neokult Display") tiene **solo N E O K U L T y espacio** (mayúsculas; las minúsculas usan el mismo glifo). Cualquier otra letra cae en Barlow Condensed: no usarla en textos generales. Para editar o sumar letras: `scripts/neokult-glyphs.json` (CAP 700, UPM 1000, hueco en sentido contrario al exterior; E, O, U y T tienen overshoot fuera de 0..700) y `python3 scripts/build-brand-font.py` (requiere `fonttools` y `brotli`). Los SVG del wordmark usan `viewBox` de alto 730 con la base en `y=716` para que ese overshoot no se recorte.

## Convenciones de código

- Componentes en `PascalCase.tsx` con exportación nombrada; datos y utilidades en `camelCase.ts`.
- Alias `@/` → `src/`. Identificadores en inglés; textos visibles (voseo rioplatense) y comentarios en español.
- Estilos con utilidades Tailwind; `globals.css` solo para lo que Tailwind no expresa bien (container queries, keyframes, LED, sombras).
- Variante propia `short:` = celular en horizontal.

## Imágenes

- Originales sin modificar en `public/images/`, respetando las carpetas (con espacios y mayúsculas). Los modelos y la estantería ya no se muestran, pero se conservan.
- Las rutas se declaran **solo** en `catalog.ts`.
- Foto principal: `tipo-N.png`, PNG cuadrado 1024×1024 con transparencia.
- Usar siempre `next/image` con `fill` + `sizes` dentro de una caja de proporción fija.

### Sumar reverso, foto puesta o detalle

1. Copiar el archivo junto a la foto principal (`remera-1-reverso.png`, `remera-1-puesta.jpg`).
2. Declararlo en `extraPhotos` de `catalog.ts`:
   `"remera-1": { back: "remera-1-reverso.png", worn: "remera-1-puesta.jpg" }`

El orden (frente, reverso, puesta, detalle) y el asomo de la siguiente foto son automáticos. `worn` cubre todo el marco (`object-cover`, ideal vertical); las demás se muestran completas. Nunca duplicar ni reutilizar fotos de otro producto.

### Agregar una prenda o perfume

- Prenda: copiar el PNG y subir el `count` en `series(...)`. Las categorías `soon(...)` no se muestran.
- Perfume: copiar el PNG y agregar `perfume(n, contentBox, scale)`; `contentBox` es el área no transparente `[x0, y0, x1, y1]` (Pillow: `im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox()`).
- `brand`, `price`, `sizes`, `description` aparecen solos cuando se completan.

## Identidad visual

- Blanco y negro puros; el color lo aportan solo los productos.
- Nombre: texto con la tipografía propia, nunca imagen.
- **Corte estrella** (`.notch`): esquinas cóncavas en botones, filtros y marcos. No usar píldoras ni esquinas redondeadas.
- **Tarjetas de producto**: cuadradas, con esquinas redondeadas (`rounded-2xl`) y el emblema de la marca como marca de agua detrás de la foto.
- La estrella marca la sección activa y es la transición desde la portada (`StarVeil`).
- Portada: nombre vertical a todo el alto, emblema y dos puertas. Sin modelos, productos ni promociones.
- Ropa sobre blanco (grilla pareja); perfumes sobre negro (dos columnas desfasadas).

## Navegación

| Ruta | Pantalla |
|---|---|
| `/` | Portada, sin header |
| `/indumentaria` | Todas las prendas, con filtro por categoría |
| `/perfumeria` | Todos los perfumes |

- Los listados usan el scroll vertical del documento. No bloquearlo ni interceptar gestos.
- Header: emblema (inicio) y las dos secciones; con un producto abierto, "Volver".
- Las rutas viejas por categoría redirigen a `/indumentaria`.

## Detalle de producto

- `openViewer({ product, source, variant })`.
- La misma tarjeta completa del listado (con su franja de marca, nombre y precio) queda detrás, más abajo e inclinada; la foto sale adelante, más arriba y hacia el lado contrario. `Gallery` mantiene scroll horizontal nativo y `snap`.
- Al abrir y cerrar, la tarjeta viaja desde `data-card` y la foto desde `data-source` (recorrido inverso al cerrar si se está en la primera foto). El panel solo muestra talles y descripción si existen.
- Abrir agrega una entrada al historial: "Volver", el atrás del celular y Escape cierran.

## Animaciones y rendimiento

- Solo `transform` y `opacity`, sin rebotes. Nada de JS durante los gestos.
- Sin `blur`, `backdrop-filter`, WebGL ni `drop-shadow` en listados.
- `.reveal` solo en la entrada; no hay animaciones continuas.
- Respetar `prefers-reduced-motion` (CSS y `useReducedMotion`).

## Responsive

Base mobile. La portada se acuesta en horizontal o ≥1024 px; las grillas suman columnas en `md`/`lg`; `short` es celular acostado.

## Verificación antes de entregar

`npm run lint`, `npm run build` y revisión en 320×568, 360×560, 390×844, 430×932, 844×390 y 1440×810: sin desborde horizontal, scroll vertical, swipe de la galería, apertura/cierre y consola limpia. Falta probar en dispositivos físicos.

## Recursos faltantes

Fotos de reverso y puestas de todos los productos. Categorías sin imágenes: chombas, suéteres, pantalones mom, jogging baggy con frisa, shorts, gorras, pilusos, boinas, bandoleras. Sin datos: nombres, precios, talles, descripciones (y marcas, salvo el perfume 6).
