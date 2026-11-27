import type { Metadata, Viewport } from "next";
import { Archivo, Literata } from "next/font/google";
import "./globals.css";
import { meta } from "../lib/data";

// Display + UI: Archivo on its width axis (semi-expanded for headings, expanded for small labels).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Reading text: Literata, optical sizes, with italics for quotations.
const literata = Literata({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-literata",
  display: "swap",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  metadataBase: new URL(meta.url),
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
  themeColor: "#cbc8c1",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${archivo.variable} ${literata.variable}`}>
      <body>{children}</body>
    </html>
  );
}
