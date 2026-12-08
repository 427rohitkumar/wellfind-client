import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { fetchPublicCourses } from "@/lib/courses";
import { CoursesCatalogClient } from "@/components/courses/CoursesCatalogClient";

export const instant = false;

const TITLE = "Skill-Based Online Courses (Coding, Video Editing & More) | Wellfind Academic";
const DESCRIPTION =
  "Explore practical skill-based online courses by Wellfind Academic: C Programming, coding, video editing, and career-ready mastery with structured lessons, audio notes, and certificates.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Wellfind Academic courses",
    "skill based courses online",
    "C programming course",
    "coding courses Patna",
    "video editing course",
    "Wellfind online courses",
  ],
  alternates: { canonical: "/courses" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/courses`,
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [siteConfig.ogImage],
  },
};

export default async function SkillCoursesPage() {
  const courses = await fetchPublicCourses();

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Wellfind Academic Skill-Based Online Courses",
    itemListElement: courses.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `${siteConfig.url}/courses/${c.slug}`,
      name: c.title,
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />

      {/* Slim Hero Banner with Left Skill-Learning Illustration */}
      <section className="overflow-hidden border-b border-[#1E3154] bg-[#101D36] px-4 py-8 text-white sm:px-6 sm:py-9 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
          <div className="relative hidden h-28 w-40 shrink-0 items-center justify-center rounded-2xl border border-[#35D0BA]/25 bg-[#1B2B47]/80 p-1.5 shadow-lg sm:flex md:h-32 md:w-48">
            <Image
              src="/Collaborative-Student-Study-Duo.png"
              alt="Skill-based online learning"
              width={192}
              height={128}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#35D0BA]">
              Wellfind Academic • Programs
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Skill-Based Online Courses
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-300">
              Practical, career-focused courses in coding, programming, video
              editing, and digital skills — with English &amp; Hinglish notes,
              audio lessons, and practice questions.
            </p>
          </div>
        </div>
      </section>

      <CoursesCatalogClient initialCourses={courses} />
    </div>
  );
}
