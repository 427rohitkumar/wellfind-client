import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PrintButton } from "@/components/study/PrintButton";
import { StudyShell } from "@/components/study/StudyParts";
import { classPath, coursePath, getStudyNote, notePath, withApiImages, type StudyNote } from "@/lib/study";
import { siteConfig } from "@/config/site";

type Params = Promise<{ slug: string }>;

// The note is awaited before anything is sent, so a missing note answers with a real 404.
export const instant = false;

const placeOf = (doc: StudyNote) => (doc.track === "course" ? doc.courseName : `${doc.board} ${doc.studentClass} ${doc.subject}`);

const describe = (doc: StudyNote) => doc.summary || `${doc.contentType} on ${doc.chapterTitle}, ${placeOf(doc)}. Read online or print.`;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = await getStudyNote((await params).slug);
  if (!found) return {};
  const { doc } = found;
  const title = `${doc.title} | ${placeOf(doc)} | Wellfind Academic`;
  const description = describe(doc).slice(0, 300);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: notePath(doc.slug) },
    openGraph: { type: "article", locale: "en_IN", siteName: siteConfig.name, title, description, url: `${siteConfig.url}${notePath(doc.slug)}`, images: [siteConfig.ogImage] },
  };
}

export default async function StudyNotePage({ params }: { params: Params }) {
  const { slug } = await params;
  const found = await getStudyNote(slug);
  if (!found) notFound();
  const { doc, related } = found;
  // The title changed since the link was shared: send the reader to the current address.
  if (slug !== doc.slug) permanentRedirect(notePath(doc.slug));

  const course = doc.track === "course";
  const unit = course ? "Lesson" : "Chapter";
  const parent = course ? coursePath(doc.courseName) : classPath(doc.board, doc.studentClass);
  const at = related.findIndex((r) => r.id === doc.id);
  const previous = at > 0 ? related[at - 1] : null;
  const next = at >= 0 ? related[at + 1] : null;
  const updated = new Date(doc.updatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

  return (
    <StudyShell>
      <div className="study-print">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: doc.title,
            description: describe(doc),
            url: `${siteConfig.url}${notePath(doc.slug)}`,
            learningResourceType: doc.contentType,
            ...(course ? {} : { educationalLevel: doc.studentClass, about: doc.subject }),
            datePublished: doc.publishedAt,
            dateModified: doc.updatedAt,
            isAccessibleForFree: true,
            publisher: { "@id": `${siteConfig.url}/#organization` },
          }}
        />
        <div className="no-print">
          <Breadcrumbs
            items={[
              { label: "Study Material", href: "/study-material" },
              { label: course ? doc.courseName : `${doc.board} ${doc.studentClass}`, href: parent },
              { label: doc.title, href: notePath(doc.slug) },
            ]}
          />
        </div>

        <article className="mt-3 rounded-3xl border border-[#D5DEEC] bg-white p-5 sm:p-9 study-sheet">
          <header className="border-b border-[#D5DEEC] pb-4 mb-6">
            <p className="print-only text-xs font-semibold uppercase tracking-wide">{siteConfig.name} · wellfindacademic.com</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">{placeOf(doc)} · {doc.contentType}</p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101D36]">{doc.title}</h1>
            <p className="mt-2 text-sm text-[#53647D]">
              {doc.chapterNumber ? `${unit} ${doc.chapterNumber}: ` : ""}{doc.chapterTitle} · Updated {updated}
            </p>
            {doc.summary && <p className="mt-3 text-sm text-[#344054]">{doc.summary}</p>}
            <div className="mt-4"><PrintButton /></div>
          </header>

          {/* The API rebuilds note HTML from an allow list before it is saved and when it is returned. */}
          {doc.body && <div className="study-note" dangerouslySetInnerHTML={{ __html: withApiImages(doc.body) }} />}

          {doc.videos.length > 0 && (
            <section className="mt-8" aria-label="Videos">
              <h2 className="text-lg font-bold text-[#101D36] mb-3">Videos</h2>
              <div className="space-y-5">
                {doc.videos.map((video, i) => (
                  <figure key={`${video.videoId}-${i}`}>
                    <iframe
                      className="no-print w-full aspect-video rounded-2xl bg-[#101D36]"
                      src={`https://www.youtube-nocookie.com/embed/${video.videoId}`}
                      title={video.title || `${doc.title}: video ${i + 1}`}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                    <figcaption className="mt-1.5 text-sm text-[#53647D]">
                      {video.title}
                      <span className="print-only"> https://youtu.be/{video.videoId}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </article>

        {(previous || next) && (
          <nav aria-label={`Previous and next ${unit.toLowerCase()}`} className="no-print mt-5 grid gap-3 sm:grid-cols-2">
            {previous ? (
              <Link href={notePath(previous.slug)} className="rounded-2xl border border-[#D5DEEC] bg-white p-4 text-sm hover:border-[#35D0BA]">
                <span className="block text-xs text-[#53647D]">Previous</span>
                <span className="font-semibold text-[#101D36]">{previous.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={notePath(next.slug)} className="rounded-2xl border border-[#D5DEEC] bg-white p-4 text-sm sm:text-right hover:border-[#35D0BA]">
                <span className="block text-xs text-[#53647D]">Next</span>
                <span className="font-semibold text-[#101D36]">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </StudyShell>
  );
}
