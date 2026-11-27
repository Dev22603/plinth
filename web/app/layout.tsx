import type { Metadata, Viewport } from "next";
import { Archivo, Radio_Canada } from "next/font/google";
import { meta } from "../lib/data";
import "./globals.css";

// Display: Archivo on its width axis (expanded for horizon-wide headlines,
// condensed for elevator lettering). Body: Radio Canada, drawn for Canada's
// public broadcaster.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});
const radio = Radio_Canada({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-radio",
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
  themeColor: "#8fa8ba",
};

// Marks the page as live-sky before first paint, so sections drop their
// static fallback skies only when the scroll engine can take over.
const LIVE = "document.documentElement.classList.add('sky-live')";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${archivo.variable} ${radio.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LIVE }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
