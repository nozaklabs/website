import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Motion from "./components/Motion";
import { COMPANY, LURNIALP } from "./company";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const TITLE = "Nozaklabs — the company behind lurniALP";
const DESCRIPTION =
  "Nozaklabs designs, builds and runs learning products, starting with lurniALP, and delivers training solutions for both students and educators, backed by deep expertise in learning technology and AI.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(COMPANY.url),
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: COMPANY.url,
    siteName: "Nozaklabs",
    type: "website",
    locale: "en_GB",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Nozaklabs. Learning products, engineered." }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F3F1EA",
};

// Organization structured data: legal name and tax ID only (owner ruling,
// 17 December 2026). No address, no alternate name, no sameAs links.
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  legalName: COMPANY.legalNameEn,
  url: COMPANY.url,
  logo: `${COMPANY.url}/icon.svg`,
  email: COMPANY.email,
  contactPoint: [
    { "@type": "ContactPoint", contactType: "general enquiries", email: COMPANY.email },
    { "@type": "ContactPoint", contactType: "partnerships", email: COMPANY.partnersEmail },
    { "@type": "ContactPoint", contactType: "lurniALP parent support", email: LURNIALP.supportEmail },
  ],
  taxID: COMPANY.taxRegistrationNo,
  brand: { "@type": "Brand", name: LURNIALP.name, url: LURNIALP.url },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
        <div className="stage">
          <div className="site" id="top">
            <Nav />
            {children}
            <Footer />
          </div>
        </div>
        <Motion />
        <Analytics />
      </body>
    </html>
  );
}
