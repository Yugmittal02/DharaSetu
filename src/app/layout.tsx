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

export const metadata: Metadata = {
  title: "DharaSetu | Digital Agriculture & Agristack Last-Mile Access",
  description: "DharaSetu is a rural-first digital agriculture platform designed to connect Rajasthan's digital agricultural infrastructure with farmers at the last mile.",
  keywords: [
    "DharaSetu",
    "Rajasthan Agristack",
    "Digital Agriculture Rajasthan",
    "Farmer Registry",
    "Agristack",
    "Bharatpur Agritech",
    "Rural Technology",
    "Farmer Digital Services",
    "CSC VLE Agriculture",
    "Digital Public Infrastructure"
  ],
  authors: [{ name: "Yug Mittal", url: "https://dharasetu.in" }],
  creator: "DharaSetu",
  publisher: "DharaSetu",
  metadataBase: new URL("https://dharasetu.in"),
  alternates: {
    canonical: "https://dharasetu.in",
  },
  openGraph: {
    title: "DharaSetu | Digital Agriculture & Agristack Last-Mile Access",
    description: "Offline-first, consent-driven last-mile digital agriculture access layer starting from Bharatpur, Rajasthan.",
    url: "https://dharasetu.in",
    siteName: "DharaSetu",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-banner.png",
        width: 1200,
        height: 630,
        alt: "DharaSetu Digital Agriculture Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DharaSetu | Digital Agriculture & Agristack Last-Mile Access",
    description: "Connecting Digital Agriculture Infrastructure with Farmers at the Last Mile in Rajasthan.",
    images: ["/hero-banner.png"],
  },
  robots: {
    index: true,
    follow: true,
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
