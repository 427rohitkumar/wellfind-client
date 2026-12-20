import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import { BlogHtmlFrame } from "@/components/blog/BlogHtmlFrame";
import { getPublicBlogBySlug } from "@/lib/blog";
import { absoluteImage, withApiImages } from "@/lib/study";
import { siteConfig } from "@/config/site";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getPublicBlogBySlug(slug);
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
  const doc = await getPublicBlogBySlug(slug);

  if (!doc) {
    notFound();
  }

  const rawBody = doc.body || doc.intro || doc.summary || "";
  const isHtml = /<[a-z][\s\S]*>/i.test(rawBody);

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto">
          <Link href="/blogs" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D9488] hover:underline">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Blogs
          </Link>
        </div>
      </div>

      {isHtml ? (
        <BlogHtmlFrame html={withApiImages(rawBody)} title={doc.title} cacheKey={slug} />
      ) : (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 text-[#1E293B] whitespace-pre-wrap leading-relaxed">
          {rawBody}
        </div>
      )}
    </div>
  );
}

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B1120] p-6 sm:p-10">
          <div className="max-w-5xl mx-auto space-y-4 animate-pulse">
            <div className="h-6 w-36 rounded bg-white/10" />
            <div className="h-10 w-3/4 rounded bg-white/10" />
            <div className="h-64 w-full rounded-2xl bg-white/5" />
          </div>
        </div>
      }
    >
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
