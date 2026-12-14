"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ShieldCheck, Star, UserCheck } from "lucide-react";
import {
  fetchCourseReviews,
  lookupStudentForReview,
  submitVerifiedCourseReview,
  type CourseReviewsSummary,
  type VerifiedReviewStudent,
} from "@/lib/courses";

export function CourseReviewsSection({ courseSlug }: { courseSlug: string }) {
  const [summary, setSummary] = useState<CourseReviewsSummary>({
    averageRating: 0,
    totalReviews: 0,
    reviews: [],
  });
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // Step 1: Verify by Phone or Enrollment/Roll ID
  const [identifier, setIdentifier] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  const [matchedStudent, setMatchedStudent] = useState<VerifiedReviewStudent | null>(null);
  const [confirmedSelection, setConfirmedSelection] = useState(false);

  // Step 2: Rating & Review
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");

  useEffect(() => {
    let active = true;
    fetchCourseReviews(courseSlug)
      .then((res) => {
        if (active) setSummary(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [courseSlug]);

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    setVerifyError("");
    setSubmitSuccess("");
    if (!identifier.trim()) {
      setVerifyError("Enter your registered Phone Number or Enrollment / Roll ID.");
      return;
    }
    setVerifying(true);
    try {
      const student = await lookupStudentForReview(courseSlug, identifier.trim());
      setMatchedStudent(student);
      setConfirmedSelection(false);
      if (student.existingReview) {
        setRating(student.existingReview.rating);
        setComment(student.existingReview.comment);
      }
    } catch (err) {
      setMatchedStudent(null);
      setVerifyError(
        err instanceof Error ? err.message : "Could not verify your enrollment."
      );
    } finally {
      setVerifying(false);
    }
  };

  const handleSubmitReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!matchedStudent) return;
    setVerifyError("");
    setSubmitting(true);
    try {
      const updated = await submitVerifiedCourseReview(courseSlug, {
        enrollmentId: matchedStudent.enrollmentId,
        identifier: identifier.trim(),
        rating,
        comment: comment.trim(),
      });
      setSummary(updated);
      setSubmitSuccess(
        `Thank you, ${matchedStudent.studentName}! Your verified review has been published.`
      );
      setShowForm(false);
      setMatchedStudent(null);
      setConfirmedSelection(false);
      setIdentifier("");
      setComment("");
    } catch (err) {
      setVerifyError(
        err instanceof Error ? err.message : "Could not submit your review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#101D36]">
            Student Reviews &amp; Verified Ratings
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Only students who purchased and completed this course can submit a rating.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {summary.totalReviews > 0 && (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              {summary.averageRating.toFixed(1)} / 5.0 ({summary.totalReviews}{" "}
              {summary.totalReviews === 1 ? "Review" : "Reviews"})
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setShowForm((p) => !p);
              setVerifyError("");
              setSubmitSuccess("");
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#101D36] bg-[#101D36] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#1E3154]"
          >
            <Star className="h-3.5 w-3.5 text-[#35D0BA]" />
            {showForm ? "Close Rating Form" : "Rate This Course"}
          </button>
        </div>
      </div>

      {submitSuccess && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{submitSuccess}</span>
        </div>
      )}

      {showForm && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#101D36]">
            <ShieldCheck className="h-4 w-4 text-[#0F766E]" />
            <span>Verify Enrolled &amp; Completed Student</span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Enter your registered <strong>Phone Number</strong> or{" "}
            <strong>Enrollment / Roll ID</strong> to confirm your identity.
          </p>

          {verifyError && (
            <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {verifyError}
            </div>
          )}

          <form onSubmit={handleLookup} className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. 9876543210 or Enrollment ID (e.g. 12)"
              className="h-10 flex-1 rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#101D36] outline-none focus:border-[#35D0BA]"
            />
            <button
              type="submit"
              disabled={verifying}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 text-xs font-bold text-white transition hover:bg-[#0D5F59] disabled:opacity-60"
            >
              {verifying && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Verify Student
            </button>
          </form>

          {matchedStudent && !confirmedSelection && (
            <div className="mt-4 rounded-xl border border-teal-300 bg-white p-3.5">
              <div className="text-[11px] font-bold tracking-wide text-[#0F766E] uppercase">
                Student Found — Click to Select &amp; Confirm
              </div>
              <button
                type="button"
                onClick={() => setConfirmedSelection(true)}
                className="mt-2 flex w-full items-center justify-between rounded-xl border border-slate-200 bg-teal-50/50 px-4 py-3 text-left transition hover:border-[#0F766E] hover:bg-teal-50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#101D36] text-xs font-bold text-[#35D0BA]">
                    <UserCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#101D36]">
                      {matchedStudent.studentName}
                    </div>
                    <div className="text-xs text-slate-600">
                      Phone: {matchedStudent.maskedPhone} · Course{" "}
                      {matchedStudent.completionPercent}% Completed
                    </div>
                  </div>
                </div>
                <span className="rounded-lg bg-[#101D36] px-3 py-1 text-xs font-bold text-white">
                  Select &amp; Rate
                </span>
              </button>
            </div>
          )}

          {matchedStudent && confirmedSelection && (
            <form onSubmit={handleSubmitReview} className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#101D36]">
                  Submitting as: {matchedStudent.studentName}
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                  Verified Graduate
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Your Rating *
                </label>
                <div className="mt-1.5 flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-0.5 transition hover:scale-110"
                      aria-label={`Rate ${star} star`}
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= rating
                            ? "fill-amber-400 text-amber-500"
                            : "text-slate-300"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-bold text-slate-600">
                    {rating} / 5
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Your Review *
                </label>
                <textarea
                  rows={3}
                  required
                  minLength={5}
                  maxLength={1000}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share how this course helped you..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#101D36] outline-none focus:border-[#35D0BA]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#101D36] px-5 text-xs font-bold text-white transition hover:bg-[#1E3154] disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {matchedStudent.alreadyReviewed ? "Update Verified Review" : "Submit Verified Review"}
              </button>
            </form>
          )}
        </div>
      )}

      {loading ? (
        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading verified reviews...
        </div>
      ) : summary.reviews.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-500">
          No verified student reviews yet. Completed students can verify their phone number or ID above to submit the first rating.
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {summary.reviews.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rev.rating
                            ? "fill-amber-400 text-amber-500"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    <ShieldCheck className="h-3 w-3" /> Verified
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200/70">
                <div className="text-xs font-bold text-[#101D36]">
                  {rev.studentName}
                </div>
                <div className="text-[11px] text-slate-500">
                  Verified Course Graduate
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
