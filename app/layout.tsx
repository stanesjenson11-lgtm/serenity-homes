import type { Metadata, Viewport } from "next";
import { Archivo, Satisfy } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Masthead } from "@/components/Masthead";
import { Shell } from "@/components/Shell";
import { PlateDefs } from "@/components/ui";
import { homes } from "@/lib/content";
import { site } from "@/lib/site";
import "./globals.css";

// One family, two voices: the width axis gives a condensed display cut and a regular text cut.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans" });
// Satisfy is the typeface of the logo's own tagline, and is used for that line only.
const satisfy = Satisfy({ weight: "400", subsets: ["latin"], variable: "--font-script" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Serenity Homes | Adult Foster Care family homes in Macomb County, MI",
    template: "%s | Serenity Homes",
  },
  description:
    "Serenity Homes runs four Adult Foster Care family homes in Macomb, Sterling Heights and Clinton Township, Michigan. Up to six residents per home, 24/7 care, owned by healthcare workers. In God We Trust.",
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
};

export const viewport: Viewport = { themeColor: "#13294a" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.legalName,
      url: site.url,
      email: site.email,
      telephone: site.mobile.display,
      foundingDate: String(site.founded),
      slogan: site.motto,
    },
    ...homes.map((h) => ({
      "@type": "LocalBusiness",
      name: `Serenity Homes: ${h.name}`,
      parentOrganization: { "@id": `${site.url}/#org` },
      url: `${site.url}/our-homes#${h.slug}`,
      telephone: site.mobile.display,
      openingHours: "Mo-Su 00:00-23:59",
      address: {
        "@type": "PostalAddress",
        streetAddress: h.street,
        addressLocality: h.city.split(",")[0],
        addressRegion: "MI",
        postalCode: h.city.split(" ").pop(),
        addressCountry: "US",
      },
    })),
  ],
};

// Before first paint: lets CSS hide what the scroll scenes will reveal, and show everything when motion is reduced.
const motionClass = `document.documentElement.classList.add('js', matchMedia('(prefers-reduced-motion: reduce)').matches ? 'still' : 'moving')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${archivo.variable} ${satisfy.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionClass }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <PlateDefs />
        <div className="cursor" aria-hidden="true">
          <span className="cursor-dot" />
          <span className="cursor-label" />
        </div>
        <Masthead />
        <Shell>
          <main id="main">{children}</main>
          <Footer />
        </Shell>
      </body>
    </html>
  );
}
