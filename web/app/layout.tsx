import type { Metadata, Viewport } from "next";
import { Bitcount_Prop_Single, Atkinson_Hyperlegible_Next, Atkinson_Hyperlegible_Mono } from "next/font/google";
import { meta } from "../lib/data";
import "./globals.css";

// Display: a proportional bitmap face with a real weight axis.
const pixel = Bitcount_Prop_Single({ subsets: ["latin"], variable: "--font-pixel", display: "swap" });
// Body: drawn for legibility first.
const body = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-atk", display: "swap" });
// Data and labels only (stacks, measurements, file-like facts).
const mono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], variable: "--font-atk-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(meta.url),
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: meta.url,
    siteName: meta.siteName,
    locale: "en_CA",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F3F3EF",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${pixel.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
