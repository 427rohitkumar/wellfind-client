import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { siteConfig, getWhatsAppUrl, getPhoneUrl } from "@/config/site";
import {
  SEO_LOCALITIES,
  SEO_CLASS_PAGES,
  getSeoLocalityPath,
  getSeoClassPath,
} from "@/data/seo-locations";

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
            <Logo variant="full" theme="dark" symbolSize={40} />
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
                    <a href={profile.url} target="_blank" rel="me noopener noreferrer" className="font-semibold text-slate-300 hover:text-[#35D0BA] transition-colors">
                      {profile.label}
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
