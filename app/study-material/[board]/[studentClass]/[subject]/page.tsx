import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookOverview, pageMetadata } from "@/components/study/StudyArticle";
import { getStudyBook, STUDY_BOARDS, STUDY_CLASSES } from "@/lib/study";

type Params = Promise<{ board: string; studentClass: string; subject: string }>;

// Awaited before anything is sent, so a book without public topics answers with a real 404.
export const instant = false;

const load = async (params: Params) => {
  const { board, studentClass, subject } = await params;
  if (!STUDY_BOARDS.some((b) => b.slug === board) || !STUDY_CLASSES.some((c) => c.slug === studentClass)) return null;
  return getStudyBook(board, studentClass, subject);
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const menu = await load(params);
  if (!menu) return {};
  const { book } = menu;
  return pageMetadata(`${book.title} Notes, Chapters and Topics`, `${book.title}: chapter-wise notes with topics and practice questions. Read online or print.`, book.path, book.thumbnail);
}

export default async function BookPage({ params }: { params: Params }) {
  const menu = await load(params);
  if (!menu) notFound();
  return <BookOverview menu={menu} />;
}
