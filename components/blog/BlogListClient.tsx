"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Search } from "lucide-react";
import type { StudyItem } from "@/lib/study";

export interface BlogCardItem extends StudyItem {
  thumbnailUrl?: string;
  cleanSlug?: string;
}

const PAGE_SIZE = 9;
const LIST_CACHE_KEY = "wf_blogs_list_v1";

const slugOf = (item: BlogCardItem) =>
  (item.cleanSlug || item.title || "post")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "post";

const fmtDate = (iso: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })
    : "";

export function BlogListClient({ items }: { items: BlogCardItem[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [fallbackItems] = useState<BlogCardItem[]>(() => {
    if (items.length > 0 || typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(LIST_CACHE_KEY);
      const parsed = raw ? (JSON.parse(raw) as BlogCardItem[]) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const cachedItems = items.length > 0 ? items : fallbackItems;

  useEffect(() => {
    if (items.length === 0) return;
    try {
      window.localStorage.setItem(LIST_CACHE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    cachedItems.forEach((i) => {
      if (i.courseCategory) set.add(i.courseCategory);
    });
    return Array.from(set);
  }, [cachedItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cachedItems.filter((item) => {
      const catOk = category === "All" || item.courseCategory === category;
      const textOk = !q || `${item.title} ${item.summary} ${item.courseCategory}`.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [cachedItems, category, query]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors border ${
                  active
                    ? "bg-[#101D36] text-white border-[#101D36]"
                    : "bg-white text-[#475569] border-[#D5DEEC] hover:border-[#35D0BA]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-xl border border-[#D5DEEC] bg-white pl-10 pr-4 py-2 text-sm text-[#101D36] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0D9488]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D5DEEC] bg-white p-10 text-center">
          <BookOpen className="w-8 h-8 text-[#94A3B8] mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#101D36]">No blog posts yet</h2>
          <p className="text-sm text-[#53647D] mt-1">
            Check back soon for study tips, exam strategies, and parent guides from Wellfind Academic.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => {
            const href = `/blogs/${slugOf(item)}`;
            return (
              <Link
                key={item.id}
                href={href}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D5DEEC] bg-white hover:border-[#35D0BA] hover:shadow-md transition-all"
              >
                <div>
                  {item.thumbnailUrl ? (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0F172A] border-b border-[#E2E8F0]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  ) : null}

                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-block rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-3 py-0.5 text-[11px] font-bold text-[#0F766E]">
                        {item.courseCategory || "Blog"}
                      </span>
                      {item.readingMinutes ? (
                        <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.readingMinutes} min read
                        </span>
                      ) : null}
                    </div>

                    <h2 className="text-lg font-bold text-[#101D36] group-hover:text-[#0D9488] transition-colors line-clamp-2">
                      {item.title}
                    </h2>

                    {item.summary ? (
                      <p className="mt-2.5 text-sm text-[#53647D] leading-relaxed line-clamp-3">
                        {item.summary}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mx-6 mt-5 mb-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-semibold text-[#53647D]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
                    {fmtDate(item.publishedAt || item.updatedAt)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#0D9488] font-bold group-hover:translate-x-0.5 transition-transform">
                    Read article <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
          </div>

          {hasMore ? (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                className="rounded-xl border border-[#D5DEEC] bg-white px-6 py-2.5 text-sm font-bold text-[#101D36] hover:border-[#35D0BA] transition-colors"
              >
                Load More Articles ({filtered.length - visible.length} remaining)
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
