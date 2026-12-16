import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppUrl, getPhoneUrl } from "@/config/site";
import {
  SEO_LOCALITIES,
  SEO_CLASS_PAGES,
  getSeoLocalityPath,
  getSeoClassPath,
} from "@/data/seo-locations";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.7v8h3.3z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M22.5 6.9a2.8 2.8 0 0 0-2-2C18.8 4.4 12 4.4 12 4.4s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.1 2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.1zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.3 3.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 12.8c0-2.9-1.6-4.5-3.9-4.5-1.8 0-2.6 1-3 1.7V8.5h-3.3V19h3.3v-5.7c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V19h3.3v-6.2z" />
    </svg>
  ),
  Google: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5a4.7 4.7 0 0 1-2 3.1v2.6h3.3c1.9-1.8 3-4.4 3-7.5zM12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.6c-.9.6-2.1 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H2.9v2.7A10 10 0 0 0 12 22zM6.3 13.8a6 6 0 0 1 0-3.6V7.5H2.9a10 10 0 0 0 0 9l3.4-2.7zM12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9A10 10 0 0 0 2.9 7.5l3.4 2.7C7.1 7.8 9.4 6 12 6z" />
    </svg>
  ),
};

export function Footer() {
  const currentYear = 2026;
  const whatsappUrl = getWhatsAppUrl();
  const phoneUrl = getPhoneUrl();

  return (
    <footer className="bg-[#101D36] text-slate-200 border-t border-[#1E3154]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block" aria-label="Wellfind Academic home">
              <Image
                src="/horizontal-logo.png"
                alt="Wellfind Academic"
                width={220}
                height={56}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-[#35D0BA] text-sm italic font-medium pt-1">
              “{siteConfig.tagline}”
            </p>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              Wellfind Kids for Nursery, LKG and UKG. Wellfind Academic for Class 1 to 10. Teachers deliver the education, but Wellfind maintains the quality.
            </p>
            {siteConfig.socialLinks.length > 0 && (
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm" aria-label="Wellfind on social media">
                {siteConfig.socialLinks.map((profile) => (
                  <li key={profile.url}>
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-slate-300 hover:text-[#35D0BA] transition-colors"
                    >
                      {SOCIAL_ICONS[profile.label] ?? null}
                      <span>{profile.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-[#35D0BA] mb-3.5">
              Service Areas
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/patna"
                  className="text-slate-300 hover:text-[#35D0BA] transition-colors"
                >
                  Patna (All Areas)
                </Link>
              </li>
              {SEO_LOCALITIES.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={getSeoLocalityPath(area.slug)}
                    className="text-slate-300 hover:text-[#35D0BA] transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-[#35D0BA] mb-3.5">
              Classes &amp; Boards
            </h3>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs sm:text-sm">
              {SEO_CLASS_PAGES.map((cls) => (
                <li key={cls.slug} className="col-span-2">
                  <Link
                    href={getSeoClassPath(cls.slug)}
                    className="text-slate-300 hover:text-[#35D0BA] transition-colors"
                  >
                    {cls.name} Home Tutor
                  </Link>
                </li>
              ))}
              <li className="col-span-2">
                <Link
                  href="/classes"
                  className="text-slate-300 hover:text-[#35D0BA] transition-colors"
                >
                  Academic: Class 1 to 10
                </Link>
              </li>
              <li className="col-span-2">
                <Link
                  href="/courses"
                  className="text-slate-300 hover:text-[#35D0BA] transition-colors"
                >
                  Skill-Based Online Courses
                </Link>
              </li>
              <li className="col-span-2">
                <Link
                  href="/kids"
                  className="text-slate-300 hover:text-[#35D0BA] transition-colors"
                >
                  Wellfind Kids (Nursery, LKG, UKG)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-[#35D0BA] mb-3.5">
              Contact
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              {phoneUrl ? (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#35D0BA] shrink-0" />
                  <a href={phoneUrl} className="hover:text-white transition-colors">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              ) : null}

              {whatsappUrl ? (
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[#35D0BA] shrink-0" />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Inquiry Line
                  </a>
                </div>
              ) : null}

              {siteConfig.contact.email ? (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#35D0BA] shrink-0" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              ) : null}

              <div className="flex items-start gap-2 pt-1 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-[#35D0BA] shrink-0 mt-0.5" />
                <span>
                  Primary Service Area: Patna, Bihar (Kankarbagh, Danapur, Boring
                  Road, Raja Bazar, Hartali Mor &amp; surrounding sectors)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#1E3154] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <p>
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <span className="hidden sm:inline" aria-hidden="true">
              •
            </span>
            <a
              href="https://thebuilderstudio.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Powered by Builder Studio
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy/"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions/"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/verify/"
              className="hover:text-white transition-colors"
            >
              Verify Certificate
            </Link>
            <Link
              href="/delete-account/"
              className="hover:text-white transition-colors"
            >
              Delete Account
            </Link>
            <span>•</span>
            <Link
              href="/contact/"
              className="hover:text-white transition-colors"
            >
              Parent Inquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
