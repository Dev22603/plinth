import type { Metadata, Viewport } from "next";
import { Anybody, Familjen_Grotesk } from "next/font/google";
import { meta } from "../lib/data";
import "./globals.css";

// Display: Anybody (Etcetera Type Co.), variable wght 100–900 and wdth 50–150.
// The width axis is what lets every large line hold its column at any weight.
const anybody = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anybody",
  display: "swap",
});

// Text: Familjen Grotesk, variable wght 400–700.
const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-familjen",
  display: "swap",
});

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
  themeColor: "#F2F0EB",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${anybody.variable} ${familjen.variable}`}>
      <body>{children}</body>
    </html>
  );
}
