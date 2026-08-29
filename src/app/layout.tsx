import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#064E3B",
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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
