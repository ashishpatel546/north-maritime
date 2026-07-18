import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavbarWrapper from "@/components/layout/NavbarWrapper";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"] });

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
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-gray-50 overflow-x-hidden`}>
        <Suspense fallback={<div className="h-16 w-full bg-[#0f1f4a]" />}>
          <NavbarWrapper />
        </Suspense>
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
