import React, { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogListClient, type BlogCardItem } from "@/components/blog/BlogListClient";
import { absoluteImage, getStudyList, getStudyNote } from "@/lib/study";
import { siteConfig } from "@/config/site";

export const instant = false;

const TITLE = "Blogs: Study Tips, Exam Guides & Parenting Advice | Wellfind Academic";
const DESCRIPTION =
  "Read expert articles on home tuition, CBSE/ICSE/Bihar Board exam preparation, study habits, and student growth from Wellfind Academic, Patna.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/blogs" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/blogs`,
    images: [siteConfig.ogImage],
  },
};

async function BlogFeed() {
  await connection();
  let posts: BlogCardItem[] = [];
  let loadError = false;

  try {
    const raw = await getStudyList({ track: "course", courseName: "Public Blog" });
    posts = await Promise.all(
      raw.map(async (item) => {
        const res = await getStudyNote(String(item.id)).catch(() => null);
        const shareImage = res?.doc?.shareImage || "";
        return {
          ...item,
          thumbnailUrl: shareImage ? absoluteImage(shareImage) : "",
          cleanSlug: item.title,
        };
      }),
    );
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-5 py-4 text-sm text-[#B91C1C]">
        Blog posts could not be loaded right now. Please refresh in a moment.
      </div>
    );
  }

  return <BlogListClient items={posts} />;
}

export default function BlogsIndexPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <section className="bg-[#101D36] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#35D0BA]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4 [&_a]:text-[#94A3B8] [&_a:hover]:text-white [&_span]:text-[#CBD5E1]">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blogs" }]} />
          </div>
          <span className="inline-block rounded-full bg-[#35D0BA]/15 border border-[#35D0BA]/40 px-3.5 py-1 text-xs font-bold text-[#5EEAD4] uppercase tracking-wider mb-3">
            Wellfind Journal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Study Tips, Exam Guides &amp; Parenting Advice
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
            Practical guides written by our academic team to help Patna students from Class 1 to 10 build strong fundamentals and score higher.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Suspense
          fallback={
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-52 rounded-2xl border border-[#D5DEEC] bg-white animate-pulse" />
              ))}
            </div>
          }
        >
          <BlogFeed />
        </Suspense>
      </main>
    </div>
  );
}
