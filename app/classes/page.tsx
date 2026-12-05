import React from "react";
import type { Metadata } from "next";
import { academicClasses, siteConfig } from "@/config/site";
import { JsonLd, buildServiceJsonLd } from "@/components/JsonLd";
import { AcademicManagementSection } from "@/components/classes/AcademicManagementSection";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { ClassesHeroSection } from "@/components/classes/ClassesHeroSection";
import { QuickClassSelectionSection } from "@/components/classes/QuickClassSelectionSection";
import { SubjectsWeCoverSection } from "@/components/classes/SubjectsWeCoverSection";

const TITLE = "Class 1 to 10 Home Tuition in Patna | Wellfind Academic";
const DESCRIPTION =
  "Wellfind Academic manages one-to-one home tuition for Class 1 to 10 in Patna: requirement, assessment, teacher matching, 2-day demo, weekly tests and progress review.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/classes" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/classes`,
    images: [siteConfig.ogImage],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [siteConfig.ogImage] },
};

export default function ClassesOverviewPage() {
  return (
    <div className="flex flex-col">
      <JsonLd
        data={buildServiceJsonLd({
          name: `Wellfind Academic: ${academicClasses[0].label} to ${academicClasses.at(-1)?.label} home tuition`,
          description: DESCRIPTION,
          path: "/classes",
          areaName: "Patna",
        })}
      />

      {/* 1. HERO SECTION & FEATURE STRIP */}
      <ClassesHeroSection />

      {/* 2. QUICK CLASS SELECTION SECTION */}
      <QuickClassSelectionSection />

      <AcademicManagementSection subject="Class 1 to 10" showStages />

      {/* 3. SUBJECTS WE COVER SECTION */}
      <SubjectsWeCoverSection />

      {/* 4. TUTOR ENQUIRY FORM */}
      <section className="py-14 sm:py-18 lg:py-20 bg-white" id="inquire">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
