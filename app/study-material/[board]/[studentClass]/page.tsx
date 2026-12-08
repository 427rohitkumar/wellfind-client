import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LOAD_FAILED, NoteList, StudyMessage, StudyShell } from "@/components/study/StudyParts";
import { classPath, getStudyList, STUDY_BOARDS, STUDY_CLASSES, subjectPath, type StudyItem } from "@/lib/study";
import { siteConfig } from "@/config/site";

type Params = Promise<{ board: string; studentClass: string }>;

export const instant = false;

export function generateStaticParams() {
  return STUDY_BOARDS.flatMap((b) => STUDY_CLASSES.map((c) => ({ board: b.slug, studentClass: c.slug })));
}

const find = ({ board, studentClass }: { board: string; studentClass: string }) => ({
  board: STUDY_BOARDS.find((b) => b.slug === board),
  studentClass: STUDY_CLASSES.find((c) => c.slug === studentClass),
});

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { board, studentClass } = find(await params);
  if (!board || !studentClass) return {};
  const path = classPath(board.name, studentClass.name);
  const title = `${board.name} ${studentClass.name} Study Material and Notes | Wellfind Academic`;
  const description = `Chapter-wise ${board.name} ${studentClass.name} notes, worksheets and videos. Read online or print.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: siteConfig.name, title, description, url: `${siteConfig.url}${path}`, images: [siteConfig.ogImage] },
  };
}

async function Notes({ board, studentClass }: { board: string; studentClass: string }) {
  await connection();
  const items = await getStudyList({ track: "school", board, studentClass }).catch(() => null);
  if (!items) return <StudyMessage>{LOAD_FAILED}</StudyMessage>;
  if (!items.length) return <StudyMessage>Notes for {board} {studentClass} are being prepared.</StudyMessage>;

  const subjects = new Map<string, StudyItem[]>();
  for (const item of items) {
    const key = item.subjectSlug;
    subjects.set(key, [...(subjects.get(key) ?? []), item]);
  }
  const groups = [...subjects.entries()].sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="space-y-10">
      {groups.length > 1 && (
        <nav aria-label="Subjects" className="flex flex-wrap gap-2">
          {groups.map(([key, list], i) => (
            <a key={key} href={`#subject-${i}`} className="rounded-full border border-[#D5DEEC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#101D36] hover:border-[#35D0BA]">
              {list[0].subject}
            </a>
          ))}
        </nav>
      )}
      {groups.map(([key, list], i) => (
        <section key={key} id={`subject-${i}`} className="scroll-mt-28">
          <h2 className="text-xl font-bold text-[#101D36] mb-3"><Link href={subjectPath(board, studentClass, key)} className="hover:text-[#0F766E]">{list[0].subject}</Link></h2>
          <NoteList items={list} unit="Chapter" />
        </section>
      ))}
    </div>
  );
}

export default async function ClassStudyPage({ params }: { params: Params }) {
  const { board, studentClass } = find(await params);
  if (!board || !studentClass) notFound();

  return (
    <StudyShell>
      <Breadcrumbs items={[{ label: "Study Material", href: "/study-material" }, { label: `${board.name} ${studentClass.name}`, href: classPath(board.name, studentClass.name) }]} />
      <header className="py-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#101D36]">{board.name} {studentClass.name} Study Material</h1>
        <nav aria-label="Other boards" className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#53647D]">Board:</span>
          {STUDY_BOARDS.map((b) => (
            <Link key={b.slug} href={classPath(b.name, studentClass.name)} aria-current={b.slug === board.slug ? "page" : undefined} className={`rounded-full border px-3 py-1 font-semibold ${b.slug === board.slug ? "border-[#101D36] bg-[#101D36] text-white" : "border-[#D5DEEC] bg-white text-[#101D36]"}`}>
              {b.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Other classes" className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#53647D]">Class:</span>
          {STUDY_CLASSES.map((c, i) => (
            <Link key={c.slug} href={classPath(board.name, c.name)} aria-label={c.name} aria-current={c.slug === studentClass.slug ? "page" : undefined} className={`min-w-8 rounded-full border px-2.5 py-1 text-center font-semibold ${c.slug === studentClass.slug ? "border-[#101D36] bg-[#101D36] text-white" : "border-[#D5DEEC] bg-white text-[#101D36]"}`}>
              {i + 1}
            </Link>
          ))}
        </nav>
      </header>
      <Suspense fallback={<StudyMessage>Loading notes…</StudyMessage>}>
        <Notes board={board.name} studentClass={studentClass.name} />
      </Suspense>
    </StudyShell>
  );
}
