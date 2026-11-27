import type { Metadata, Viewport } from "next";
import { Hubot_Sans, Radio_Canada } from "next/font/google";
import "./globals.css";
import { meta } from "../lib/data";

// Display + diagram labels: Hubot Sans (technical grotesk with a width axis)
const display = Hubot_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display-src",
  display: "swap",
});

// Body: Radio Canada (humanist grotesk drawn for Canada's public broadcaster)
const body = Radio_Canada({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-body-src",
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
  themeColor: "#E6E7E2",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
