import React from "react";
import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig, getWhatsAppUrl, getPhoneUrl } from "@/config/site";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { KidsEnquiryForm } from "@/components/kids/KidsEnquiryForm";
import { KIDS_WHATSAPP_MESSAGE, kidsOgImage } from "@/content/kids";

const TITLE = "Wellfind Kids Enquiry | Nursery, LKG & UKG in Patna";
const DESCRIPTION =
  "Send a Wellfind Kids enquiry for Nursery, LKG or UKG home learning in Patna, by form, WhatsApp or phone.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/kids/contact" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/kids/contact`,
    images: [kidsOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [kidsOgImage],
  },
};

export default function KidsContactPage() {
  const whatsapp = getWhatsAppUrl(KIDS_WHATSAPP_MESSAGE);
  const phone = getPhoneUrl();

  return (
    <div className="bg-[#FFF9F0] px-4 py-10 sm:py-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Wellfind Kids", path: "/kids" },
          { name: "Enquiry", path: "/kids/contact" },
        ])}
      />
      <div className="mx-auto max-w-2xl">
        <p className="text-center text-sm font-bold text-[#0F6F63]">Wellfind Kids · Nursery · LKG · UKG</p>
        <h1 className="mt-2 text-center text-3xl font-extrabold text-[#101D36] sm:text-4xl">
          Apne bachche ke liye enquiry
        </h1>
        <div id="kids-enquiry" className="mt-8">
          <KidsEnquiryForm />
        </div>
        <div className="mt-8 flex justify-center gap-3" data-track-location="kids_contact">
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#25D366] px-4 text-sm font-bold text-white hover:bg-[#20BA59] sm:min-h-12 sm:px-5 sm:text-base">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp karein
            </a>
          )}
          {phone && (
            <a href={phone} className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#101D36] bg-white px-4 text-sm font-bold text-[#101D36] sm:min-h-12 sm:px-5 sm:text-base">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call karein
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
