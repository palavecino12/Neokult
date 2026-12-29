import type { Metadata, Viewport } from "next";
import "@fontsource/saira-extra-condensed/latin-900.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-900.css";
import "@fontsource-variable/jost";
import localFont from "next/font/local";
import { Shell } from "@/components/layout/Shell";
import "./globals.css";

// Tipografía propia de la marca (ver scripts/build-brand-font.py).
const neokult = localFont({
  src: "../fonts/neokult.woff2",
  variable: "--font-neokult",
  display: "block",
});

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
    <html lang="es-AR" className={`${neokult.variable} antialiased`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
