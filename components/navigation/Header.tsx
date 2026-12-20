"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, ArrowUpRight, ChevronDown, Baby, GraduationCap, Laptop, ClipboardCheck, Info, Newspaper, Phone, MessageSquareHeart, type LucideIcon } from "lucide-react";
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

  if (titleLower === "about us") {
    return normPath === "/about" || normPath.startsWith("/about/");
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

/** Dropdown icon and tile colour per link. */
const MENU_ART: Record<string, { icon: LucideIcon; tone: string }> = {
  "/kids": { icon: Baby, tone: "bg-[#FFE9E9] text-[#C2413B]" },
  "/classes": { icon: GraduationCap, tone: "bg-[#E3F8F3] text-[#0F6F63]" },
  "/courses": { icon: Laptop, tone: "bg-[#E8EEFB] text-[#1E3A8A]" },
  "/student-growth-checkup": { icon: ClipboardCheck, tone: "bg-[#FFF1D6] text-[#8A5A00]" },
  "/blogs": { icon: Newspaper, tone: "bg-[#E3F8F3] text-[#0F6F63]" },
  "/about": { icon: Info, tone: "bg-[#E8EEFB] text-[#1E3A8A]" },
  "/contact": { icon: Phone, tone: "bg-[#E3F8F3] text-[#0F6F63]" },
  "/feedback": { icon: MessageSquareHeart, tone: "bg-[#FFE9E9] text-[#C2413B]" },
};

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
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
      if (e.key !== "Escape") return;
      setMobileMenuOpen(false);
      setOpenGroup(null);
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
          <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
            <nav
              aria-label="Main Navigation"
              className="flex items-center space-x-1 lg:space-x-1.5"
            >
              {siteConfig.navigation.map((item) => {
                const linkClass = (active: boolean) =>
                  `px-3.5 py-1.5 rounded-md text-xs lg:text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                    active
                      ? "text-white bg-[#1B2B47] shadow-2xs font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-[#1B2B47]/60"
                  }`;

                if (!item.children) {
                  const href = item.href ?? "/";
                  const isActive = isNavActive(item.title, href, pathname);
                  return (
                    <Link key={item.title} href={href} aria-current={isActive ? "page" : undefined} className={linkClass(isActive)}>
                      {item.title}
                    </Link>
                  );
                }

                const isOpen = openGroup === item.title;
                const groupActive = item.children.some((child) => isNavActive(child.title, child.href, pathname));
                return (
                  <div
                    key={item.title}
                    className="relative"
                    onMouseEnter={() => setOpenGroup(item.title)}
                    onMouseLeave={() => setOpenGroup(null)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) setOpenGroup(null);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenGroup(item.title)}
                      className={`${linkClass(groupActive)} inline-flex items-center gap-1 cursor-pointer`}
                    >
                      {item.title}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    {/* Always in the DOM so crawlers see the links */}
                    <div
                      className={`absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 transition-all duration-200 motion-reduce:transition-none ${
                        isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                      }`}
                    >
                      <span aria-hidden="true" className="absolute left-1/2 top-1.5 h-3 w-3 -translate-x-1/2 rotate-45 bg-white" />
                      <ul className="relative space-y-1 rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/5">
                        {item.children.map((child) => {
                          const isActive = isNavActive(child.title, child.href, pathname);
                          const art = MENU_ART[child.href];
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setOpenGroup(null)}
                                aria-current={isActive ? "page" : undefined}
                                className={`flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#EAF0F8] ${isActive ? "bg-[#EAF0F8]" : ""}`}
                              >
                                {art && (
                                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${art.tone}`}>
                                    <art.icon className="h-5 w-5" aria-hidden="true" />
                                  </span>
                                )}
                                <span className="flex flex-col">
                                  <span className="text-sm font-bold text-[#101D36]">{child.title}</span>
                                  <span className="text-xs text-[#53647D]">{child.description}</span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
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
          <div className="flex items-center md:hidden">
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
          className="md:hidden border-b border-[#1E3154] bg-[#101D36] shadow-xl px-4 pt-3 pb-6 space-y-3"
        >
          <div className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => {
              const links = item.children ?? [{ title: item.title, href: item.href ?? "/" }];

              return (
                <div key={item.title} className="flex flex-col space-y-1">
                  {item.children && (
                    <p className="px-3.5 pt-2 text-xs font-bold uppercase tracking-wider text-[#35D0BA]">
                      {item.title}
                    </p>
                  )}
                  {links.map((link) => {
                    const isActive = isNavActive(link.title, link.href, pathname);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors duration-150 ${
                          isActive
                            ? "bg-[#1B2B47] text-white font-semibold"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {link.title}
                      </Link>
                    );
                  })}
                </div>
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
