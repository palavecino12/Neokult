import type { Metadata } from "next";
import { ClothingMenu } from "@/components/screens/ClothingMenu";

export const metadata: Metadata = { title: "Indumentaria — NEOKULT" };

export default function Page() {
  return <ClothingMenu />;
}
