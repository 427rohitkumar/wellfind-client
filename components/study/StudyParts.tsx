import React from "react";
import Link from "next/link";
import { FileText, PlayCircle } from "lucide-react";
import type { StudyItem } from "@/lib/study";

export function StudyShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return <div className={`${wide ? "max-w-7xl" : "max-w-5xl"} mx-auto w-full px-4 sm:px-6 lg:px-8 pb-16`}>{children}</div>;
}

export function StudyMessage({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border border-[#D5DEEC] bg-white px-5 py-6 text-sm text-[#53647D]">{children}</p>;
}

export const LOAD_FAILED = "Study material could not be loaded just now. Please refresh the page in a little while.";

/** Notes of one subject or course, already in chapter or lesson order. */
export function NoteList({ items, unit }: { items: StudyItem[]; unit: "Chapter" | "Lesson" }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.id}>
          <Link href={item.path} className="flex h-full gap-3 rounded-2xl border border-[#D5DEEC] bg-white p-4 hover:border-[#35D0BA] transition-colors">
            {item.videoCount > 0 ? (
              <PlayCircle className="w-5 h-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            ) : (
              <FileText className="w-5 h-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            )}
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[#101D36]">{item.title}</span>
              <span className="block text-xs text-[#53647D] mt-1">
                {item.chapterNumber ? `${unit} ${item.chapterNumber}: ` : ""}
                {item.chapterTitle} · {item.contentType}
                {item.videoCount > 0 ? ` · ${item.videoCount} video${item.videoCount > 1 ? "s" : ""}` : ""}{item.readingMinutes ? ` · ${item.readingMinutes} min read` : ""}
              </span>
              {item.summary && <span className="block text-xs text-[#53647D] mt-1.5 line-clamp-2">{item.summary}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
