import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PrintButton } from "@/components/study/PrintButton";
import { BookFrame, PrevNext } from "@/components/study/StudyBook";
import { StudyShell } from "@/components/study/StudyParts";
import { absoluteImage, classPath, coursePath, withApiImages, type MenuChapter, type StudyBook, type StudyNote, type StudyNoteResponse, type StudyPage, type StudyQuestion } from "@/lib/study";
import { siteConfig } from "@/config/site";

const placeOf = (doc: StudyNote) => (doc.track === "course" ? doc.courseName : `${doc.board} ${doc.studentClass} ${doc.subject}`);

const describe = (doc: StudyNote) =>
  doc.metaDescription || doc.summary || doc.intro.slice(0, 160) || `${doc.contentType} on ${doc.title}, ${placeOf(doc)}. Read online or print.`;

const dateOf = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

export function noteMetadata(doc: StudyNote): Metadata {
  const title = doc.metaTitle || `${doc.title} | ${placeOf(doc)} | Wellfind Academic`;
  const description = describe(doc).slice(0, 300);
  const image = doc.shareImage ? absoluteImage(doc.shareImage) : siteConfig.ogImage;
  return {
    title: { absolute: title },
    description,
    ...(doc.focusKeyword ? { keywords: [doc.focusKeyword] } : {}),
    alternates: { canonical: doc.path },
    openGraph: { type: "article", locale: "en_IN", siteName: siteConfig.name, title, description, url: `${siteConfig.url}${doc.path}`, images: [image], modifiedTime: doc.lastUpdated, publishedTime: doc.publishedAt },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Title and description for the pages that have no note of their own: book, chapter, practice. */
export function pageMetadata(title: string, description: string, path: string, image?: string | null): Metadata {
  return {
    title: { absolute: `${title} | Wellfind Academic` },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: siteConfig.name, title, description, url: `${siteConfig.url}${path}`, images: [image || siteConfig.ogImage] },
  };
}

function Points({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section className="my-6 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4 sm:p-5">
      <h2 className="text-base font-bold text-[#101D36] mb-2">{title}</h2>
      <ul className="list-disc pl-5 space-y-1 text-sm text-[#1F2A44]">
        {items.map((p, i) => <li key={i}>{p}</li>)}
      </ul>
    </section>
  );
}

/** Questions as a plain list: options for multiple choice, a hint, and the answer behind "Show answer". */
export function QuestionList({ questions }: { questions: StudyQuestion[] }) {
  return (
    <ol className="list-decimal pl-5 space-y-4 text-sm text-[#1F2A44]">
      {questions.map((q, i) => (
        <li key={i} className="break-inside-avoid">
          <p className="whitespace-pre-line">{q.text}</p>
          {q.type === "mcq" && (
            <ol className="mt-1.5 list-[lower-alpha] pl-6 space-y-0.5">
              {q.options.map((o, n) => <li key={n}>{o}</li>)}
            </ol>
          )}
          {q.hint && <p className="mt-1 text-xs text-[#53647D]">Hint: {q.hint}</p>}
          {q.answer && (
            <details className="study-answer no-print mt-1.5">
              <summary className="cursor-pointer text-xs font-semibold text-[#0F766E]">Show answer</summary>
              <p className="mt-1 whitespace-pre-line text-[#344054]">{q.answer}</p>
            </details>
          )}
        </li>
      ))}
    </ol>
  );
}

function structuredData(doc: StudyNote, crumbs: { label: string; href: string }[]) {
  const course = doc.track === "course";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: doc.title,
          description: describe(doc),
          url: `${siteConfig.url}${doc.path}`,
          learningResourceType: doc.contentType,
          ...(course ? {} : { educationalLevel: doc.studentClass, about: doc.subject }),
          ...(doc.focusKeyword ? { keywords: doc.focusKeyword } : {}),
          ...(doc.shareImage ? { image: absoluteImage(doc.shareImage) } : {}),
          ...(doc.readingMinutes ? { timeRequired: `PT${doc.readingMinutes}M` } : {}),
          datePublished: doc.publishedAt,
          dateModified: doc.lastUpdated,
          isAccessibleForFree: true,
          publisher: { "@id": `${siteConfig.url}/#organization` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${siteConfig.url}${c.href}` })),
        }}
      />
    </>
  );
}

/** The article itself: introduction, what you will learn, body, videos, key points and practice questions. */
function ArticleCard({ doc, kicker }: { doc: StudyNote; kicker: string }) {
  return (
    <article className="rounded-3xl border border-[#D5DEEC] bg-white p-5 sm:p-9 study-sheet">
      <header className="border-b border-[#D5DEEC] pb-4 mb-6">
        <p className="print-only text-xs font-semibold uppercase tracking-wide">{siteConfig.name} · wellfindacademic.com</p>
        <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">{kicker}</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101D36]">{doc.title}</h1>
        <p className="mt-2 text-sm text-[#53647D]">
          {doc.readingMinutes ? `${doc.readingMinutes} min read · ` : ""}Last updated {dateOf(doc.lastUpdated)}
        </p>
        {(doc.intro || doc.summary) && <p className="mt-3 text-base text-[#344054]">{doc.intro || doc.summary}</p>}
        <div className="mt-4"><PrintButton /></div>
      </header>

      <Points title="What you will learn" items={doc.learnPoints} />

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

      <Points title="Key points" items={doc.keyPoints} />

      {doc.questions.length > 0 && (
        <section className="mt-8" aria-labelledby="practice-heading">
          <h2 id="practice-heading" className="text-lg font-bold text-[#101D36] mb-3">Practice questions</h2>
          <QuestionList questions={doc.questions} />
        </section>
      )}
    </article>
  );
}

/** A course lesson: one column, the other lessons are on the course page. */
export function StudyArticle({ found }: { found: StudyNoteResponse }) {
  const { doc, prev, next } = found;
  const crumbs = [{ label: "Study Material", href: "/study-material" }, { label: doc.courseName, href: coursePath(doc.courseName) }, { label: doc.title, href: doc.path }];
  return (
    <StudyShell>
      <div className="study-print">
        {structuredData(doc, crumbs)}
        <div className="no-print"><Breadcrumbs items={crumbs} /></div>
        <div className="mt-3"><ArticleCard doc={doc} kicker={`${doc.courseName} · ${doc.contentType}`} /></div>
        <PrevNext prev={prev} next={next} />
      </div>
    </StudyShell>
  );
}

/** One topic of a book, with the book's menu beside it. */
export function TopicPage({ page, menu }: { page: StudyPage; menu: StudyBook }) {
  const { doc, chapter, book } = page;
  if (!doc) return null;
  const trail = [{ label: `Chapter ${chapter.number}: ${chapter.title}`, href: chapter.path }, { label: doc.title, href: doc.path }];
  const crumbs = [{ label: "Study Material", href: "/study-material" }, { label: `${book.board} ${book.studentClass}`, href: classPath(book.board, book.studentClass) }, { label: book.subject, href: book.path }, ...trail];
  return (
    <BookFrame book={book} chapters={menu.chapters} currentPath={doc.path} trail={trail}>
      {structuredData(doc, crumbs)}
      <ArticleCard doc={doc} kicker={`${book.title} · Chapter ${chapter.number}: ${chapter.title}`} />
      <div className="no-print mt-4 text-center text-xs text-[#53647D]">Chapter {chapter.number}: {chapter.title}</div>
      <PrevNext prev={page.prev} next={page.next} />
    </BookFrame>
  );
}

/** All practice questions of a chapter, grouped by topic. */
export function PracticePage({ page, menu }: { page: StudyPage; menu: StudyBook }) {
  const { chapter, book, practice } = page;
  const path = chapter.practice?.path ?? chapter.path;
  return (
    <BookFrame book={book} chapters={menu.chapters} currentPath={path} trail={[{ label: `Chapter ${chapter.number}: ${chapter.title}`, href: chapter.path }, { label: "Practice Questions", href: path }]}>
      <article className="rounded-3xl border border-[#D5DEEC] bg-white p-5 sm:p-9 study-sheet">
        <header className="border-b border-[#D5DEEC] pb-4 mb-6">
          <p className="print-only text-xs font-semibold uppercase tracking-wide">{siteConfig.name} · wellfindacademic.com</p>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">{book.title} · Chapter {chapter.number}: {chapter.title}</p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101D36]">Practice Questions: {chapter.title}</h1>
          <p className="mt-2 text-sm text-[#53647D]">Questions from every topic of this chapter. Answers open only when you ask for them.</p>
          <div className="mt-4"><PrintButton /></div>
        </header>
        <div className="space-y-8">
          {practice?.items.map((item) => (
            <section key={item.topicId}>
              <h2 className="text-lg font-bold text-[#101D36] mb-3"><Link href={item.topicPath} className="hover:text-[#0F766E]">{item.topicTitle}</Link></h2>
              <QuestionList questions={item.questions} />
            </section>
          ))}
        </div>
      </article>
      <PrevNext prev={page.prev} next={page.next} />
    </BookFrame>
  );
}

function TopicLinks({ chapter }: { chapter: MenuChapter }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {chapter.topics.map((t) => (
        <li key={t.id}>
          <Link href={t.path} className="text-sm font-semibold text-[#0F766E] hover:underline">{t.title}</Link>
          {t.summary && <span className="block text-xs text-[#53647D]">{t.summary}</span>}
        </li>
      ))}
      {chapter.practice && <li><Link href={chapter.practice.path} className="text-sm font-semibold italic text-[#0F766E] hover:underline">Practice Questions ({chapter.practice.count})</Link></li>}
    </ul>
  );
}

/** A chapter: its topics and practice page. */
export function ChapterPage({ page, menu }: { page: StudyPage; menu: StudyBook }) {
  const { chapter, book } = page;
  return (
    <BookFrame book={book} chapters={menu.chapters} currentPath={chapter.path} trail={[{ label: `Chapter ${chapter.number}: ${chapter.title}`, href: chapter.path }]}>
      <section className="rounded-3xl border border-[#D5DEEC] bg-white p-5 sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">{book.title}</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101D36]">Chapter {chapter.number}: {chapter.title}</h1>
        <TopicLinks chapter={chapter} />
      </section>
    </BookFrame>
  );
}

/** The book's front page: every chapter with its topics. */
export function BookOverview({ menu }: { menu: StudyBook }) {
  const { book, chapters } = menu;
  return (
    <BookFrame book={book} chapters={chapters} currentPath={book.path} trail={[]}>
      <section className="rounded-3xl border border-[#D5DEEC] bg-white p-5 sm:p-9">
        {book.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={book.thumbnail} alt={`Cover of ${book.title}`} className="mb-5 aspect-[16/10] w-full max-w-md rounded-2xl border border-[#D5DEEC] object-cover" />
        )}
        <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">{book.board} · {book.studentClass}</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101D36]">{book.title}</h1>
        {book.description && <p className="mt-3 text-base text-[#3B4A63]">{book.description}</p>}
        <p className="mt-2 text-sm text-[#53647D]">{chapters.length} chapters · {book.topicCount ?? chapters.reduce((n, c) => n + c.topics.length, 0)} topics. Read topic by topic, then try the practice questions at the end of each chapter.</p>
        <div className="mt-6 space-y-6">
          {chapters.map((c) => (
            <div key={c.number}>
              <h2 className="text-lg font-bold text-[#101D36]"><Link href={c.path} className="hover:text-[#0F766E]">Chapter {c.number}: {c.title}</Link></h2>
              <TopicLinks chapter={c} />
            </div>
          ))}
        </div>
      </section>
    </BookFrame>
  );
}
