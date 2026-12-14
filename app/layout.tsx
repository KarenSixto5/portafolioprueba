import type { Metadata } from "next";
import { Figtree, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import InlineScript from "@/components/InlineScript";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Karen Sixto — Product & UX/UI Designer",
  description:
    "Product Designer y UX/UI Designer especializada en fintech, sistemas de diseño y arquitectura de componentes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${figtree.variable} ${playfairDisplay.variable} h-full antialiased`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeInitScript} />
      </head>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
