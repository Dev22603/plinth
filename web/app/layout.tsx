import type { Metadata, Viewport } from "next";
import { Radio_Canada, Radio_Canada_Big } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Radio Canada was drawn for CBC/Radio-Canada: a humanist sans with a Canadian
// home. "Big" is its display cut. Commit Mono (OFL) sets every line of code.
const display = Radio_Canada_Big({
  subsets: ["latin"],
  variable: "--font-display-src",
  display: "swap",
});

const body = Radio_Canada({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-body-src",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/CommitMono-VF.woff2",
  weight: "200 700",
  variable: "--font-mono-src",
  display: "swap",
});

const title = "Plinth · Software studio in Red Deer and Edmonton";
const description =
  "Web platforms, Flutter apps, data pipelines and AI features for founders and small businesses. Every section of this site can show the code that draws it.";

export const metadata: Metadata = {
  metadataBase: new URL("https://plinth.agency"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://plinth.agency",
    siteName: "Plinth",
    locale: "en_CA",
    type: "website",
  },
  alternates: { types: { "text/plain": "/llms.txt" } },
};

export const viewport: Viewport = {
  themeColor: "#f1f2ee",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
