import type { Metadata, Viewport } from "next";
import { fraunces, manrope, cormorant } from "./fonts";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "HPI Trade Co | Pure beauty, rooted in nature",
  description:
    "A premium design prototype for HPI Trade Co: raw shea butter, fragrance, and natural skin care from Ghana.",
  keywords: [
    "Shea butter",
    "Ghana",
    "natural skincare",
    "vegan beauty",
    "cruelty-free",
    "HPI Trade Co",
  ],
  authors: [{ name: "HPI Trade Co" }],
  openGraph: {
    title: "HPI Trade Co | Pure beauty, rooted in nature",
    description: "Premium beauty prototype for Ghanaian shea butter and skin care.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F1E8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${cormorant.variable}`}
    >
      <body>
        <div className="grain" aria-hidden />
        <Cursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
