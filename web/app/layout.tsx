import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { meta } from "../lib/data";
import "./globals.css";

// Display: Mattone Black (Nunzio Mazzaferro / Collletttivo, OFL). Wide, ink-heavy poster face.
const mattone = localFont({
  src: "./fonts/Mattone-Black.woff2",
  variable: "--font-mattone",
  weight: "900",
  display: "swap",
});

// Text: Apfel Grotezk (Collletttivo, OFL). Regular / Mittel / Fett.
const apfel = localFont({
  src: [
    { path: "./fonts/Apfel-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Apfel-Mittel.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Apfel-Fett.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-apfel",
  display: "swap",
});

// Data: Necto Mono (Marco Condello / Collletttivo, OFL). Only for ink specs and facts.
const necto = localFont({
  src: "./fonts/NectoMono.woff2",
  variable: "--font-necto",
  weight: "400",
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
  themeColor: "#F7F6F1",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${mattone.variable} ${apfel.variable} ${necto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
