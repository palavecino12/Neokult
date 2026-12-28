"use client";

import { AnimatePresence, MotionConfig, useReducedMotion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { ProductView } from "@/components/product/ProductView";
import { ShellContext, type ViewerRequest } from "./context";
import { Header } from "./Header";
import { usePastHero } from "./usePastHero";
import { StarVeil, type Veil } from "./StarVeil";

/** Marco persistente: header, transición de entrada y detalle de producto. */
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const [viewer, setViewer] = useState<(ViewerRequest & { path: string }) | null>(null);
  const [veil, setVeil] = useState<Veil | null>(null);
  // El detalle pertenece a la pantalla que lo abrió: al navegar, desaparece.
  const open = viewer?.path === pathname ? viewer : null;
  // En la portada el header aparece recién al bajar.
  const pastHero = usePastHero(pathname === "/");

  // Al cambiar de pantalla con un producto abierto, se descarta.
  useEffect(() => () => setViewer(null), [pathname]);

  const openViewer = useCallback(
    (request: ViewerRequest) => {
      // Entrada en el historial: el botón "atrás" del celular cierra el detalle.
      window.history.pushState({ ...window.history.state, neokultViewer: true }, "");
      setViewer({ ...request, path: pathname });
    },
    [pathname],
  );

  const enterSection = useCallback(
    (href: string, event: React.MouseEvent) => {
      const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (reduced || modified) return; // navegación normal del enlace
      event.preventDefault();
      // Si se activó con teclado no hay coordenadas: sale del centro.
      const x = event.clientX || window.innerWidth / 2;
      const y = event.clientY || window.innerHeight / 2;
      // Radio interno de la estrella de 100px ≈ 20px.
      const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      setVeil({ href, x, y, scale: reach / 19, dark: href === "/perfumeria" });
    },
    [reduced],
  );

  // Solo retrocede si la entrada actual es la del detalle (evita doble toque).
  const closeViewer = useCallback(() => {
    if (window.history.state?.neokultViewer) window.history.back();
  }, []);

  const onClosed = useCallback(() => setViewer(null), []);
  const value = useMemo(() => ({ openViewer, enterSection }), [openViewer, enterSection]);

  return (
    <MotionConfig reducedMotion="user">
      <ShellContext.Provider value={value}>
        {(pathname !== "/" || pastHero) && (
          <Header pathname={pathname} onClose={open ? closeViewer : null} />
        )}
        <div inert={open !== null}>{children}</div>
        {open && <ProductView request={open} onClose={closeViewer} onClosed={onClosed} />}
        <AnimatePresence onExitComplete={() => setVeil(null)}>
          {veil && veil.href !== pathname && (
            <StarVeil veil={veil} onCovered={() => router.push(veil.href)} />
          )}
        </AnimatePresence>
      </ShellContext.Provider>
    </MotionConfig>
  );
}
