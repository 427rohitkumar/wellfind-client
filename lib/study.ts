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
  /** Subject as written in web addresses, for example social-science. */
  subjectSlug: string;
  courseCategory: string;
  courseName: string;
  chapterNumber: number | null;
  chapterTitle: string;
  contentType: string;
  summary: string;
  videoCount: number;
  readingMinutes: number | null;
  /** Website address of the note. */
  path: string;
  publishedAt: string;
  /** When the published text last changed. */
  lastUpdated: string;
  updatedAt: string;
}

export interface StudyQuestion {
  type: "mcq" | "short" | "long";
  text: string;
  options: string[];
  answer: string;
  hint: string;
}

export interface StudyNote extends StudyItem {
  /** HTML rebuilt by the API from its own allow list. */
  body: string;
  videos: { title: string; videoId: string }[];
  intro: string;
  learnPoints: string[];
  keyPoints: string[];
  questions: StudyQuestion[];
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  shareImage: string;
}

export interface StudyNeighbour {
  kind: "topic" | "practice";
  title: string;
  chapterTitle: string;
  chapterNumber: number | null;
  path: string;
}

/** A course lesson, with the other lessons of its course. */
export interface StudyNoteResponse {
  doc: StudyNote;
  related: StudyItem[];
  prev: StudyNeighbour | null;
  next: StudyNeighbour | null;
}

export interface MenuTopic {
  id: number;
  title: string;
  summary: string;
  readingMinutes: number | null;
  path: string;
}

/** One chapter of a book as the menu shows it: its public topics and its practice page. */
export interface MenuChapter {
  number: number;
  title: string;
  path: string;
  topics: MenuTopic[];
  practice: { path: string; count: number } | null;
}

export interface BookInfo {
  title: string;
  board: string;
  studentClass: string;
  subject: string;
  subjectSlug: string;
  path: string;
  topicCount?: number;
  thumbnail?: string | null;
  description?: string;
}

export interface StudyBook {
  book: BookInfo;
  chapters: MenuChapter[];
}

export interface PracticeItem {
  topicId: number;
  topicTitle: string;
  topicPath: string;
  questions: StudyQuestion[];
}

/** One page of a book: a topic, a chapter's practice page, or a chapter overview. */
export interface StudyPage {
  kind: "topic" | "practice" | "chapter";
  book: BookInfo;
  chapter: MenuChapter;
  doc?: StudyNote;
  practice?: { items: PracticeItem[] };
  prev: StudyNeighbour | null;
  next: StudyNeighbour | null;
}

export interface StudyCatalog {
  boards: { board: string; total: number; classes: { studentClass: string; total: number; subjects: { key: string; slug: string; name: string; count: number }[] }[] }[];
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
export const subjectPath = (board: string, studentClass: string, subjectSlug: string) => `${classPath(board, studentClass)}/${subjectSlug}`;
export const coursePath = (courseName: string) => `/study-material/courses/${slugify(courseName)}`;

async function request<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_BASE_URL}/api/public/study-materials${path}`, { cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (res.status === 404) return null;
  const json = (await res.json().catch(() => null)) as { success?: boolean; data?: T } | null;
  if (!res.ok || !json?.success || !json.data) throw new Error(`Study material request failed (${res.status}).`);
  return json.data;
}

export const getStudyCatalog = cache(async () => (await request<StudyCatalog>("/catalog")) ?? { boards: [], courses: [], total: 0 });

const list = cache(async (query: string) => (await request<{ docs: StudyItem[] }>(query ? `?${query}` : ""))?.docs ?? []);

export async function getStudyList(params: Record<string, string> = {}): Promise<StudyItem[]> {
  return list(new URLSearchParams(params).toString());
}

/** A course lesson from the number at the end of its address. `null` when it does not exist or is not public. */
export const getStudyNote = cache(async (slug: string) => {
  const id = /(?:^|-)([1-9]\d{0,9})$/.exec(slug)?.[1];
  return id ? request<StudyNoteResponse>(`/${id}`) : null;
});

/** The menu of a book from its web address. `null` when it has no public topic. */
export const getStudyBook = cache(async (board: string, studentClass: string, subject: string) =>
  request<StudyBook>(`/book?${new URLSearchParams({ board, studentClass, subject })}`),
);

/** A page of a book from its web address; `topic` empty gives the chapter overview. `null` when missing or not public. */
export const getStudyPage = cache(async (board: string, studentClass: string, subject: string, chapter: string, topic = "") =>
  request<StudyPage>(`/by-path?${new URLSearchParams({ board, studentClass, subject, chapter, ...(topic ? { slug: topic } : {}) })}`),
);

/** Pictures kept on the API's own disk have a relative address. */
export const withApiImages = (html: string) => html.replaceAll('src="/api/media/', `src="${API_BASE_URL}/api/media/`);
export const absoluteImage = (url: string) => (url.startsWith("/api/media/") ? `${API_BASE_URL}${url}` : url);
