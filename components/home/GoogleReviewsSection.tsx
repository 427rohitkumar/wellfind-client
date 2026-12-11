"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Star } from "lucide-react";
import {
  GOOGLE_REVIEW_LINK,
  googleReviews,
  googleReviewsSummary,
  type GoogleReview,
} from "@/content/googleReviews";

function GoogleGIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

const AVATAR_STYLES = [
  "bg-[#101D36] text-white",
  "bg-[#0F766E] text-white",
  "bg-[#1D4ED8] text-white",
  "bg-[#7C3AED] text-white",
  "bg-[#B45309] text-white",
  "bg-[#0369A1] text-white",
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

function ReviewCard({
  review,
  index,
  isHidden,
}: {
  review: GoogleReview;
  index: number;
  isHidden?: boolean;
}) {
  const [showOriginal, setShowOriginal] = useState(false);
  const avatarClass = AVATAR_STYLES[index % AVATAR_STYLES.length];
  const displayedText =
    showOriginal && review.originalComment
      ? review.originalComment
      : review.comment;

  return (
    <article
      className={`${
        isHidden ? "hidden " : "flex "
      }flex-col justify-between rounded-2xl bg-white border border-[#D7E2EE] p-6 shadow-xs hover:shadow-md hover:border-[#35D0BA]/60 transition-all duration-200`}
    >
      <div>
        {/* Card header: Avatar, Name, Date, Google G */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${avatarClass}`}
              aria-hidden="true"
            >
              {getInitials(review.reviewerName)}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#101D36] truncate">
                {review.reviewerName}
              </h3>
              <p className="text-xs text-[#53647D]">{review.dateLabel}</p>
            </div>
          </div>

          <span
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F8FAFC] border border-[#E5ECF4] shrink-0"
            title="Verified Google Review"
          >
            <GoogleGIcon className="w-4 h-4" />
          </span>
        </div>

        {/* Stars */}
        <div
          className="flex items-center gap-1 mb-3"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < review.rating
                  ? "text-[#FBBC04] fill-[#FBBC04]"
                  : "text-slate-200 fill-slate-200"
              }`}
            />
          ))}
        </div>

        {/* Review Body */}
        {displayedText ? (
          <p className="text-sm text-[#344054] leading-relaxed">
            &ldquo;{displayedText}&rdquo;
          </p>
        ) : (
          <p className="text-sm italic text-[#53647D]">
            Rated {review.rating} out of 5 stars on Google.
          </p>
        )}
      </div>

      {/* Card Footer */}
      <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2 text-xs">
        <span className="text-[#53647D] font-medium">Posted on Google</span>
        {review.originalComment && (
          <button
            type="button"
            onClick={() => setShowOriginal((prev) => !prev)}
            className="text-[#0F766E] hover:text-[#101D36] font-semibold transition-colors cursor-pointer"
          >
            {showOriginal ? "View English" : "View Original"}
          </button>
        )}
      </div>
    </article>
  );
}

export function GoogleReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 6;

  return (
    <section
      id="google-reviews"
      className="relative py-14 sm:py-18 lg:py-24 bg-[#F8FAFC] border-b border-[#D7E2EE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row + Google Rating Summary Card */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D7E2EE] text-xs font-bold tracking-wide text-[#101D36] mb-4 shadow-2xs">
              <GoogleGIcon className="w-3.5 h-3.5" />
              <span>VERIFIED GOOGLE REVIEWS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101D36] tracking-tight leading-tight">
              Trusted by Parents &amp; Students on{" "}
              <span className="text-[#0F766E]">Google</span>
            </h2>

            <p className="mt-3 text-base sm:text-lg text-[#53647D] leading-relaxed">
              Real feedback from families across Patna who chose Wellfind
              Academic for structured one-to-one home tuition.
            </p>
          </div>

          {/* Google Rating Summary Box */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 rounded-2xl bg-white border border-[#D7E2EE] px-5 py-4 shadow-xs shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#F8FAFC] border border-[#E5ECF4] flex items-center justify-center shrink-0">
                <GoogleGIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-extrabold text-[#101D36]">
                    {googleReviewsSummary.averageRating.toFixed(1)}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.round(googleReviewsSummary.averageRating)
                            ? "text-[#FBBC04] fill-[#FBBC04]"
                            : "text-slate-200 fill-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#53647D] font-medium">
                  Based on {googleReviewsSummary.totalReviews} Google reviews
                </p>
              </div>
            </div>

            <a
              href={GOOGLE_REVIEW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#101D36] hover:bg-[#1B2E52] text-white text-sm font-semibold transition-colors shadow-xs whitespace-nowrap"
            >
              <span>Review us on Google</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {googleReviews.map((review, idx) => (
            <ReviewCard
              key={review.id}
              review={review}
              index={idx}
              isHidden={!showAll && idx >= INITIAL_COUNT}
            />
          ))}
        </div>

        {/* Bottom Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {googleReviews.length > INITIAL_COUNT && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#D7E2EE] hover:border-[#101D36] text-sm font-semibold text-[#101D36] transition-colors shadow-2xs cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Show Fewer Reviews</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Show All {googleReviews.length} Reviews</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          )}

          <a
            href={GOOGLE_REVIEW_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EAF0F8] hover:bg-[#DCE6F3] text-sm font-semibold text-[#101D36] transition-colors"
          >
            <GoogleGIcon className="w-4 h-4" />
            <span>View All on Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
