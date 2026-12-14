"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Clock,
  Cpu,
  FileText,
  Headphones,
  Layers,
  Loader2,
  MonitorPlay,
  ShieldCheck,
  Star,
  User,
  Wrench,
} from "lucide-react";
import {
  enrollPublicCourse,
  fetchPatnaLocations,
  formatInr,
  getYoutubeEmbedUrl,
  type CourseSyllabusLesson,
  type PatnaLocationOption,
  type PublicSkillCourse,
} from "@/lib/courses";
import {
  InteractiveIntroPlayer,
  isInteractivePlayerUrl,
} from "./InteractiveIntroPlayer";
import { CertificatePreviewSection } from "./CertificatePreviewSection";

interface CourseDetailClientProps {
  course: PublicSkillCourse;
  studyCourseDescription?: string;
  syllabus: CourseSyllabusLesson[];
}

const SAMPLE_REVIEWS = [
  {
    name: "Aman Kumar",
    tag: "Class 10 Student · Patna",
    rating: 5,
    comment:
      "Module-by-module structure aur Hinglish notes ki wajah se concepts ek baar mein clear ho jaate hain. Practice questions se confidence badh gaya.",
  },
  {
    name: "Priya Sinha",
    tag: "Beginner Learner",
    rating: 5,
    comment:
      "Audio listener aur Quick Summary mode exam/revision ke time bahut kaam aata hai. Bilkul step-by-step aur distraction-free portal hai.",
  },
  {
    name: "Rohit Verma",
    tag: "College Fresher",
    rating: 5,
    comment:
      "Real code examples aur logic building exercises kaafi practical hain. Self-paced hone ki wajah se apne schedule ke hisaab se padh paata hoon.",
  },
];

