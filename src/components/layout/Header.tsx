"use client";

import Link from "next/link";
import { Emblem } from "@/components/brand/Logo";
import type { Crumb } from "./crumbs";

type Props = {
  /** El último elemento es "dónde estás". */
  crumbs: Crumb[];
  onBack: () => void;
  onNavigate: (crumb: Crumb, event: React.MouseEvent) => void;
};

export function Header({ crumbs, onBack, onNavigate }: Props) {
  const current = crumbs[crumbs.length - 1];
  const ancestors = crumbs.slice(0, -1);

  return (
    <header className="fixed inset-x-0 top-0 z-[60] flex h-[calc(3.5rem+env(safe-area-inset-top))] items-center gap-3 border-b-2 border-white bg-black pl-2 pr-4 pt-[env(safe-area-inset-top)] text-white md:pr-8">
      {ancestors.length > 0 ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver"
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center border-2 border-white text-xl hover:bg-white hover:text-black"
        >
          ←
        </button>
      ) : (
        <span className="w-2" />
      )}

      <nav aria-label="Dónde estás" className="min-w-0 flex-1">
        <ol className="flex gap-1.5 overflow-hidden whitespace-nowrap text-[10px] uppercase tracking-wider text-white/60">
          {ancestors.map((crumb, i) => (
            // En celular, con el camino completo, "Inicio" queda en el emblema.
            <li key={crumb.label} className={`gap-1.5 ${i === 0 && ancestors.length > 3 ? "hidden sm:flex" : "flex"}`}>
              <Link href={crumb.href} onClick={(e) => onNavigate(crumb, e)} className="underline-offset-2 hover:text-white hover:underline">
                {crumb.label}
              </Link>
              <span aria-hidden>/</span>
            </li>
          ))}
        </ol>
        <p aria-current="page" className="truncate font-display text-xl font-black uppercase leading-tight">
          {current.label}
        </p>
      </nav>

      <Link href="/" onClick={(e) => onNavigate(crumbs[0], e)} aria-label="Ir al inicio" className="shrink-0 py-2">
        <Emblem className="h-8 w-auto" />
      </Link>
    </header>
  );
}
