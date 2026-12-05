/** Public study material: web notes and videos written in the CRM. Read on the server only. */
import { cache } from "react";
import { API_BASE_URL } from "@/lib/api";

export interface StudyItem {
  id: number;
  slug: string;
  track: "school" | "course";
  title: string;
  board: string;
  studentClass: string;
  subject: string;
  courseCategory: string;
  courseName: string;
  chapterNumber: number | null;
  chapterTitle: string;
  contentType: string;
  summary: string;
  videoCount: number;
  publishedAt: string;
  updatedAt: string;
}

export interface StudyNote extends StudyItem {
  /** HTML rebuilt by the API from its own allow list. */
  body: string;
  videos: { title: string; videoId: string }[];
}

export interface StudyCatalog {
  boards: { board: string; total: number; classes: { studentClass: string; total: number; subjects: { key: string; name: string; count: number }[] }[] }[];
  courses: { courseName: string; courseCategory: string; lessons: number }[];
  total: number;
}

export const STUDY_BOARDS = [
  { slug: "cbse", name: "CBSE" },
  { slug: "icse", name: "ICSE" },
  { slug: "bihar-board", name: "Bihar Board" },
] as const;

export const STUDY_CLASSES = Array.from({ length: 10 }, (_, i) => ({ slug: `class-${i + 1}`, name: `Class ${i + 1}` }));

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "course";

export const classPath = (board: string, studentClass: string) => `/study-material/${slugify(board)}/${slugify(studentClass)}`;
export const coursePath = (courseName: string) => `/study-material/courses/${slugify(courseName)}`;
export const notePath = (slug: string) => `/study-material/read/${slug}`;

async function request<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_BASE_URL}/api/public/study-materials${path}`, { cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (res.status === 404) return null;
  const json = (await res.json().catch(() => null)) as { success?: boolean; data?: T } | null;
  if (!res.ok || !json?.success || !json.data) throw new Error(`Study material request failed (${res.status}).`);
  return json.data;
}

export const getStudyCatalog = cache(async () => (await request<StudyCatalog>("/catalog")) ?? { boards: [], courses: [], total: 0 });

export async function getStudyList(params: Record<string, string> = {}): Promise<StudyItem[]> {
  const query = new URLSearchParams(params).toString();
  return (await request<{ docs: StudyItem[] }>(query ? `?${query}` : ""))?.docs ?? [];
}

/** `null` when the note does not exist or is not public. The id is the number at the end of the address. */
export const getStudyNote = cache(async (slug: string) => {
  const id = /(?:^|-)([1-9]\d{0,9})$/.exec(slug)?.[1];
  return id ? request<{ doc: StudyNote; related: StudyItem[] }>(`/${id}`) : null;
});

/** Pictures kept on the API's own disk have a relative address. */
export const withApiImages = (html: string) => html.replaceAll('src="/api/media/', `src="${API_BASE_URL}/api/media/`);
