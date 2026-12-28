import type { Product } from "@/data/catalog";

/** Franja inferior de la tarjeta: marca, nombre y precio (solo lo que existe). */
export function CardFooter({
  product,
  dark,
  className = "",
}: {
  product: Product;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`block px-3 py-2 ${
        dark ? "bg-[#292929] text-white" : "bg-[#d9d9d9] text-black"
      } ${className}`}
    >
      {product.brand && <span className="block text-xs opacity-60">{product.brand}</span>}
      <span className="block font-display text-lg font-bold uppercase leading-tight">{product.name}</span>
      {product.price && <span className="block text-sm">{product.price}</span>}
    </span>
  );
}
