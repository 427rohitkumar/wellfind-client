import React from "react";
import Link from "next/link";
import { ChevronDown, ListTree } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { StudyShell } from "@/components/study/StudyParts";
import { classPath, type BookInfo, type MenuChapter, type StudyNeighbour } from "@/lib/study";

/** The whole book: chapters open to their topics; the page being read is highlighted. */
export function BookMenu({ book, chapters, currentPath }: { book: BookInfo; chapters: MenuChapter[]; currentPath: string }) {
  const here = (path: string) => path === currentPath;
  return (
    <nav aria-label={`${book.title} contents`} className="text-sm">
      <Link href={book.path} className={`block rounded-lg px-3 py-2 font-bold text-[#101D36] hover:bg-[#F0FDFA] ${here(book.path) ? "bg-[#CCFBF1]" : ""}`} aria-current={here(book.path) ? "page" : undefined}>
        {book.title}
      </Link>
      <ul className="mt-1 space-y-0.5">
        {chapters.map((c) => {
          const open = currentPath === c.path || currentPath.startsWith(`${c.path}/`);
          return (
            <li key={c.number}>
              <details open={open} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 font-semibold text-[#1F2A44] hover:bg-[#F0FDFA] [&::-webkit-details-marker]:hidden">
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#53647D] -rotate-90 transition-transform group-open:rotate-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="text-[#53647D] font-medium">{c.number}.</span> {c.title}
                  </span>
                </summary>
                <ul className="ml-5 border-l border-[#D5DEEC] pl-2 py-0.5 space-y-0.5">
                  {c.topics.map((t) => (
                    <li key={t.id}>
                      <Link href={t.path} aria-current={here(t.path) ? "page" : undefined} className={`block rounded-md px-2.5 py-1.5 text-[13px] leading-snug ${here(t.path) ? "bg-[#CCFBF1] font-semibold text-[#0F766E]" : "text-[#344054] hover:bg-[#F0FDFA]"}`}>
                        {t.title}
                      </Link>
                    </li>
                  ))}
                  {c.practice && (
                    <li>
                      <Link href={c.practice.path} aria-current={here(c.practice.path) ? "page" : undefined} className={`block rounded-md px-2.5 py-1.5 text-[13px] italic leading-snug ${here(c.practice.path) ? "bg-[#CCFBF1] font-semibold text-[#0F766E]" : "text-[#344054] hover:bg-[#F0FDFA]"}`}>
                        Practice Questions ({c.practice.count})
                      </Link>
                    </li>
                  )}
                </ul>
              </details>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Menu on the left from large screens; a "Contents" drop-down on phones. Neither is printed. */
export function BookFrame({ book, chapters, currentPath, trail, children }: { book: BookInfo; chapters: MenuChapter[]; currentPath: string; trail: { label: string; href: string }[]; children: React.ReactNode }) {
  const crumbs = [{ label: "Study Material", href: "/study-material" }, { label: `${book.board} ${book.studentClass}`, href: classPath(book.board, book.studentClass) }, { label: book.subject, href: book.path }, ...trail];
  return (
    <StudyShell wide>
      <div className="study-print">
        <div className="no-print">
          <Breadcrumbs items={crumbs} />
        </div>
        <details className="no-print lg:hidden mt-3 rounded-2xl border border-[#D5DEEC] bg-white">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold text-[#101D36] [&::-webkit-details-marker]:hidden">
            <ListTree className="h-4 w-4 text-[#0F766E]" aria-hidden="true" /> Contents
          </summary>
          <div className="border-t border-[#D5DEEC] p-2 max-h-[60vh] overflow-auto">
            <BookMenu book={book} chapters={chapters} currentPath={currentPath} />
          </div>
        </details>
        <div className="mt-3 grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] items-start">
          <aside className="no-print hidden lg:block sticky top-24 max-h-[calc(100vh-7rem)] overflow-auto rounded-2xl border border-[#D5DEEC] bg-white p-2">
            <BookMenu book={book} chapters={chapters} currentPath={currentPath} />
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </StudyShell>
  );
}

const WORD = { topic: "topic", practice: "practice" } as const;

/** Previous and next page of the book, in reading order. */
export function PrevNext({ prev, next }: { prev: StudyNeighbour | null; next: StudyNeighbour | null }) {
  if (!prev && !next) return null;
  const card = (n: StudyNeighbour, side: "Previous" | "Next") => (
    <Link href={n.path} className={`rounded-2xl border border-[#D5DEEC] bg-white p-4 text-sm hover:border-[#35D0BA] ${side === "Next" ? "sm:text-right" : ""}`}>
      <span className="block text-xs text-[#53647D]">
        {side} {WORD[n.kind]}
        {n.chapterNumber ? ` · Chapter ${n.chapterNumber}` : ""}
      </span>
      <span className="font-semibold text-[#101D36]">{n.title}</span>
    </Link>
  );
  return (
    <nav aria-label="Previous and next" className="no-print mt-5 grid gap-3 sm:grid-cols-2">
      {prev ? card(prev, "Previous") : <span />}
      {next && card(next, "Next")}
    </nav>
  );
}
