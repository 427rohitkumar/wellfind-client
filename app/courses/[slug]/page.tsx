import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { fetchPublicCourseDetail } from "@/lib/courses";
import { CourseDetailClient } from "@/components/courses/CourseDetailClient";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = await fetchPublicCourseDetail(slug);
  if (!detail) {
    return { title: "Course Not Found | Wellfind Academic" };
  }
  const { course } = detail;
  const title = `${course.title} | Wellfind Academic`;
  const description =
    course.subtitle ||
    detail.studyCourse?.description ||
    `Learn ${course.title} online with structured modules, English/Hinglish notes, audio lessons, and practice questions.`;

  return {
    title: { absolute: title },
    description,
    keywords: [
      course.title,
      course.category,
      course.domain || "",
      "Wellfind Academic online course",
      ...(Array.isArray(course.toolsCovered) ? course.toolsCovered : []),
    ].filter(Boolean),
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      title,
      description,
      url: `${siteConfig.url}/courses/${course.slug}`,
      images: course.thumbnail ? [course.thumbnail] : [siteConfig.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: course.thumbnail ? [course.thumbnail] : [siteConfig.ogImage],
    },
  };
}

export default async function PublicCourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = await fetchPublicCourseDetail(slug);
  if (!detail) notFound();

  const { course, studyCourse, syllabus } = detail;
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description:
      course.subtitle ||
      studyCourse?.description ||
      `${course.title} online skill course by Wellfind Academic.`,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: Number(course.salePrice ?? 0),
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/courses/${course.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseLd) }}
      />
      <CourseDetailClient
        course={course}
        studyCourseDescription={studyCourse?.description || ""}
        syllabus={syllabus}
      />
    </>
  );
}
