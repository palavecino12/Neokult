import type { ReactNode } from "react";

type Props = { label: string; className?: string; children: ReactNode };

/** Una pantalla completa, sin scroll vertical; queda debajo del header. */
export function Screen({ label, className = "", children }: Props) {
  return (
    <main
      aria-label={label}
      className={`h-dvh overflow-hidden pt-[calc(3.5rem+env(safe-area-inset-top))] ${className}`}
    >
      <div className="screen relative h-full">{children}</div>
    </main>
  );
}
