import type { Metadata, Viewport } from "next";
import { Radio_Canada, Spline_Sans_Mono } from "next/font/google";
import { meta } from "../lib/data";
import "./globals.css";

// UI + display: Radio Canada (variable width 75–100, drawn for CBC/Radio-Canada)
const sans = Radio_Canada({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans-src",
  display: "swap",
});

// Data, code, socket labels
const mono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-mono-src",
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
  themeColor: "#A7ACA8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
