import type { Metadata } from "next";
import { Clothing } from "@/components/screens/Clothing";

export const metadata: Metadata = { title: "Indumentaria — NEOKULT" };

export default function Page() {
  return <Clothing />;
}
