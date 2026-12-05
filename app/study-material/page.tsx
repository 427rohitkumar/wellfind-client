import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LOAD_FAILED, StudyMessage, StudyShell } from "@/components/study/StudyParts";
import { classPath, coursePath, getStudyCatalog, STUDY_BOARDS, STUDY_CLASSES, type StudyCatalog } from "@/lib/study";
import { siteConfig } from "@/config/site";

const TITLE = "Study Material for Class 1 to 10: Notes and Videos | Wellfind Academic";
const DESCRIPTION =
  "Free class-wise and board-wise study notes and videos for CBSE, ICSE and Bihar Board, Class 1 to 10. Read online or print. Online course lessons are listed separately.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/study-material" },
  openGraph: { type: "website", locale: "en_IN", siteName: siteConfig.name, title: TITLE, description: DESCRIPTION, url: `${siteConfig.url}/study-material`, images: [siteConfig.ogImage] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [siteConfig.ogImage] },
};

/** The class links are always in the page; counts and courses arrive from the API. */
function Boards({ catalog }: { catalog?: StudyCatalog }) {
  return (
    <div className="space-y-8">
      {STUDY_BOARDS.map((board) => {
        const found = catalog?.boards.find((b) => b.board === board.name);
        return (
          <section key={board.slug} aria-labelledby={`board-${board.slug}`}>
            <h2 id={`board-${board.slug}`} className="text-xl font-bold text-[#101D36] mb-3">{board.name}</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {STUDY_CLASSES.map((c) => {
                const total = found?.classes.find((x) => x.studentClass === c.name)?.total ?? 0;
                return (
                  <li key={c.slug}>
                    <Link href={classPath(board.name, c.name)} className="block rounded-2xl border border-[#D5DEEC] bg-white p-4 text-center hover:border-[#35D0BA] transition-colors">
                      <span className="block text-sm font-semibold text-[#101D36]">{c.name}</span>
                      <span className="block text-xs text-[#53647D] mt-1">{!catalog ? "\u00a0" : total ? `${total} note${total > 1 ? "s" : ""}` : "Coming soon"}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

async function Library() {
  await connection();
  const catalog = await getStudyCatalog().catch(() => null);
  if (!catalog) {
    return (
      <div className="space-y-6">
        <StudyMessage>{LOAD_FAILED}</StudyMessage>
        <Boards />
      </div>
    );
  }
  return (
    <div className="space-y-12">
      <Boards catalog={catalog} />
      <section id="online-courses" aria-labelledby="courses-heading">
        <h2 id="courses-heading" className="text-xl font-bold text-[#101D36] mb-1">Online courses</h2>
        <p className="text-sm text-[#53647D] mb-4">Skills beyond the school syllabus, such as coding and video editing.</p>
        {catalog.courses.length === 0 ? (
          <StudyMessage>Course lessons are being prepared.</StudyMessage>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-3">
            {catalog.courses.map((course) => (
              <li key={course.courseName}>
                <Link href={coursePath(course.courseName)} className="block h-full rounded-2xl border border-[#D5DEEC] bg-white p-4 hover:border-[#35D0BA] transition-colors">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-[#0F766E]">{course.courseCategory}</span>
                  <span className="block text-sm font-semibold text-[#101D36] mt-1">{course.courseName}</span>
                  <span className="block text-xs text-[#53647D] mt-1">{course.lessons} lesson{course.lessons > 1 ? "s" : ""}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default function StudyMaterialPage() {
  return (
    <StudyShell>
      <Breadcrumbs items={[{ label: "Study Material", href: "/study-material" }]} />
      <header className="py-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101D36]">Study Material</h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#53647D]">
          Choose your board and class to read chapter notes, worksheets and videos. Every note can be read here or printed.
        </p>
      </header>
      <Suspense fallback={<Boards />}>
        <Library />
      </Suspense>
    </StudyShell>
  );
}
