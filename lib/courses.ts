import { API_BASE_URL } from "./api";

export function resolveCourseMediaUrl(url?: string): string {
  const raw = String(url || "").trim();
  if (!raw) return "";
  if (/^(https?:)?\/\//i.test(raw) || raw.startsWith("data:") || raw.startsWith("blob:")) {
    return raw;
  }
  return `${API_BASE_URL}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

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

export interface CourseReviewItem {
  id: number | string;
  studentName: string;
  rating: number;
  comment: string;
  verifiedVia?: string;
  createdAt?: string;
}

export interface CourseReviewsSummary {
  averageRating: number;
  totalReviews: number;
  reviews: CourseReviewItem[];
}

export interface VerifiedReviewStudent {
  enrollmentId: number;
  studentName: string;
  maskedPhone: string;
  completionPercent: number;
  alreadyReviewed: boolean;
  existingReview: CourseReviewItem | null;
}

export async function fetchCourseReviews(
  slug: string
): Promise<CourseReviewsSummary> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/courses/catalog/${encodeURIComponent(slug)}/reviews`,
      { cache: "no-store" }
    );
    if (!res.ok) return { averageRating: 0, totalReviews: 0, reviews: [] };
    const json = await res.json();
    const d = json?.data || {};
    return {
      averageRating: Number(d.averageRating || 0),
      totalReviews: Number(d.totalReviews || 0),
      reviews: Array.isArray(d.reviews) ? d.reviews : [],
    };
  } catch {
    return { averageRating: 0, totalReviews: 0, reviews: [] };
  }
}

export async function lookupStudentForReview(
  slug: string,
  identifier: string
): Promise<VerifiedReviewStudent> {
  const res = await fetch(
    `${API_BASE_URL}/api/courses/catalog/${encodeURIComponent(slug)}/reviews/lookup`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier }),
    }
  );
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.success || !json?.data) {
    throw new Error(
      json?.error || json?.message || "Could not verify student enrollment."
    );
  }
  return json.data as VerifiedReviewStudent;
}

export async function submitVerifiedCourseReview(
  slug: string,
  input: {
    enrollmentId: number;
    identifier: string;
    rating: number;
    comment: string;
  }
): Promise<CourseReviewsSummary> {
  const res = await fetch(
    `${API_BASE_URL}/api/courses/catalog/${encodeURIComponent(slug)}/reviews`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }
  );
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.success || !json?.data) {
    throw new Error(
      json?.error || json?.message || "Could not submit review."
    );
  }
  return {
    averageRating: Number(json.data.averageRating || 0),
    totalReviews: Number(json.data.totalReviews || 0),
    reviews: Array.isArray(json.data.reviews) ? json.data.reviews : [],
  };
}

export interface ReviewInviteDetails {
  enrollmentId: number;
  studentName: string;
  maskedPhone: string;
  completionPercent: number;
  courseTitle: string;
  courseSlug: string;
  thumbnail: string;
  instructorName: string;
  alreadyReviewed: boolean;
  existingReview: CourseReviewItem | null;
}

export async function fetchReviewInviteByToken(
  token: string
): Promise<ReviewInviteDetails> {
  const res = await fetch(
    `${API_BASE_URL}/api/courses/reviews/token/${encodeURIComponent(token)}`,
    { cache: "no-store" }
  );
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.success || !json?.data) {
    throw new Error(
      json?.error || json?.message || "Invalid or expired review link."
    );
  }
  return json.data as ReviewInviteDetails;
}

export async function submitReviewInviteByToken(
  token: string,
  input: { identifier: string; rating: number; comment: string }
): Promise<CourseReviewItem> {
  const res = await fetch(
    `${API_BASE_URL}/api/courses/reviews/token/${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }
  );
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.success || !json?.data?.review) {
    throw new Error(
      json?.error || json?.message || "Verification failed or could not save review."
    );
  }
  return json.data.review as CourseReviewItem;
}
