import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterPage, pageMetadata } from "@/components/study/StudyArticle";
import { getStudyBook, getStudyPage, STUDY_BOARDS, STUDY_CLASSES } from "@/lib/study";

type Params = Promise<{ board: string; studentClass: string; subject: string; chapter: string }>;

// Awaited before anything is sent, so a missing chapter answers with a real 404.
export const instant = false;

const load = async (params: Params) => {
  const { board, studentClass, subject, chapter } = await params;
  if (!STUDY_BOARDS.some((b) => b.slug === board) || !STUDY_CLASSES.some((c) => c.slug === studentClass)) return null;
  const [page, menu] = await Promise.all([getStudyPage(board, studentClass, subject, chapter), getStudyBook(board, studentClass, subject)]);
  return page && menu ? { page, menu } : null;
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { chapter, book } = found.page;
  return pageMetadata(`${book.title}: Chapter ${chapter.number} ${chapter.title}`, `Topics and practice questions of Chapter ${chapter.number}, ${chapter.title}, in ${book.title}.`, chapter.path);
}

export default async function ChapterRoute({ params }: { params: Params }) {
  const found = await load(params);
  if (!found) notFound();
  return <ChapterPage {...found} />;
}
