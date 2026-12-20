import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, Calendar, CheckCircle2, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { absoluteImage, getStudyList, getStudyNote, withApiImages } from "@/lib/study";
import { siteConfig } from "@/config/site";

export const instant = false;

const fmtDate = (iso: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })
    : "";

const slugOf = (titleOrSlug: string) =>
  (titleOrSlug || "post")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "post";

async function findBlogBySlug(slug: string) {
  const normalized = slugOf(slug);
  const posts = await getStudyList({ track: "course", courseName: "Public Blog" }).catch(() => []);
  const matched = posts.find(
    (p) => slugOf(p.slug || "") === normalized || slugOf(p.title) === normalized,
  );
  if (matched) {
    const res = await getStudyNote(String(matched.id)).catch(() => null);
    if (res?.doc) return res.doc;
  }
  const fallback = await getStudyNote(slug).catch(() => null);
  return fallback?.doc?.courseName === "Public Blog" ? fallback.doc : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = await findBlogBySlug(slug);
  if (!doc) {
    return { title: "Blog Post | Wellfind Academic" };
  }
  const title = doc.metaTitle || `${doc.title} | Wellfind Blogs`;
  const description = doc.metaDescription || doc.summary || doc.intro.slice(0, 160);
  const image = doc.shareImage ? absoluteImage(doc.shareImage) : siteConfig.ogImage;
  return {
    title: { absolute: title },
    description,
    ...(doc.focusKeyword ? { keywords: [doc.focusKeyword] } : {}),
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: siteConfig.name,
      title,
      description,
      url: `${siteConfig.url}/blogs/${slug}`,
      images: [image],
      publishedTime: doc.publishedAt,
      modifiedTime: doc.lastUpdated,
    },
  };
}

async function BlogDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const doc = await findBlogBySlug(slug);

  if (!doc) {
    notFound();
  }

  const coverUrl = doc.shareImage ? absoluteImage(doc.shareImage) : "";

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      <section className="bg-[#101D36] text-white py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b-4 border-[#35D0BA]">
        <div className="max-w-3xl mx-auto">
          <div className="mb-4 [&_a]:text-[#94A3B8] [&_a:hover]:text-white [&_span]:text-[#CBD5E1]">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blogs", href: "/blogs" }, { label: doc.title }]} />
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-block rounded-full bg-[#35D0BA]/15 border border-[#35D0BA]/40 px-3 py-0.5 text-xs font-bold text-[#5EEAD4]">
              {doc.courseCategory || "Blog"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              {fmtDate(doc.publishedAt || doc.updatedAt)}
            </span>
            {doc.readingMinutes ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {doc.readingMinutes} min read
              </span>
            ) : null}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {doc.title}
          </h1>
          {doc.summary ? (
            <p className="mt-3 text-base text-[#CBD5E1] leading-relaxed">{doc.summary}</p>
          ) : null}
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        <Link href="/blogs" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D9488] hover:underline">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to all articles
        </Link>

        {coverUrl ? (
          <div className="overflow-hidden rounded-2xl border border-[#D5DEEC] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={coverUrl} alt={doc.title} className="w-full max-h-[380px] object-cover" />
          </div>
        ) : null}

        <div className="rounded-2xl border border-[#D5DEEC] bg-white p-6 sm:p-8 shadow-sm">
          {doc.intro ? (
            <p className="text-base sm:text-lg font-medium text-[#1E293B] leading-relaxed mb-6 pb-5 border-b border-[#E2E8F0]">
              {doc.intro}
            </p>
          ) : null}

          {doc.body ? (
            <div
              className="wf-article prose prose-slate max-w-none text-[#334155] leading-relaxed"
              dangerouslySetInnerHTML={{ __html: withApiImages(doc.body) }}
            />
          ) : null}

          {Array.isArray(doc.keyPoints) && doc.keyPoints.length > 0 ? (
            <div className="mt-8 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
              <h2 className="text-base font-extrabold text-[#101D36] mb-3">Key Takeaways</h2>
              <ul className="space-y-2">
                {doc.keyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="rounded-2xl bg-[#101D36] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold">Need a Verified 1-to-1 Home Tutor in Patna?</h2>
            <p className="text-sm text-[#CBD5E1] mt-1">
              Book a free demo class for Class 1–10 (CBSE, ICSE, Bihar Board) with evaluated teachers near you.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-xl bg-[#35D0BA] text-[#0A182E] px-5 py-3 text-sm font-extrabold hover:opacity-95 transition-opacity"
          >
            Book Free Demo
          </Link>
        </div>
      </article>
    </div>
  );
}

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC] p-12 text-center text-sm text-[#53647D]">Loading article…</div>}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
