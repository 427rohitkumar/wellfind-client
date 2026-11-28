import React from "react";
import type { Metadata } from "next";
import { JsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { AssessmentTestDetailView } from "@/components/assessment/AssessmentTestDetailView";
import { assessmentFaqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Student Assessment Test (Online ₹49 / Offline ₹99) | Wellfind Academic",
  description:
    "Discover where your child stands before home tuition begins. Wellfind's holistic assessment evaluates Academic, Creativity, IQ, and Mental Level to match the best-fit teacher in Patna.",
  alternates: {
    canonical: "https://www.wellfindacademic.com/assessment-test",
  },
  openGraph: {
    title: "Wellfind Student Assessment Test | Know Your Level, Find Your Best Teacher",
    description:
      "Online ₹49 & Offline ₹99 holistic assessment covering Academic, Creativity, IQ, and Mental Level for UKG to Class 10 students in Patna.",
    url: "https://www.wellfindacademic.com/assessment-test",
    type: "website",
  },
};

export default function AssessmentTestPage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(assessmentFaqs)} />
      <AssessmentTestDetailView />
    </>
  );
}
