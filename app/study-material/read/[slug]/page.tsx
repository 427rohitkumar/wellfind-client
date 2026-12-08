import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { StudyArticle, noteMetadata } from "@/components/study/StudyArticle";
import { getStudyNote } from "@/lib/study";

type Params = Promise<{ slug: string }>;

// The note is awaited before anything is sent, so a missing note answers with a real 404.
export const instant = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = await getStudyNote((await params).slug);
  return found ? noteMetadata(found.doc) : {};
}

/** Course lessons are read here. School notes live at their chapter address; old links are sent there. */
export default async function StudyNotePage({ params }: { params: Params }) {
  const { slug } = await params;
  const found = await getStudyNote(slug);
  if (!found) notFound();
  const { doc } = found;
  if (doc.track === "school") permanentRedirect(doc.path);
  // The title changed since the link was shared: send the reader to the current address.
  if (doc.path !== `/study-material/read/${slug}`) permanentRedirect(doc.path);
  return <StudyArticle found={found} />;
}
