import { API_BASE_URL } from "@/lib/api";
import type { StudyItem, StudyNote, StudyNoteResponse } from "@/lib/study";

const REVALIDATE_SECONDS = 120;

async function blogFetch<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_BASE_URL}/api/public/study-materials${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(10000),
  });
  if (res.status === 404) return null;
  const json = (await res.json().catch(() => null)) as { success?: boolean; data?: T } | null;
  if (!res.ok || !json?.success || !json.data) {
    throw new Error(`Blog request failed (${res.status}).`);
  }
  return json.data;
}

export const slugifyBlog = (titleOrSlug: string) =>
  (titleOrSlug || "post")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "post";

export async function getPublicBlogs(): Promise<StudyItem[]> {
  const query = new URLSearchParams({ track: "course", courseName: "Public Blog" }).toString();
  const data = await blogFetch<{ docs: StudyItem[] }>(`?${query}`);
  return data?.docs ?? [];
}

export async function getPublicBlogById(id: number | string): Promise<StudyNote | null> {
  const data = await blogFetch<StudyNoteResponse>(`/${id}`);
  return data?.doc?.courseName === "Public Blog" ? data.doc : null;
}

export async function getPublicBlogBySlug(slug: string): Promise<StudyNote | null> {
  const normalized = slugifyBlog(slug);
  const posts = await getPublicBlogs().catch(() => []);
  const matched = posts.find(
    (p) => slugifyBlog(p.slug || "") === normalized || slugifyBlog(p.title) === normalized,
  );
  if (matched) {
    return getPublicBlogById(matched.id).catch(() => null);
  }
  const trailingId = /(?:^|-)([1-9]\d{0,9})$/.exec(slug)?.[1];
  return trailingId ? getPublicBlogById(trailingId).catch(() => null) : null;
}
