import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { AnnouncementBar } from "@/components/navigation/AnnouncementBar";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";
import { siteConfig } from "@/config/site";
import { TutorEnquiryModalProvider } from "@/components/inquiry/modal/TutorEnquiryModalContext";
import { JsonLd, buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/components/JsonLd";
import { WhatsAppClickTracker } from "@/components/analytics/WhatsAppClickTracker";

// Google Tag Manager container. Override per environment with NEXT_PUBLIC_GTM_ID.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-WH64GL42";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Home Tuition in Patna, Nursery to Class 10 | Wellfind Academic",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "home tuition in Patna",
    "home tutor in Patna",
    "one-to-one education",
    "Class 1 to 10 home tuition Patna",
    "Wellfind Kids",
    "managed home education",
    "Wellfind Academic",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // "./" resolves against metadataBase + the current pathname, giving every route a
  // self-referencing canonical (pages only override it when they need to).
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Home Tuition in Patna, Nursery to Class 10 | Wellfind Academic",
    description:
      "Wellfind Kids for Nursery, LKG and UKG, and Wellfind Academic for Class 1 to 10: managed one-to-one home learning in Patna.",
    siteName: siteConfig.name,
    images: [
      {
        url: "https://www.wellfindacademic.com/OG-Image-v2.png",
        width: 1741,
        height: 908,
        alt: "Wellfind Kids (Nursery, LKG, UKG) and Wellfind Academic (Class 1 to 10): home learning in Patna.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://www.wellfindacademic.com/OG-Image-v2.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} font-sans h-full antialiased`}>
      <head>
        <JsonLd data={[buildOrganizationJsonLd(), buildWebSiteJsonLd()]} />
      </head>
      <body className="min-h-full flex flex-col bg-[#EAF0F8] text-[#344054]">
        {GTM_ID && (
          <>
            <Script id="gtm-init" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        )}
        <WhatsAppClickTracker />
        <TutorEnquiryModalProvider>
          {/* Accessible Skip Link */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#101D36] focus:text-[#35D0BA] focus:rounded-md focus:shadow-xl focus:outline-none"
          >
            Skip to main content
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </TutorEnquiryModalProvider>
      </body>
    </html>
  );
}
