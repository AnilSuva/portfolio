import type { Metadata, Viewport } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import { siteMetadata, personalInfo } from "@/data/portfolio";
import "./globals.css";
import "../winter/winter.css"; /* WINTER-TEMP */
import { WINTER_ENABLED } from "../winter/config"; /* WINTER-TEMP */
import { WinterProvider } from "../winter/WinterProvider"; /* WINTER-TEMP */

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: ["Anil Suva", "Anil Suva Portfolio", "Suva Anil", "Suva Anil Portfolio", "Full-Stack Developer", "Software Engineer", "React Developer", "Next.js Developer", "IT Engineer", "Bhavnagar"],
  authors: [{ name: siteMetadata.author, url: siteMetadata.siteUrl }],
  creator: siteMetadata.author,
  publisher: siteMetadata.author,
  metadataBase: new URL(siteMetadata.siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.author,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    creator: personalInfo.xAccount.handle,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    jobTitle: personalInfo.headline,
    email: personalInfo.email,
    url: siteMetadata.siteUrl,
    sameAs: personalInfo.socials
      .map((social) => social.url)
      .filter((url) => url.startsWith("http")),
  };

  return (
    <html
      lang="en"
      data-season={WINTER_ENABLED ? "winter" : undefined} /* WINTER-TEMP */
      suppressHydrationWarning /* WINTER-TEMP */
      className={`${outfit.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <WinterProvider>{children}</WinterProvider> {/* WINTER-TEMP */}
      </body>
    </html>
  );
}
