import React, { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { NoteList, StudyShell } from "@/components/study/StudyParts";
import { coursePath, getStudyCatalog, getStudyList, slugify } from "@/lib/study";

type Params = Promise<{ course: string }>;

export const instant = false;

const findCourse = cache(async (slug: string) => (await getStudyCatalog()).courses.find((c) => slugify(c.courseName) === slug));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const course = await findCourse((await params).course);
  if (!course) return {};
  return {
    title: { absolute: `${course.courseName}: ${course.courseCategory} Lessons | Wellfind Academic` },
    description: `Lessons of the ${course.courseName} course: notes and videos to read online or print.`,
    alternates: { canonical: coursePath(course.courseName) },
  };
}

export default async function CoursePage({ params }: { params: Params }) {
  const course = await findCourse((await params).course);
  if (!course) notFound();
  const lessons = await getStudyList({ track: "course", courseName: course.courseName });

  return (
    <StudyShell>
      <Breadcrumbs items={[{ label: "Study Material", href: "/study-material" }, { label: course.courseName, href: coursePath(course.courseName) }]} />
      <header className="py-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">{course.courseCategory}</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#101D36]">{course.courseName}</h1>
      </header>
      <NoteList items={lessons} unit="Lesson" />
    </StudyShell>
  );
}
