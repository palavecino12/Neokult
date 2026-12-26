import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-900.css";
import "@fontsource-variable/jost";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEOKULT — Indumentaria streetwear",
  description: "Indumentaria streetwear y perfumería NEOKULT.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
