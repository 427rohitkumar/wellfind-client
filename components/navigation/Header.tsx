"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTutorEnquiryModal } from "@/components/inquiry/modal/TutorEnquiryModalContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

/**
 * Determine whether a navigation item is active based on the current pathname.
 * Handles trailing slashes, root matches, nested sub-routes, and locality home-tuition routes.
 */
function isNavActive(itemTitle: string, itemHref: string, currentPath: string | null): boolean {
  if (!currentPath) return false;

  // Normalize paths by removing trailing slash (except root "/")
  const normPath =
    currentPath.length > 1 && currentPath.endsWith("/")
      ? currentPath.slice(0, -1)
      : currentPath;
  const normHref =
    itemHref.length > 1 && itemHref.endsWith("/")
      ? itemHref.slice(0, -1)
      : itemHref;

  const titleLower = itemTitle.toLowerCase().trim();

  // 1. Home tab: only active on exact root "/"
  if (normHref === "/" || titleLower === "home") {
    return normPath === "/";
  }

  // 2. Home Tuition tab: active on /home-tuition, /home-tuition/*, /patna, and /patna/*
  if (titleLower === "home tuition") {
    return (
      normPath === "/home-tuition" ||
      normPath.startsWith("/home-tuition/") ||
      normPath === "/patna" ||
      normPath.startsWith("/patna/")
    );
  }

  // 3. Classes tab: active on /classes and any nested /classes/*
  if (titleLower === "classes") {
    return normPath === "/classes" || normPath.startsWith("/classes/");
  }

  // 4. Teacher tab: active on /join-as-teacher and any nested /join-as-teacher/*
  if (titleLower === "teacher" || titleLower === "teachers") {
    return (
      normPath === "/join-as-teacher" ||
      normPath.startsWith("/join-as-teacher/")
    );
  }

  // 5. About tab: active on /about and any nested /about/*
  if (titleLower === "about") {
    return normPath === "/about" || normPath.startsWith("/about/");
  }

  // 6. Contact tab: active on /contact and any nested /contact/*
  if (titleLower === "contact") {
    return normPath === "/contact" || normPath.startsWith("/contact/");
  }

  // Generic fallback prefix matching
  return normPath === normHref || normPath.startsWith(`${normHref}/`);
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const whatsappUrl = getWhatsAppUrl();
  const { openModal } = useTutorEnquiryModal();
  // On Wellfind Kids pages the header CTA goes to the Kids enquiry page, not the Academic tutor modal.
  const isKids = pathname === "/kids" || pathname?.startsWith("/kids/");
  const ctaHref = isKids ? "/kids/contact" : "/contact/#inquire";
  const ctaLabel = isKids ? "Kids Enquiry" : "Find a Tutor";

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#101D36] border-b border-[#1E3154]/40 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 md:h-20">
          {/* Logo (Dark mode for navy header) */}
          <div className="flex-shrink-0">
            <Link href="/" className="inline-flex items-center focus:outline-none">
              <Image
                src="/horizontal-logo.png"
                alt="Wellfind Academic"
                width={240}
                height={56}
                className="h-11 w-auto object-contain sm:h-12 md:h-[52px]"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation + CTA grouped on the right */}
          <div className="hidden xl:flex items-center gap-1 lg:gap-1.5">
            <nav
              aria-label="Main Navigation"
              className="flex items-center space-x-1 lg:space-x-1.5"
            >
              {siteConfig.navigation.map((item) => {
                const isActive = isNavActive(item.title, item.href, pathname);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-3.5 py-1.5 rounded-md text-xs lg:text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? "text-white bg-[#1B2B47] shadow-2xs font-semibold"
                        : "text-slate-300 hover:text-white hover:bg-[#1B2B47]/60"
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>

            {/* Divider */}
            <div className="w-px h-5 bg-white/15 mx-2 shrink-0" aria-hidden="true" />

            {/* CTA */}
            <Link
              href={ctaHref}
              data-open-tutor-modal={isKids ? undefined : "true"}
              onClick={(e) => {
                if (isKids) return;
                e.preventDefault();
                openModal();
              }}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-[#35D0BA] text-[#101D36] text-xs lg:text-sm font-bold hover:bg-[#2fc4af] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D0BA] shrink-0"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center xl:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D0BA]"
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="xl:hidden border-b border-[#1E3154] bg-[#101D36] shadow-xl px-4 pt-3 pb-6 space-y-3"
        >
          <div className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => {
              const isActive = isNavActive(item.title, item.href, pathname);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-[#1B2B47] text-white font-semibold"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#1E3154] flex flex-col gap-2.5">
            <Button
              variant="accent"
              size="lg"
              href={ctaHref}
              data-open-tutor-modal={isKids ? undefined : "true"}
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (isKids) return;
                e?.preventDefault();
                openModal();
              }}
              className="w-full justify-center"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
            {whatsappUrl && (
              <Button
                variant="outline"
                size="md"
                href={whatsappUrl}
                isExternal
                onClick={() => setMobileMenuOpen(false)}
                className="w-full justify-center !text-[#35D0BA] border-[#35D0BA]/40"
              >
                <MessageCircle className="w-4 h-4 text-[#35D0BA]" />
                Enquire on WhatsApp
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
