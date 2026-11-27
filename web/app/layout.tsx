import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import { meta } from "../lib/data";
import "./globals.css";

// Display: Bricolage Grotesque (variable: opsz, wdth, wght). Chunky at large optical sizes, ink-trapped and crafted.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "wdth"],
  display: "swap",
});

// Body: Uncut Sans (variable 300–700, SIL OFL), self-hosted.
const body = localFont({
  src: "./fonts/UncutSans-Variable.woff2",
  variable: "--font-body",
  weight: "300 700",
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
  themeColor: "#f7f6f2",
};

// Runs before first paint: decides whether the hero gets live physics (wide screen, fine pointer,
// motion allowed). If physics hasn't taken over within 3.5s, the static stack shows instead.
const physicsGate = `(function(){try{var m=window.matchMedia,d=document.documentElement;if(m('(min-width: 1024px)').matches&&m('(pointer: fine)').matches&&!m('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-physics','pending');setTimeout(function(){if(d.getAttribute('data-physics')==='pending')d.removeAttribute('data-physics')},3500)}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: physicsGate }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
