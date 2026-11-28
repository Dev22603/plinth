import type { Metadata, Viewport } from "next";
import { Funnel_Sans, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { meta } from "../lib/data";

// The document speaks in Newsreader (what Plinth writes: headings, the draft, quotes);
// the tool speaks in Funnel Sans (labels, controls, body copy); Commit Mono is for data only.
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const mono = localFont({
  src: "./fonts/CommitMono-VF.woff2",
  variable: "--font-mono",
  weight: "200 700",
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
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#E9E9E4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
