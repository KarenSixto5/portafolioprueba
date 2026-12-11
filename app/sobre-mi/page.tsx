import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "Sobre mí — Karen Sixto",
};

export default function SobreMiPage() {
  return <About />;
}
