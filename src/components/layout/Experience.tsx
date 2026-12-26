"use client";

import { AnimatePresence, MotionConfig } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ClothingGroup } from "@/components/sections/ClothingGroup";
import { ClothingIntro } from "@/components/sections/ClothingIntro";
import { Hero } from "@/components/sections/Hero";
import { Perfumery } from "@/components/sections/Perfumery";
import { ProductViewer } from "@/components/viewer/ProductViewer";
import { groups } from "@/data/catalog";
import { ExperienceContext, type ViewerRequest } from "./context";
import { Header } from "./Header";
import { sections } from "./sections";

export function Experience() {
  const scrollerRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(sections[0].id);
  const [viewer, setViewer] = useState<ViewerRequest | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveId(e.target.id);
      },
      { root, threshold: 0.55 },
    );
    root.querySelectorAll(":scope > section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, []);

  const openViewer = useCallback((request: ViewerRequest) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    // Entrada en el historial: el botón "atrás" del celular cierra el detalle.
    window.history.pushState({ ...window.history.state, neokultViewer: true }, "");
    setViewer(request);
  }, []);

  const onClosed = useCallback(() => {
    setViewer(null);
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }, []);

  const value = useMemo(
    () => ({ scrollerRef, activeId, goTo, openViewer }),
    [activeId, goTo, openViewer],
  );

  return (
    <MotionConfig reducedMotion="user">
      <ExperienceContext.Provider value={value}>
        <div inert={viewer !== null}>
          <Header />
          <main ref={scrollerRef} tabIndex={-1} className="reels h-dvh snap-y snap-mandatory overflow-y-auto">
            <Hero />
            <ClothingIntro />
            {groups.map((group, i) => (
              <ClothingGroup key={group.id} group={group} index={i} />
            ))}
            <Perfumery />
          </main>
        </div>
        <AnimatePresence>
          {viewer && <ProductViewer request={viewer} onClosed={onClosed} />}
        </AnimatePresence>
      </ExperienceContext.Provider>
    </MotionConfig>
  );
}