export function CourseDetailClient({
  course,
  studyCourseDescription,
  syllabus,
}: CourseDetailClientProps) {
  const router = useRouter();
  const [openLessonId, setOpenLessonId] = useState<string | number | null>(
    syllabus[0]?.id ?? null
  );

  // Public onboarding / enrollment form
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [studentCity, setStudentCity] = useState("");
  const [selectedHybridArea, setSelectedHybridArea] = useState("");
  const [patnaLocations, setPatnaLocations] = useState<PatnaLocationOption[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isHybridCourse = /Mode:\s*Hybrid/i.test(course.hardwareReq || "");
  const hybridAreaMatch = (course.hardwareReq || "").match(/Area:\s*([^|]+)/i);
  const allowedHybridArea = hybridAreaMatch ? hybridAreaMatch[1].trim() : "Patna (Specified Offline Area)";

  useEffect(() => {
    if (!isHybridCourse) return;
    let active = true;
    fetchPatnaLocations().then((list) => {
      if (active && list.length > 0) setPatnaLocations(list);
    });
    return () => {
      active = false;
    };
  }, [isHybridCourse]);

  const allowedAreaTokens = useMemo(() => {
    return allowedHybridArea
      .split(/[,/|]+/)
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
  }, [allowedHybridArea]);

  const isAreaEligible = useMemo(() => {
    if (!isHybridCourse || !selectedHybridArea || selectedHybridArea === "__outside__") {
      return false;
    }
    if (/patna\s*\(all\s*areas\)/i.test(allowedHybridArea)) {
      return true;
    }
    const chosen = selectedHybridArea.trim().toLowerCase();
    return allowedAreaTokens.some(
      (token) => token === chosen || token.includes(chosen) || chosen.includes(token)
    );
  }, [isHybridCourse, selectedHybridArea, allowedHybridArea, allowedAreaTokens]);

  const hybridOutside =
    isHybridCourse && Boolean(selectedHybridArea) && !isAreaEligible;
  const hybridBlocked = isHybridCourse && !isAreaEligible;

  const hybridDropdownOptions = useMemo(() => {
    const names = new Set<string>(patnaLocations.map((l) => l.name));
    if (!/patna\s*\(all\s*areas\)/i.test(allowedHybridArea)) {
      for (const raw of allowedHybridArea.split(/[,/]+/)) {
        const clean = raw.trim();
        if (clean) names.add(clean);
      }
    }
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [patnaLocations, allowedHybridArea]);

  const embedUrl = getYoutubeEmbedUrl(course.introVideoUrl);
  const reg = Number(course.regularPrice ?? 0);
  const sale = Number(course.salePrice ?? 0);
  const discount =
    reg > sale && sale >= 0 ? Math.round(((reg - sale) / reg) * 100) : 0;

  const totalMinutes = syllabus.reduce(
    (sum, l) => sum + (Number(l.readingMinutes) || 0),
    0
  );
  const totalQuestions = syllabus.reduce(
    (sum, l) => sum + (Number(l.questionCount) || 0),
    0
  );

  const handleEnroll = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!studentName.trim() || !studentEmail.trim() || !studentPhone.trim()) {
      setError("Please enter your full name, email, and phone number.");
      return;
    }
    if (hybridBlocked) {
      setError(
        hybridOutside
          ? `This Hybrid course is exclusively for students in ${allowedHybridArea}.`
          : `Please confirm your area (${allowedHybridArea}) before enrolling in this Hybrid course.`
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await enrollPublicCourse(course.slug, {
        studentName: studentName.trim(),
        studentEmail: studentEmail.trim(),
        studentPhone: studentPhone.trim(),
        studentCity: studentCity.trim(),
      });
      router.push(res.paymentPath);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not proceed to checkout."
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Compact Dark Hero Banner */}
      <section className="border-b border-[#1E3154] bg-[#101D36] px-4 py-7 text-white sm:px-6 sm:py-9 lg:px-8">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#35D0BA] hover:underline"
            >
              <ChevronLeft className="h-4 w-4" />
              All Skill-Based Courses
            </Link>

            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-[#35D0BA]/15 px-3 py-1 text-[#35D0BA]">
                {course.category}
              </span>
              {course.mainCategory && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
                  {course.mainCategory}
                </span>
              )}
              {course.skillLevel && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
                  {course.skillLevel}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-3 py-1 text-amber-300">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                4.9 Learner Rating
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
              {course.title}
            </h1>

            {(course.subtitle || studyCourseDescription) && (
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {course.subtitle || studyCourseDescription}
              </p>
            )}

            {/* Quick Meta Strip: Instructor, Lectures, Timeline, Mode, Certificate */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-200">
              {course.instructorName && (
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4 text-[#35D0BA]" />
                  {course.instructorName}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-[#35D0BA]" />
                {syllabus.length > 0 ? `${syllabus.length} Modules` : "Structured Modules"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#35D0BA]" />
                {course.durationLabel || "6 Months Access"}
                {totalMinutes > 0 ? ` · ${totalMinutes} mins reading` : ""}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MonitorPlay className="h-4 w-4 text-[#35D0BA]" />
                Online Self-Paced (English, Hinglish &amp; Audio)
              </span>
              {course.certificateIncluded && (
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[#35D0BA]" />
                  Certificate Included
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Layout */}
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Intro Video, Overview, Curriculum, Tools, Reviews */}
        <div className="space-y-8 lg:col-span-8">
          {/* Intro Video (YouTube, Interactive .player.js, Cloudinary MP4) or Thumbnail */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="aspect-video w-full bg-[#101D36]">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={`${course.title} — Intro Video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : isInteractivePlayerUrl(course.introVideoUrl) && course.introVideoUrl ? (
                <InteractiveIntroPlayer
                  playerUrl={course.introVideoUrl}
                  title={`${course.title} — Interactive Intro`}
                />
              ) : course.introVideoUrl ? (
                <video
                  src={course.introVideoUrl}
                  poster={course.thumbnail || undefined}
                  controls
                  playsInline
                  className="h-full w-full object-contain bg-black"
                />
              ) : course.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-300">
                  <MonitorPlay className="h-12 w-12 text-[#35D0BA]" />
                  <span className="text-sm font-semibold">Course Preview</span>
                </div>
              )}
            </div>
          </div>

          {/* What You Will Learn / Highlights */}
          {Array.isArray(course.highlights) && course.highlights.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-[#101D36]">
                What you will learn in this course
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6F63]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Learning Modes & Features */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#101D36]">
              Course Material &amp; Learning Mode
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <FileText className="h-5 w-5 text-[#0F6F63]" />
                <div className="mt-2 text-sm font-bold text-[#101D36]">
                  3 Reading Modes
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Switch every lesson between English, Hinglish, and Quick Summary bullets.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <Headphones className="h-5 w-5 text-[#0F6F63]" />
                <div className="mt-2 text-sm font-bold text-[#101D36]">
                  Audio + Live Sync
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Listen to English audio narration with live line-by-line text highlighting.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <BookOpen className="h-5 w-5 text-[#0F6F63]" />
                <div className="mt-2 text-sm font-bold text-[#101D36]">
                  {totalQuestions > 0 ? `${totalQuestions}+ Practice Qs` : "Practice Sets"}
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Dedicated module-end practice questions with hints and instant answers.
                </p>
              </div>
            </div>
          </section>

          {/* Course Curriculum / Lectures (from StudyCourses + StudyMaterials) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[#101D36]">
                Course Curriculum &amp; Lectures
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                {syllabus.length} modules
                {totalMinutes > 0 ? ` · ${totalMinutes} min read` : ""}
              </span>
            </div>

            {syllabus.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                Detailed module syllabus is being finalized and will appear inside your student dashboard upon enrollment.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
                {syllabus.map((lesson, idx) => {
                  const isOpen = openLessonId === lesson.id;
                  return (
                    <div key={lesson.id} className="bg-white">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenLessonId(isOpen ? null : lesson.id)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#101D36]">
                            {idx + 1}. {lesson.title}
                          </div>
                          {lesson.summary && (
                            <div className="mt-0.5 truncate text-xs text-slate-500">
                              {lesson.summary}
                            </div>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-3 text-xs font-semibold text-slate-500">
                          {lesson.readingMinutes && (
                            <span>{lesson.readingMinutes} min</span>
                          )}
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isOpen ? "rotate-180 text-[#0F6F63]" : ""
                            }`}
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-xs text-slate-700">
                          {lesson.sectionTitles.length > 0 ? (
                            <ul className="space-y-1.5">
                              {lesson.sectionTitles.map((st, si) => (
                                <li
                                  key={si}
                                  className="flex items-center gap-2"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#35D0BA]" />
                                  <span>{st}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-slate-600">
                              Includes structured notes, examples, and reading material.
                            </p>
                          )}
                          {lesson.questionCount > 0 && (
                            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {lesson.questionCount} Practice Questions Included
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Tools, Hardware & Instructor */}
          {(course.toolsCovered?.length ||
            course.hardwareReq ||
            course.instructorName) && (
            <section className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2">
              {Array.isArray(course.toolsCovered) &&
                course.toolsCovered.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-sm font-extrabold text-[#101D36]">
                      <Wrench className="h-4 w-4 text-[#0F6F63]" />
                      <span>Tools &amp; Stack Covered</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {course.toolsCovered.map((tool, i) => (
                        <span
                          key={i}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#101D36]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {course.hardwareReq && (
                <div>
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#101D36]">
                    <Cpu className="h-4 w-4 text-[#0F6F63]" />
                    <span>System Requirements</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    {course.hardwareReq}
                  </p>
                </div>
              )}

              {course.instructorName && (
                <div className="sm:col-span-2 border-t border-slate-100 pt-4">
                  <div className="text-sm font-extrabold text-[#101D36]">
                    Instructor: {course.instructorName}
                  </div>
                  {course.instructorBio && (
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {course.instructorBio}
                    </p>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Student Reviews */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[#101D36]">
                Student Reviews &amp; Feedback
              </h2>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                4.9 / 5.0 Learner Rating
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {SAMPLE_REVIEWS.map((rev) => (
                <div
                  key={rev.name}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: rev.rating }, (_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <div className="mt-3 text-xs font-bold text-[#101D36]">
                    {rev.name}
                  </div>
                  <div className="text-[11px] text-slate-500">{rev.tag}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Certificate of Completion Preview */}
          {course.certificateIncluded !== false && (
            <CertificatePreviewSection
              courseTitle={course.title}
              instructorName={course.instructorName}
              durationLabel={course.durationLabel}
            />
          )}
        </div>

        {/* Right Sticky Column: Price + Direct Onboarding & Razorpay Checkout */}
        <aside className="relative z-20 lg:sticky lg:top-24 lg:col-span-4 lg:-mt-48">
          <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#35D0BA] bg-white p-6 shadow-xl">
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-extrabold text-[#101D36]">
                {formatInr(sale)}
              </span>
              {reg > sale && (
                <span className="text-sm text-slate-400 line-through">
                  {formatInr(reg)}
                </span>
              )}
              {discount > 0 && (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800">
                  Save {discount}%
                </span>
              )}
            </div>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              {course.planName || "Standard Plan"} ·{" "}
              {course.durationLabel || "6 Months Access"}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-[11px] font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#0F6F63]" />
                {syllabus.length || 14} Modules
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Headphones className="h-3.5 w-3.5 text-[#0F6F63]" />
                Audio + Sync
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-[#0F6F63]" />
                3 Note Modes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-[#0F6F63]" />
                Certificate
              </span>
            </div>

            <form onSubmit={handleEnroll} className="mt-5 space-y-3">
              <div className="text-sm font-extrabold text-[#101D36]">
                Enroll &amp; Start Learning
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#101D36] outline-none focus:border-[#35D0BA] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#101D36] outline-none focus:border-[#35D0BA] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="9876543210"
                  className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#101D36] outline-none focus:border-[#35D0BA] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  City (optional)
                </label>
                <input
                  type="text"
                  value={studentCity}
                  onChange={(e) => setStudentCity(e.target.value)}
                  placeholder="e.g. Patna"
                  className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#101D36] outline-none focus:border-[#35D0BA] focus:bg-white"
                />
              </div>

              {isHybridCourse && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                  <p className="font-bold">Hybrid Mode Disclaimer — Area Restricted</p>
                  <p className="mt-0.5 text-amber-900">
                    This Hybrid (Online + Offline) batch is exclusively for students in{" "}
                    <span className="font-bold">{allowedHybridArea}</span>. Please select your area to continue:
                  </p>
                  <select
                    required
                    value={selectedHybridArea}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedHybridArea(val);
                      if (val && val !== "__outside__" && !studentCity.trim()) {
                        setStudentCity(val);
                      }
                    }}
                    className="mt-2 h-9 w-full rounded-lg border border-amber-300 bg-white px-2.5 text-xs font-semibold text-[#101D36] outline-none focus:border-[#0F6F63]"
                  >
                    <option value="">-- Select your Patna area --</option>
                    {hybridDropdownOptions.map((locName) => (
                      <option key={locName} value={locName}>
                        {locName}, Patna
                      </option>
                    ))}
                    <option value="__outside__">Outside Patna / Other City</option>
                  </select>
                  {selectedHybridArea && isAreaEligible && (
                    <p className="mt-2 flex items-center gap-1.5 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        Available in {selectedHybridArea}, Patna — you can enroll in this Hybrid batch.
                      </span>
                    </p>
                  )}
                  {hybridOutside && (
                    <p className="mt-2 font-semibold text-rose-700">
                      Sorry, Hybrid mode for this course is not available in{" "}
                      {selectedHybridArea === "__outside__" ? "your city" : selectedHybridArea} yet
                      (only available in {allowedHybridArea}).{" "}
                      <Link href="/courses" className="underline">
                        Browse Fully Online Courses
                      </Link>
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || hybridBlocked}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#101D36] text-sm font-bold text-white shadow-sm transition hover:bg-[#1E3154] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Preparing Checkout...
                  </>
                ) : sale > 0 ? (
                  `Proceed to Pay ${formatInr(sale)}`
                ) : (
                  "Enroll for Free"
                )}
              </button>
            </form>

            <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0F6F63]" />
              <span>
                Instant access on{" "}
                <a
                  href="https://students.wellfindacademic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F6F63] underline decoration-[#35D0BA] underline-offset-2 hover:text-[#101D36]"
                >
                  students.wellfindacademic.com
                </a>{" "}
                after checkout.
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
