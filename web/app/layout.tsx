import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { meta } from "../lib/data";
import "./globals.css";

// Switzer: a neo-grotesk in the Akzidenz/Helvetica line, the voice of Unimark-era transit signs.
const switzer = localFont({
  src: "./fonts/Switzer-Variable.woff2",
  weight: "100 900",
  variable: "--font-switzer",
  display: "swap",
});

// Tabular: Switzer's monospaced sibling, used only for numbers and codes.
const tabular = localFont({
  src: "./fonts/Tabular-Variable.woff2",
  weight: "300 700",
  variable: "--font-tabular",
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
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
};

export const viewport: Viewport = {
  themeColor: "#141414",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${switzer.variable} ${tabular.variable}`}>
      <body>{children}</body>
    </html>
  );
}
