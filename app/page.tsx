import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { generalFaqs } from "@/content/faqs";
import { googleReviews, googleReviewsSummary } from "@/content/googleReviews";
import {
  JsonLd,
  buildFaqJsonLd,
  buildReviewsJsonLd,
  buildVideoJsonLd,
} from "@/components/JsonLd";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { WhatsAppCTA } from "@/components/inquiry/WhatsAppCTA";
import { HowItWorksProcess } from "@/components/home/HowItWorksProcess";
import { WellfindOverviewVideoSection } from "@/components/home/WellfindOverviewVideoSection";
import { ManagedLearningJourneySection } from "@/components/home/ManagedLearningJourneySection";
import { AssessmentTestSection } from "@/components/home/AssessmentTestSection";
import { HeroSection } from "@/components/home/HeroSection";
import { DivisionsSection } from "@/components/home/DivisionsSection";
import { CampaignBannerSlider } from "@/components/home/CampaignBannerSlider";
import { TrustMetricsSection } from "@/components/home/TrustMetricsSection";
import { ProgressTrackingSection } from "@/components/home/ProgressTrackingSection";
import { PatnaLocationsSection } from "@/components/home/PatnaLocationsSection";
import { GoogleReviewsSection } from "@/components/home/GoogleReviewsSection";
import { TeachersSection } from "@/components/home/TeachersSection";
import { TeacherProfileReviewSection } from "@/components/home/TeacherProfileReviewSection";
import { TeacherNetworkPreviewSection } from "@/components/home/TeacherNetworkPreviewSection";

export const metadata: Metadata = {
  title: {
    absolute: "Home Tuition in Patna, Nursery to Class 10 | Wellfind Academic",
  },
  description:
    "Managed one-to-one home learning in Patna: Wellfind Kids for Nursery, LKG & UKG and Wellfind Academic for Class 1 to 10 (CBSE, ICSE, Bihar Board).",
  keywords: [
    "home tuition in Patna",
    "home tutor in Patna",
    "one-to-one education",
    "Class 1 to 10 home tuition Patna",
    "Wellfind Kids",
    "managed home education",
    "Wellfind Academic",
    "Wellfind Academic reviews",
    "home tutor in Patna reviews",
    "best home tuition in Patna",
  ],
  alternates: {
    canonical: "https://www.wellfindacademic.com/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.wellfindacademic.com/",
    title: "Home Tuition in Patna, Nursery to Class 10 | Wellfind Academic",
    description:
      "Wellfind Kids for Nursery, LKG and UKG, and Wellfind Academic for Class 1 to 10: managed one-to-one home learning in Patna.",
    siteName: "Wellfind Academic",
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
    title: "Home Tuition in Patna, Nursery to Class 10 | Wellfind Academic",
    description:
      "Wellfind Kids for Nursery, LKG and UKG, and Wellfind Academic for Class 1 to 10: managed one-to-one home learning in Patna.",
    images: ["https://www.wellfindacademic.com/OG-Image-v2.png"],
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <JsonLd
        data={[
          buildFaqJsonLd(generalFaqs),
          buildReviewsJsonLd(googleReviews, googleReviewsSummary),
          buildVideoJsonLd({
            name: "Home Tuition in Patna | Wellfind Academic (Wellfind Patna)",
            description:
              "Wellfind Academic offers managed one-to-one home tuition in Patna. See how we evaluate teachers, match the right home tutor in Patna, and track every session.",
            thumbnailUrl: "https://i.ytimg.com/vi/qfipP3Yv75Y/maxresdefault.jpg",
            uploadDate: "2026-11-30T00:00:00+05:30",
            contentUrl: "https://youtu.be/qfipP3Yv75Y",
            embedUrl: "https://www.youtube.com/embed/qfipP3Yv75Y",
          }),
          buildVideoJsonLd({
            name: "Wellfind Growth Checkup | Diagnostic Student Assessment (Online ₹49 / Offline ₹99) | Wellfind Academic",
            description:
              "Just like a doctor checks before prescribing, Wellfind Growth Checkup checks your child's Academic basics, logical reasoning, Creativity, and Focus before matching the right home tutor in Patna.",
            thumbnailUrl: "https://i.ytimg.com/vi/Nf91NTCJ3_g/maxresdefault.jpg",
            uploadDate: "2026-12-02T00:00:00+05:30",
            contentUrl: "https://youtu.be/Nf91NTCJ3_g",
            embedUrl: "https://www.youtube.com/embed/Nf91NTCJ3_g",
          }),
        ]}
      />

      {/* SECTION 1: HERO (Pixel-Perfect Figma Reference Implementation) */}
      <HeroSection />

      {/* SECTION 1A: THE TWO DIVISIONS */}
      <DivisionsSection />

      {/* CAMPAIGN BANNER SLIDER (Board Exam 2027, Coding & AI, AI Video Editing) */}
      <CampaignBannerSlider />

      {/* SECTION 2: HOW IT WORKS (Visual 4-Step Student & Parent Journey) */}
      <HowItWorksProcess />

      {/* SECTION 2A: ALL ABOUT WELLFIND OVERVIEW VIDEO */}
      <WellfindOverviewVideoSection />

      {/* SECTION 3: MANAGED ONE-TO-ONE EDUCATION MODEL */}
      <ManagedLearningJourneySection />

      {/* SECTION 4: TRUST METRICS (Key Credibility Figures) */}
      <TrustMetricsSection />

      {/* SECTION 4B: OPTIONAL ASSESSMENT TEST SHOWCASE */}
      <AssessmentTestSection />

      {/* SECTION 5: PATNA LOCATIONS (Wellfind Teachers Active Across Patna) */}
      <PatnaLocationsSection />

      {/* SECTION 5B: GOOGLE REVIEWS (Verified Parent & Student Feedback) */}
      <GoogleReviewsSection />

      {/* SECTION 6: PROGRESS TRACKING (Academic Growth & Infographic Cards) */}
      <ProgressTrackingSection />

      {/* SECTION 6: TEACHERS & 100% REPLACEMENT GUARANTEE */}
      <TeachersSection />

      {/* SECTION 7: TEACHER PROFILE REVIEW JOURNEY */}
      <TeacherProfileReviewSection />

      {/* SECTION 8: SECONDARY TEACHER NETWORK PREVIEW */}
      <TeacherNetworkPreviewSection />

      {/* SECTION 9: FAQS */}
      <section className="py-16 md:py-24 bg-white border-b border-[#D7E2EE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Got Questions?"
            title="Frequently Asked Questions"
            description="Clear answers to common questions parents ask about our home tuition matching in Patna."
          />

          <Accordion items={generalFaqs} />

          <div className="mt-10 p-5 rounded-xl bg-[#EAF0F8] border border-[#D7E2EE] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-[#344054] text-center sm:text-left">
              <span className="font-semibold text-[#101D36] block">
                Have a specific question not listed here?
              </span>
              <span>Speak directly with our team or send your inquiry.</span>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <WhatsAppCTA size="sm" variant="accent" label="Ask on WhatsApp" />
              <Button variant="secondary" size="sm" href="/contact/">
                Contact Form
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL INQUIRY CTA & EMBEDDED FORM */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#EAF0F8] to-white" id="inquire">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge variant="subtle" size="md" className="mb-3">
              Get Started Today
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101D36] tracking-tight">
              Looking for a Suitable Home Tutor?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#53647D] max-w-xl mx-auto">
              Share your requirements with Wellfind Academic. We will review
              teacher availability in your Patna locality and connect with you.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
