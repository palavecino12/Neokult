import { Emblem } from "@/components/brand/Logo";

/** Placa de las tarjetas: fondo claro/oscuro y emblema grande como marca de agua. */
export function CardFace({ dark, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={`block overflow-hidden rounded-2xl ${dark ? "plate-dark" : "bg-[#f1f1f1]"} ${className}`}
    >
      <Emblem
        className={`pointer-events-none absolute left-1/2 top-1/2 h-auto w-[92%] -translate-x-1/2 -translate-y-1/2 ${
          dark ? "text-white/10" : "text-black/[0.06]"
        }`}
      />
    </span>
  );
}
