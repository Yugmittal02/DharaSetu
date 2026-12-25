import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Noto_Sans_Devanagari } from "next/font/google";
import PublicMotionProvider from "@/components/motion/PublicMotionProvider";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1B4332",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "DharaSetu | Digital Agriculture & Rural Access in Bharatpur, Rajasthan",
    template: "%s | DharaSetu",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "DharaSetu",
    "धारासेतु",
    "Digital Agriculture Rajasthan",
    "Bharatpur Agritech",
    "Rural Access Layer",
    "Kisan Profile Rajasthan",
    "CSC VLE Agriculture",
    "FPO Coordination Bharatpur",
    "Rural Technology India",
    "Farmer Digital Services",
    "AgriStack Interoperability",
  ],
  authors: [{ name: "Yug Mittal", url: `${SITE_URL}/team#member-yug` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  category: "Agriculture",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "DharaSetu | Digital Agriculture & Rural Access in Bharatpur, Rajasthan",
    description:
      "Consent-aware, assisted last-mile digital agriculture access layer starting from Bharatpur, Rajasthan. Free for farmers.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "DharaSetu | Digital Agriculture & Rural Access in Bharatpur, Rajasthan",
    description:
      "Connecting farmers, local CSC/VLE centers, and FPOs in Bharatpur, Rajasthan through accessible agricultural technology.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-mark.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/logo-mark.png", sizes: "512x512", type: "image/png" }],
  },
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      "2AO7Uhi1iMjqvDp1jTzktDJXg0gWulfIWtPAWGPyTlY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${notoDevanagari.variable} scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <PublicMotionProvider>{children}</PublicMotionProvider>
      </body>
    </html>
  );
}
