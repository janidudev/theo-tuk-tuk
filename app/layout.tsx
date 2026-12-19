import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/lib/site";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import "./style.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 800",
  display: "swap",
});

const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", weight: "400", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--newsreader",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

export const metadata = {
  icons: { icon: "/lotus.svg" },
  metadataBase: new URL(site.origin),
  title: {
    default: `${site.name} · ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    type: "website",
    images: [{url: "/images/kandy/hill-road.webp", width: 1672, height: 941, alt: "A red tuk-tuk on a winding road through tea country"}],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.className} ${newsreader.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#top">
          Skip to content
        </a>
        <SiteHeader />
        <main id="top" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        {process.env.VERCEL && <SpeedInsights />}
      </body>
    </html>
  );
}
