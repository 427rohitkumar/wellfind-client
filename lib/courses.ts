import { API_BASE_URL } from "./api";

export interface PatnaLocationOption {
  name: string;
  type: string;
}

export async function fetchPatnaLocations(): Promise<PatnaLocationOption[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/locations/patna`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    const list = json?.data?.locations || json?.locations;
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export interface PublicSkillCourse {
  id: number | string;
  title: string;
  subtitle?: string;
  slug: string;
  mainCategory?: "IT" | "Non-IT" | string;
  category: string;
  domain?: string;
  skillLevel?: string;
  instructorName?: string;
  instructorBio?: string;
  thumbnail?: string;
  introVideoUrl?: string;
  introVideoSource?: string;
  introVideoDuration?: string;
  toolsCovered?: string[];
  hardwareReq?: string;
  certificateIncluded?: boolean;
  highlights?: string[];
  studyCourseName?: string;
  planName?: string;
  durationLabel?: string;
  validityDays?: number;
  regularPrice?: number;
  salePrice: number;
  razorpayEnabled?: boolean;
  status?: string;
}

export interface CourseSyllabusLesson {
  id: number | string;
  chapterNumber: number | null;
  chapterTitle: string;
  title: string;
  summary: string;
  readingMinutes: number | null;
  sectionCount: number;
  sectionTitles: string[];
  questionCount: number;
}

export interface PublicCourseDetail {
  course: PublicSkillCourse;
  studyCourse: {
    courseName: string;
    courseCategory: string;
    description: string;
    thumbnail: string;
  } | null;
  syllabus: CourseSyllabusLesson[];
}

export function getYoutubeEmbedUrl(url?: string | null): string {
  if (!url) return "";
  const match = String(url).match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{6,})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}?rel=0` : "";
}

export function formatInr(amount?: number | null): string {
  const n = Number(amount ?? 0);
  if (!Number.isFinite(n) || n <= 0) return "Free";
  return `₹${n.toLocaleString("en-IN")}`;
}

export async function fetchPublicCourses(): Promise<PublicSkillCourse[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/public/courses`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      success?: boolean;
      data?: { docs?: PublicSkillCourse[] };
    };
    return Array.isArray(json?.data?.docs) ? json.data.docs : [];
  } catch {
    return [];
  }
}

export async function fetchPublicCourseDetail(
  slug: string
): Promise<PublicCourseDetail | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/public/courses/${encodeURIComponent(slug)}`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      success?: boolean;
      data?: PublicCourseDetail;
    };
    return json?.data?.course ? json.data : null;
  } catch {
    return null;
  }
}

export async function enrollPublicCourse(
  slug: string,
  input: {
    studentName: string;
    studentEmail: string;
    studentPhone: string;
    studentCity?: string;
  }
): Promise<{ paymentPath: string; paymentToken: string }> {
  const res = await fetch(
    `${API_BASE_URL}/api/public/courses/${encodeURIComponent(slug)}/enroll`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }
  );
  const json = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    error?: string;
    message?: string;
    data?: { paymentPath?: string; paymentToken?: string };
  };
  if (!res.ok || !json?.success || !json?.data?.paymentPath) {
    throw new Error(
      json?.error || json?.message || "Could not start enrollment. Please try again."
    );
  }
  return {
    paymentPath: json.data.paymentPath,
    paymentToken: json.data.paymentToken || "",
  };
}
