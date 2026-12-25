import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { bodyFont, displayFont } from "@/config/fonts";
import { site } from "@/config/site";
import { SiteHeader } from "@/components/navigation/site-header";
import { BackToTop } from "@/components/layout/back-to-top";
import { StructuredData } from "@/components/layout/structured-data";
import { SiteFooter } from "@/components/footer/site-footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.descriptor}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    siteName: site.name,
    type: "website",
    title: `${site.name} | ${site.descriptor}`,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.descriptor}` }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: site.theme.colors.ivory,
  colorScheme: "light",
};

/** Writes the colours from the site config as --brand-* custom properties. */
const brandColors = Object.fromEntries(
  Object.entries(site.theme.colors).map(([name, value]) => [`--brand-${name}`, value]),
) as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${bodyFont.variable}`}
      style={brandColors}
    >
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-control bg-forest px-5 py-3 font-medium text-ivory focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <StructuredData />
        <BackToTop />
      </body>
    </html>
  );
}
