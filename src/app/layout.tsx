import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bodoni_Moda, Cormorant_Garamond, Inter } from "next/font/google";
import Script from "next/script";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SubscribePopup } from "@/components/marketing/SubscribePopup";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { ConsentScripts } from "@/components/cookies/ConsentScripts";
import { CookieConsent } from "@/components/cookies/CookieConsent";
import { GoogleCustomerReviewsBadge } from "@/components/seo/GoogleCustomerReviewsBadge";
import { SupportChat } from "@/components/support/SupportChat";
import { WhatsAppFloat } from "@/components/support/WhatsAppFloat";
import { siteConfig } from "@/lib/site";
import "./globals.css";

/** Full Google tag ID — must include the GT- prefix for Tag Assistant. */
const GOOGLE_TAG_ID = "GT-NSLH4C2B";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  adjustFontFallback: false,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ZAYUNE — Handmade Crochet from Pakistan",
    template: "%s · ZAYUNE",
  },
  description: siteConfig.description,
  authors: [{ name: "ZAYUNE" }],
  creator: "ZAYUNE",
  publisher: "ZAYUNE",
  category: "shopping",
  openGraph: {
    title: "ZAYUNE — Designed, not just made.",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "ZAYUNE",
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "ZAYUNE — handmade crochet clothing and accessories from Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@zayune.pk",
    creator: "@zayune.pk",
    title: "ZAYUNE — Designed, not just made.",
    description: siteConfig.description,
    images: ["/og.png"],
  },
  // Relative "./" resolves to each page’s own URL via metadataBase (auto-canonical).
  // Pages using pageMetadata() still set an absolute self-canonical explicitly.
  alternates: {
    canonical: "./",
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
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon-32.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PK" className={`${bodoni.variable} ${inter.variable} ${cormorant.variable}`}>
      <body>
        {/* beforeInteractive puts the tag in initial HTML so Google Tag Assistant can detect it */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
          strategy="beforeInteractive"
        />
        <Script id="google-tag-gt-nslh4c2b" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GT-NSLH4C2B');
          `}
        </Script>
        <SessionProvider>
          <OrganizationJsonLd />
          <AnnouncementBar />
          <Header />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppFloat />
          <SupportChat />
          <SubscribePopup />
          <CookieConsent />
          <ConsentScripts />
          <GoogleCustomerReviewsBadge />
          <Analytics />
        </SessionProvider>
      </body>
    </html>
  );
}
