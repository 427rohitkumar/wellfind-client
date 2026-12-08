import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticePage, TopicPage, noteMetadata, pageMetadata } from "@/components/study/StudyArticle";
import { getStudyBook, getStudyPage, STUDY_BOARDS, STUDY_CLASSES } from "@/lib/study";

type Params = Promise<{ board: string; studentClass: string; subject: string; chapter: string; topic: string }>;

// Awaited before anything is sent, so a missing or private topic answers with a real 404.
export const instant = false;

const load = async (params: Params) => {
  const { board, studentClass, subject, chapter, topic } = await params;
  if (!STUDY_BOARDS.some((b) => b.slug === board) || !STUDY_CLASSES.some((c) => c.slug === studentClass)) return null;
  const [page, menu] = await Promise.all([getStudyPage(board, studentClass, subject, chapter, topic), getStudyBook(board, studentClass, subject)]);
  return page && menu ? { page, menu } : null;
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { page } = found;
  if (page.kind === "topic" && page.doc) return noteMetadata(page.doc);
  return pageMetadata(`${page.book.title}: Practice Questions, ${page.chapter.title}`, `Practice questions for Chapter ${page.chapter.number}, ${page.chapter.title}, in ${page.book.title}.`, page.chapter.practice?.path ?? page.chapter.path);
}

export default async function TopicRoute({ params }: { params: Params }) {
  const found = await load(params);
  if (!found) notFound();
  return found.page.kind === "practice" ? <PracticePage {...found} /> : <TopicPage {...found} />;
}
