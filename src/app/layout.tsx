import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import {
  jsonLdGraph,
  organizationJsonLd,
  websiteJsonLd,
  localBusinessJsonLd,
} from "@/lib/seo";
import { site, tracking } from "@/lib/site";
import "./globals.css";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-loaded",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body-loaded",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Solar Panel Bird Protection Essex | PVDEFEND",
  description:
    "Professional solar panel bird protection across Southend and Essex. Protect your panels and roof from nesting birds. Free solar & roof checks. From £350.",
  applicationName: site.name,
  category: "home services",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/brand/icon-192.png", sizes: "192x192" }],
  },
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: "PVDEFEND | Solar Panel Bird Protection Specialists",
    description:
      "Protect your solar investment from nesting birds. Free solar & roof checks across Southend and Essex. From £350.",
    images: [
      {
        url: "/brand/og-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.descriptor}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PVDEFEND | Solar Panel Bird Protection Specialists",
    description:
      "Protect your solar investment from nesting birds. Free solar & roof checks across Southend and Essex.",
    images: ["/brand/og-1200x630.jpg"],
  },
  verification: tracking.googleSiteVerification
    ? { google: tracking.googleSiteVerification }
    : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body className="has-sticky-cta">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <div className="slogan-bar">{site.slogan}</div>
        <Footer />
        <StickyCta />
        <Analytics />
        <JsonLd data={jsonLdGraph([organizationJsonLd(), websiteJsonLd(), localBusinessJsonLd()])} />
      </body>
    </html>
  );
}
