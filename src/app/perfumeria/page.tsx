import type { Metadata } from "next";
import { Perfumery } from "@/components/screens/Perfumery";

export const metadata: Metadata = { title: "Perfumería — NEOKULT" };

export default function Page() {
  return <Perfumery />;
}
