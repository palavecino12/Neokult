"use client";

import { AnimatePresence, MotionConfig } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ProductViewer } from "@/components/viewer/ProductViewer";
import { ShellContext, type ViewerRequest } from "./context";
import { crumbsFor, parentOf, type Crumb } from "./crumbs";
import { Header } from "./Header";

type OpenViewer = ViewerRequest & { path: string; current: number };

/** Marco persistente: header, navegación hacia atrás y detalle de producto. */
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [viewer, setViewer] = useState<OpenViewer | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const trail = useRef<string[]>([]);
  // El detalle pertenece a la pantalla que lo abrió: al navegar, desaparece.
  const open = viewer?.path === pathname ? viewer : null;

  // Recorrido dentro del sitio, para que "volver" use el historial si coincide.
  useEffect(() => {
    const t = trail.current;
    if (t[t.length - 2] === pathname) t.pop();
    else if (t[t.length - 1] !== pathname) t.push(pathname);
  }, [pathname]);

  const openViewer = useCallback(
    (request: ViewerRequest) => {
      openerRef.current = document.activeElement as HTMLElement | null;
      // Entrada en el historial: el botón "atrás" del celular cierra el detalle.
      window.history.pushState({ ...window.history.state, neokultViewer: true }, "");
      setViewer({ ...request, path: pathname, current: request.index });
    },
    [pathname],
  );

  const onClosed = useCallback(() => {
    setViewer(null);
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }, []);

  const onIndexChange = useCallback((current: number) => {
    setViewer((v) => (v ? { ...v, current } : v));
  }, []);

  const crumbs: Crumb[] = crumbsFor(pathname);
  if (open) crumbs.push({ label: open.items[open.current].name, href: pathname });

  const goBack = () => {
    if (open) return window.history.back();
    // En una categoría, la anterior puede ser una hermana (se usa replace).
    const parent = parentOf(pathname);
    if (trail.current[trail.current.length - 2] === parent) router.back();
    else router.replace(parent);
  };

  const onNavigate = (crumb: Crumb, event: React.MouseEvent) => {
    if (!open) return;
    event.preventDefault();
    if (crumb.href === pathname) return window.history.back();
    // Reemplaza la entrada del detalle: "atrás" vuelve a esta pantalla.
    setViewer(null);
    router.replace(crumb.href);
  };

  const value = useMemo(() => ({ openViewer }), [openViewer]);

  return (
    <MotionConfig reducedMotion="user">
      <ShellContext.Provider value={value}>
        <Header crumbs={crumbs} onBack={goBack} onNavigate={onNavigate} />
        <div inert={open !== null}>{children}</div>
        <AnimatePresence>
          {open && <ProductViewer request={open} onClosed={onClosed} onIndexChange={onIndexChange} />}
        </AnimatePresence>
      </ShellContext.Provider>
    </MotionConfig>
  );
}
