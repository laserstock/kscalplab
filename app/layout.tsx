import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://kscalplab.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Korea Premium Scalp Lab | Clinical Head Spa B2B",
    template: "%s | Korea Premium Scalp Lab",
  },
  description:
    "CGMP-certified scalp cosmetics, 500× diagnostic devices, and turn-key Korean Head Spa packages for global salons and distributors. Trial MOQ from 200 units.",
  keywords: [
    "Korea Premium Scalp Lab",
    "K-Scalp Lab",
    "Korean head spa wholesale",
    "scalp care OEM",
    "private label scalp cosmetics",
    "500x scalp analyzer",
    "CGMP scalp care manufacturer",
    "ISO 22716 cosmetics",
    "B2B salon supplier Korea",
    "anti-hair loss ampoule wholesale",
  ],
  applicationName: "Korea Premium Scalp Lab",
  authors: [{ name: "Korea Premium Scalp Lab", url: siteUrl }],
  creator: "Korea Premium Scalp Lab",
  publisher: "Korea Premium Scalp Lab",
  category: "Business",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Korea Premium Scalp Lab",
    title: "Korea's Clinical Head Spa & Scalp Care System — Direct From R&D",
    description:
      "Partner with Korea Premium Scalp Lab for CGMP-certified functional scalp cosmetics, 500× microscopic diagnostic devices, and complete salon turn-key packages. Trial MOQ from 200 units.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Korea Premium Scalp Lab | Clinical Head Spa B2B",
    description:
      "CGMP scalp cosmetics, 500× diagnostic devices, and turn-key Korean Head Spa systems. Trial MOQ from 200 units. Seoul & Ulsan.",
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
};

export const viewport: Viewport = {
  themeColor: "#13261C",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ivory font-sans text-forest antialiased">
        {children}
      </body>
    </html>
  );
}
