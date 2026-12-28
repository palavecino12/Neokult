import type { ReactNode } from "react";

/** Pantalla de categoría: scroll vertical natural. */
export function SectionShell({ title, dark, children }: { title: string; dark?: boolean; children: ReactNode }) {
  return (
    <main
      className={`min-h-svh overflow-x-clip pt-[calc(3.5rem+env(safe-area-inset-top))] ${dark ? "bg-black text-white" : "bg-white text-black"}`}
    >
      <h1 className="title-in px-3 pb-2 pt-6 font-display text-[clamp(3rem,16.5vw,9rem)] font-black uppercase leading-[0.82] md:px-12">
        {title}
      </h1>
      {children}
    </main>
  );
}
