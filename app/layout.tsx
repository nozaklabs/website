import type { Metadata } from "next";
import { Inter, Space_Grotesk, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Nav from "./components/Nav";
import { COMPANY, LURNIALP } from "./company";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const TITLE = "Nozaklabs — the company behind lurniALP";
const DESCRIPTION =
  "Nozaklabs is the Egyptian company that builds lurniALP, an English-learning platform for children, and partners with schools, educators and organisations on software, automation and AI.";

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
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Nozaklabs, the company behind lurniALP" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

// Organization structured data. Tax ID only; the commercial register no. is
// never published (owner ruling CO3, 2026-12-16).
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  legalName: COMPANY.legalNameEn,
  alternateName: COMPANY.legalNameAr,
  url: COMPANY.url,
  logo: `${COMPANY.url}/og.png`,
  email: COMPANY.email,
  contactPoint: [
    { "@type": "ContactPoint", contactType: "general enquiries", email: COMPANY.email },
    { "@type": "ContactPoint", contactType: "partnerships", email: COMPANY.partnersEmail },
    { "@type": "ContactPoint", contactType: "lurniALP parent support", email: LURNIALP.supportEmail },
  ],
  taxID: COMPANY.taxRegistrationNo,
  address: {
    "@type": "PostalAddress",
    streetAddress: "440 Hadayek El Mohandessin Compound",
    addressLocality: "Sheikh Zayed",
    addressRegion: "Giza",
    addressCountry: "EG",
  },
  brand: { "@type": "Brand", name: LURNIALP.name, url: LURNIALP.url },
  sameAs: ["https://www.linkedin.com/company/nozaklabs/"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
        <Nav />
        {children}
        <Analytics />
      </body>
    </html>
  );
}