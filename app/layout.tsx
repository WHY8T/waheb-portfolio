import "./globals.css";
import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/site";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import HoloBg from "@/components/HoloBg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["Abdelwaheb Ghoubali", "web developer", "AI engineer", "portfolio", "ENSSEA", "Algiers", "Algeria", "Next.js", "freelance web developer"],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title: SITE.title, description: SITE.description, url: SITE.url, siteName: SITE.name, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#09090A" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Web Developer and AI Engineer",
  email: SITE.email,
  url: SITE.url,
  sameAs: [SITE.linkedin, SITE.github],
  alumniOf: "ENSSEA",
  address: { "@type": "PostalAddress", addressLocality: "Algiers", addressCountry: "DZ" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;500;700;800&family=Instrument+Serif:ital@0;1&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip" href="#top">Skip to content</a>
        <HoloBg />
        <SmoothScroll />
        <Cursor />
        <Nav />
        {children}
      </body>
    </html>
  );
}
