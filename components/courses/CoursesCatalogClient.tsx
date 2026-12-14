"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Filter,
  Search,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { formatInr, resolveCourseMediaUrl, type PublicSkillCourse } from "@/lib/courses";

interface CoursesCatalogClientProps {
  initialCourses: PublicSkillCourse[];
}

export function CoursesCatalogClient({
  initialCourses,
}: CoursesCatalogClientProps) {
  const [query, setQuery] = useState("");
  const [selectedTracks, setSelectedTracks] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  };

  const trackCounts = useMemo(() => {
    const counts = { IT: 0, "Non-IT": 0 };
    for (const c of initialCourses) {
      const tr = (c.mainCategory || "IT") === "Non-IT" ? "Non-IT" : "IT";
      counts[tr] += 1;
    }
    return counts;
  }, [initialCourses]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of initialCourses) {
      const cat = String(c.category || "General").trim();
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [initialCourses]);

  const levels = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of initialCourses) {
      if (c.skillLevel) {
        counts.set(c.skillLevel, (counts.get(c.skillLevel) || 0) + 1);
      }
    }
    return Array.from(counts.entries());
  }, [initialCourses]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialCourses.filter((c) => {
      if (
        selectedTracks.length > 0 &&
        !selectedTracks.includes(c.mainCategory || "IT")
      ) {
        return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(String(c.category || "General").trim())
      ) {
        return false;
      }
      if (
        selectedLevels.length > 0 &&
        (!c.skillLevel || !selectedLevels.includes(c.skillLevel))
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        c.title,
        c.subtitle,
        c.category,
        c.domain,
        c.instructorName,
        ...(Array.isArray(c.toolsCovered) ? c.toolsCovered : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [initialCourses, selectedTracks, selectedCategories, selectedLevels, query]);

  const hasFilters =
    Boolean(query.trim()) ||
    selectedTracks.length > 0 ||
    selectedCategories.length > 0 ||
    selectedLevels.length > 0;

  const clearAll = () => {
    setQuery("");
    setSelectedTracks([]);
    setSelectedCategories([]);
    setSelectedLevels([]);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Top Search Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skill courses (e.g. C Programming, Video Editing, Python, Tools)..."
              aria-label="Search skill courses"
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-[#101D36] outline-none transition focus:border-[#35D0BA] focus:bg-white focus:ring-2 focus:ring-[#35D0BA]/20"
            />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>
              Showing <strong className="text-[#101D36]">{filtered.length}</strong> of{" "}
              {initialCourses.length} courses
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-[#101D36] hover:bg-slate-100"
              >
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Left Sidebar (Categories) + Center Course Grid */}
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Left Sidebar Filters */}
        <aside className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:col-span-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#101D36]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#E3F8F3] text-[#0F6F63]">
                <Filter className="h-3.5 w-3.5" />
              </span>
              <span>Filter Courses</span>
            </div>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-bold text-[#0F6F63] hover:underline"
              >
                Reset
              </button>
            )}
          </div>

          <div className="mt-5 space-y-6">
            {/* Domain Track Checkboxes */}
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Domain Track
              </div>
              <div className="mt-2.5 space-y-1.5">
                {(["IT", "Non-IT"] as const).map((t) => {
                  const checked = selectedTracks.includes(t);
                  return (
                    <label
                      key={t}
                      className={`flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                        checked
                          ? "bg-slate-100 text-[#101D36]"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleItem(selectedTracks, t, setSelectedTracks)
                          }
                          className="h-4 w-4 rounded border-slate-300 accent-[#101D36]"
                        />
                        <span>{t}</span>
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500">
                        {trackCounts[t]}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Categories Checkboxes */}
            <div className="border-t border-slate-100 pt-5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Categories
              </div>
              <div className="mt-2.5 space-y-1.5">
                {categories.map(([cat, count]) => {
                  const checked = selectedCategories.includes(cat);
                  return (
                    <label
                      key={cat}
                      className={`flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                        checked
                          ? "bg-slate-100 text-[#101D36]"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5 pr-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleItem(
                              selectedCategories,
                              cat,
                              setSelectedCategories
                            )
                          }
                          className="h-4 w-4 shrink-0 rounded border-slate-300 accent-[#101D36]"
                        />
                        <span className="truncate">{cat}</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500">
                        {count}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Skill Level Checkboxes */}
            {levels.length > 0 && (
              <div className="border-t border-slate-100 pt-5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Skill Level
                </div>
                <div className="mt-2.5 space-y-1.5">
                  {levels.map(([lvl, count]) => {
                    const checked = selectedLevels.includes(lvl);
                    return (
                      <label
                        key={lvl}
                        className={`flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                          checked
                            ? "bg-slate-100 text-[#101D36]"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleItem(selectedLevels, lvl, setSelectedLevels)
                            }
                            className="h-4 w-4 rounded border-slate-300 accent-[#101D36]"
                          />
                          <span>{lvl}</span>
                        </span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500">
                          {count}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Center Course Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-[#0F6F63]" />
              <h2 className="mt-3 text-lg font-bold text-[#101D36]">
                No matching courses found
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search or selecting another category.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-4 rounded-xl bg-[#101D36] px-4 py-2 text-xs font-bold text-white"
                >
                  Show All Courses
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filtered.map((course) => {
                const thumbnailUrl = resolveCourseMediaUrl(course.thumbnail);
                const reg = Number(course.regularPrice ?? 0);
                const sale = Number(course.salePrice ?? 0);
                const discount =
                  reg > sale && sale >= 0
                    ? Math.round(((reg - sale) / reg) * 100)
                    : 0;

                return (
                  <article
                    key={course.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <Link
                      href={`/courses/${course.slug}`}
                      className="relative block aspect-video w-full overflow-hidden bg-[#101D36]"
                    >
                      {thumbnailUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumbnailUrl}
                          alt={course.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[#35D0BA]">
                          <BookOpen className="h-10 w-10" />
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-[#101D36]/90 px-2.5 py-1 text-[11px] font-bold text-[#35D0BA] backdrop-blur-xs">
                        {course.category}
                      </span>
                      {discount > 0 && (
                        <span className="absolute right-3 top-3 rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-extrabold text-white">
                          {discount}% OFF
                        </span>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-500">
                        {course.skillLevel && (
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[#101D36]">
                            {course.skillLevel}
                          </span>
                        )}
                        {course.durationLabel && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-[#0F6F63]" />
                            {course.durationLabel}
                          </span>
                        )}
                        {course.certificateIncluded && (
                          <span className="inline-flex items-center gap-1 text-[#0F6F63]">
                            <Award className="h-3 w-3" />
                            Certificate
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2.5 text-base font-extrabold leading-snug text-[#101D36]">
                        <Link
                          href={`/courses/${course.slug}`}
                          className="hover:text-[#0F6F63]"
                        >
                          {course.title}
                        </Link>
                      </h2>

                      {course.subtitle && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                          {course.subtitle}
                        </p>
                      )}

                      {course.instructorName && (
                        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                          <User className="h-3.5 w-3.5 text-slate-400" />
                          <span>By {course.instructorName}</span>
                        </div>
                      )}

                      <div className="mt-auto border-t border-slate-100 pt-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-extrabold text-[#101D36]">
                              {formatInr(sale)}
                            </span>
                            {reg > sale && (
                              <span className="text-xs text-slate-400 line-through">
                                {formatInr(reg)}
                              </span>
                            )}
                          </div>
                          <Link
                            href={`/courses/${course.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#101D36] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#1E3154]"
                          >
                            View Course
                            <ArrowRight className="h-3.5 w-3.5 text-[#35D0BA]" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
