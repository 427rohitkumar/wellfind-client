import React from "react";
import type { Metadata } from "next";
import { JsonLd, buildFaqJsonLd, buildVideoJsonLd } from "@/components/JsonLd";
import { AssessmentTestDetailView } from "@/components/assessment/AssessmentTestDetailView";
import { assessmentFaqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Wellfind Growth Checkup (Online ₹49 / Offline ₹99) | Wellfind Academic",
  description:
    "Just like a doctor checks before prescribing, Wellfind Growth Checkup evaluates Academic, Creativity, IQ, and Mental Focus to match the best-fit home tutor in Patna.",
  alternates: {
    canonical: "https://www.wellfindacademic.com/assessment-test",
  },
  openGraph: {
    title: "Wellfind Growth Checkup | Diagnose First, Teach With Clarity",
    description:
      "Online ₹49 & Offline ₹99 diagnostic growth checkup covering Academic, Creativity, IQ, and Mental Focus for UKG to Class 10 students in Patna.",
    url: "https://www.wellfindacademic.com/assessment-test",
    type: "website",
  },
};

export default function AssessmentTestPage() {
  return (
    <>
      <JsonLd
        data={[
          buildFaqJsonLd(assessmentFaqs),
          buildVideoJsonLd({
            name: "Wellfind Growth Checkup | Diagnostic Student Assessment | Wellfind Academic",
            description:
              "Just like a doctor checks before prescribing, Wellfind Growth Checkup diagnoses your child's Academic basics, IQ, Creativity, and Focus before matching the right home tutor in Patna.",
            thumbnailUrl: "https://i.ytimg.com/vi/Nf91NTCJ3_g/maxresdefault.jpg",
            uploadDate: "2026-12-02T00:00:00+05:30",
            contentUrl: "https://youtu.be/Nf91NTCJ3_g",
            embedUrl: "https://www.youtube.com/embed/Nf91NTCJ3_g",
          }),
        ]}
      />
      <AssessmentTestDetailView />
    </>
  );
}
