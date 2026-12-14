import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import { Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MagicCursor from "@/components/MagicCursor";
import LogoReveal from "@/components/LogoReveal";
import PdfViewerProvider from "@/components/pdf/PdfViewerProvider";
import TawkTo from "@/components/TawkTo";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORIGIN,
} from "@/lib/seo";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const defaultTitle = SITE_NAME;
const defaultDescription =
  "Dubai Municipality approved pest control services across the UAE.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: defaultTitle,
  description: defaultDescription,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: SITE_ORIGIN,
    siteName: SITE_NAME,
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [DEFAULT_OG_IMAGE],
  },
  other: {
    "business-profile-verification":
      "-lPjIhQXt44gESCNC3ITQAwUhuGJ_KVCccUGBiQxvYA",
  },
  icons: {
    icon: [
      {
        url: "/Accurate_Pest_Control_Services_LLC_Official_Favicon.png",
        type: "image/png",
        sizes: "400x400",
      },
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/Accurate_Pest_Control_Services_LLC_Official_Favicon.png",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      {
        url: "/Accurate_Pest_Control_Services_LLC_Official_Favicon.png",
        sizes: "400x400",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} h-full antialiased`}
      style={{ overflowX: "clip" }}
    >
      <GoogleTagManager gtmId="GTM-M5CVQFZP" />
      <body className="flex min-h-full flex-col" style={{ overflowX: "clip" }}>
        <PdfViewerProvider>
          <LogoReveal />
          <MagicCursor />
          <Header />
          <Navbar />
          {children}
          <Footer />
          <TawkTo />
        </PdfViewerProvider>
      </body>
    </html>
  );
}
