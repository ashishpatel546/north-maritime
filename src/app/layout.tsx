import type { Metadata } from "next";
import { Inter, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import NavbarWrapper from "@/components/layout/NavbarWrapper";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"] });

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
});

const SITE_URL = "https://northmaritime.in";
const SITE_NAME = "North Maritime";
const SITE_DESCRIPTION =
  "India's leading Merchant Navy coaching institute. IMU CET preparation, expert mentorship from Ex-Captains and Chief Engineers, and guidance for company sponsorship interviews — start your Merchant Navy career with North Maritime.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | North Maritime",
    default: "North Maritime - Best Merchant Navy Coaching in India",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Merchant Navy coaching",
    "IMU CET preparation",
    "Merchant Navy training India",
    "North Maritime",
    "Merchant Navy career",
    "sponsorship interview preparation",
    "DG approved medical",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "North Maritime - Best Merchant Navy Coaching in India",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "North Maritime - Best Merchant Navy Coaching in India",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "education",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body className={`${inter.className} min-h-screen flex flex-col bg-gray-50 overflow-x-hidden`}>
        <Suspense fallback={<div className="h-16 w-full bg-brand-950" />}>
          <NavbarWrapper />
        </Suspense>
        <main className="grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
