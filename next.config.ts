import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF/WebP generados bajo demanda; los PNG originales no se modifican.
    formats: ["image/avif", "image/webp"],
  },
  // Las antiguas pantallas por categoría ahora viven en el listado.
  async redirects() {
    return [{ source: "/indumentaria/:grupo/:categoria", destination: "/indumentaria", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
