"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, ShieldCheck, Star } from "lucide-react";
import {
  fetchReviewInviteByToken,
  submitReviewInviteByToken,
  type ReviewInviteDetails,
} from "@/lib/courses";

export default function CourseReviewInviteClient({ token }: { token: string }) {
  const [invite, setInvite] = useState<ReviewInviteDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [identifier, setIdentifier] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let active = true;
    fetchReviewInviteByToken(token)
      .then((res) => {
        if (!active) return;
        setInvite(res);
        if (res.existingReview) {
          setRating(res.existingReview.rating);
          setComment(res.existingReview.comment);
        }
      })
      .catch((err) => {
        if (active) {
          setLoadError(err instanceof Error ? err.message : "Invalid review link.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!identifier.trim()) {
      setSubmitError("Please enter your registered Phone Number or Enrollment ID.");
      return;
    }
    setSubmitting(true);
    try {
      await submitReviewInviteByToken(token, {
        identifier: identifier.trim(),
        rating,
        comment: comment.trim(),
      });
      setDone(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {loading ? (
        <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-[#0F766E]" />
          Loading your review invitation...
        </div>
      ) : loadError || !invite ? (
        <div className="py-8 text-center">
          <h1 className="text-xl font-extrabold text-[#101D36]">
            Review Link Unavailable
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {loadError || "This link is invalid or expired."}
          </p>
          <Link
            href="/courses"
            className="mt-5 inline-flex rounded-xl bg-[#101D36] px-5 py-2.5 text-xs font-bold text-white"
          >
            Browse Skill Courses
          </Link>
        </div>
      ) : done ? (
        <div className="py-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#101D36]">
            Thank You, {invite.studentName}!
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Your verified rating and review for <strong>{invite.courseTitle}</strong> has been published.
          </p>
          {invite.courseSlug && (
            <Link
              href={`/courses/${invite.courseSlug}`}
              className="mt-6 inline-flex rounded-xl bg-[#101D36] px-5 py-2.5 text-xs font-bold text-white"
            >
              View on Course Page
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0F766E]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Student Rating
          </div>
          <h1 className="mt-3 text-2xl font-extrabold text-[#101D36]">
            Rate &amp; Review {invite.courseTitle}
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Hi <strong>{invite.studentName}</strong> ({invite.maskedPhone}) — verify your Phone Number or Enrollment ID below to submit your rating.
          </p>

          {submitError && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Verify Phone Number or Enrollment ID *
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter your 10-digit Phone Number or Enrollment ID"
                className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm text-[#101D36] outline-none focus:border-[#35D0BA]"
              />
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
                      className={`h-7 w-7 ${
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
                rows={4}
                required
                minLength={5}
                maxLength={1000}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your honest experience with this course..."
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#101D36] outline-none focus:border-[#35D0BA]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#101D36] text-sm font-bold text-white transition hover:bg-[#1E3154] disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Submit Verified Review
            </button>
          </form>
        </>
      )}
    </div>
  );
}
