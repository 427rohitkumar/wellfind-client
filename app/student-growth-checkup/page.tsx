import React from "react";
import type { Metadata } from "next";
import { JsonLd, buildFaqJsonLd, buildVideoJsonLd } from "@/components/JsonLd";
import { AssessmentTestDetailView } from "@/components/assessment/AssessmentTestDetailView";
import { assessmentFaqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Wellfind Student Growth Checkup (Online ₹49 / Offline ₹99)",
  description:
    "Just like a doctor checks before prescribing, Wellfind Student Growth Checkup evaluates Academic, Creativity, Logical Reasoning, and Mental Focus to match the best-fit home tutor in Patna.",
  alternates: {
    canonical: "https://www.wellfindacademic.com/student-growth-checkup",
  },
  openGraph: {
    images: ["https://www.wellfindacademic.com/OG-Image-v2.png"],
    title: "Wellfind Student Growth Checkup | Diagnose First, Teach With Clarity",
    description:
      "Online ₹49 & Offline ₹99 diagnostic student growth checkup covering Academic, Creativity, Logical Reasoning, and Mental Focus for Class 1 to 10 students in Patna.",
    url: "https://www.wellfindacademic.com/student-growth-checkup",
    type: "website",
  },
};

export default function StudentGrowthCheckupPage() {
  return (
    <>
      <JsonLd
        data={[
          buildFaqJsonLd(assessmentFaqs),
          buildVideoJsonLd({
            name: "Wellfind Student Growth Checkup | Diagnostic Student Assessment | Wellfind Academic",
            description:
              "Just like a doctor checks before prescribing, Wellfind Student Growth Checkup checks your child's Academic basics, logical reasoning, Creativity, and Focus before matching the right home tutor in Patna.",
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
