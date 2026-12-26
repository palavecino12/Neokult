"use client";

import { Emblem, Wordmark } from "@/components/brand/Logo";
import { useExperience } from "./context";
import { sections } from "./sections";

export function Header() {
  const { activeId, goTo } = useExperience();
  const theme = sections.find((s) => s.id === activeId)?.theme ?? "dark";
  const tone = theme === "dark" ? "text-white" : "text-black";
  const inPerfumes = activeId === "perfumeria";
  const inHome = activeId === "inicio";

  const link = (id: string, text: string, current: boolean) => (
    <button
      type="button"
      onClick={() => goTo(id)}
      aria-current={current ? "true" : undefined}
      className={`pointer-events-auto cursor-pointer py-3 uppercase tracking-[0.2em] underline-offset-8 hover:underline ${current ? "underline" : ""}`}
    >
      {text}
    </button>
  );

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-[env(safe-area-inset-top)] transition-colors duration-300 md:px-8 ${tone}`}
      >
        <button
          type="button"
          onClick={() => goTo("inicio")}
          aria-label="NEOKULT, ir al inicio"
          className="pointer-events-auto flex cursor-pointer items-center gap-2 py-3"
        >
          <Emblem className="h-6 w-auto" />
          {/* En la portada el logo ya se muestra en grande. */}
          <Wordmark className={`h-3.5 w-auto transition-opacity ${inHome ? "opacity-0" : ""}`} />
        </button>
        <nav aria-label="Principal" className="flex gap-4 text-[11px] font-medium md:gap-8 md:text-xs">
          {link("indumentaria", "Ropa", !inHome && !inPerfumes)}
          {link("perfumeria", "Perfumes", inPerfumes)}
        </nav>
      </header>

      <nav
        aria-label="Secciones"
        className={`fixed right-0 top-1/2 z-20 flex -translate-y-1/2 flex-col transition-colors duration-300 md:right-3 ${tone}`}
      >
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(s.id)}
            aria-label={s.label}
            aria-current={s.id === activeId ? "true" : undefined}
            title={s.label}
            className="flex h-4 w-5 cursor-pointer items-center justify-center md:h-6"
          >
            <span
              className={`w-0.5 rounded-full bg-current transition-[height,opacity] ${s.id === activeId ? "h-3.5 opacity-100" : "h-1.5 opacity-35"}`}
            />
          </button>
        ))}
      </nav>
    </>
  );
}
