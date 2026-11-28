"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  MessageSquarePlus,
  Send,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export type FeedbackRole = "Parent" | "Student" | "Teacher";

export interface AssessmentFeedbackItem {
  id: string;
  role: FeedbackRole;
  name: string;
  context: string; // e.g., "Parent · Class 7" or "Teacher · Maths"
  rating: number;
  comment: string;
  verifiedDate: string;
}

/**
 * Real verified reviews will be loaded from the backend API once connected.
 * Kept empty on purpose so no unverified or invented testimonials are shown.
 */
const VERIFIED_FEEDBACK: AssessmentFeedbackItem[] = [];

const ROLE_TABS: Array<"All" | FeedbackRole> = [
  "All",
  "Parent",
  "Student",
  "Teacher",
];

export function AssessmentFeedbackSection() {
  const [activeRole, setActiveRole] = useState<"All" | FeedbackRole>("All");
  const [showForm, setShowForm] = useState(false);
  const [role, setRole] = useState<FeedbackRole>("Parent");
  const [name, setName] = useState("");
  const [context, setContext] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittedPreview, setSubmittedPreview] = useState<
    AssessmentFeedbackItem[]
  >([]);
  const [justSubmitted, setJustSubmitted] = useState(false);

  const allItems = [...submittedPreview, ...VERIFIED_FEEDBACK];
  const filteredItems =
    activeRole === "All"
      ? allItems
      : allItems.filter((item) => item.role === activeRole);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newItem: AssessmentFeedbackItem = {
      id: `preview-${Date.now()}`,
      role,
      name: name.trim(),
      context: context.trim() || role,
      rating,
      comment: comment.trim(),
      verifiedDate: "Just now (Preview)",
    };

    setSubmittedPreview((prev) => [newItem, ...prev]);
    setName("");
    setContext("");
    setComment("");
    setRating(5);
    setJustSubmitted(true);
    setShowForm(false);
  }

  return (
    <section
      id="feedback"
      className="py-12 md:py-16 bg-[#F7FAFC] border-t border-b border-[#D7E2EE]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <Badge variant="subtle" size="sm" className="mb-2.5">
              Verified Test Feedback
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101D36]">
              Real Experiences: Parents, Students &amp; Teachers
            </h2>
            <p className="mt-1.5 text-sm text-[#53647D]">
              Collected via direct feedback link after test &amp; teacher matching.
            </p>
          </div>

          <Button
            variant={showForm ? "secondary" : "primary"}
            size="md"
            onClick={() => {
              setShowForm((v) => !v);
              setJustSubmitted(false);
            }}
          >
            <MessageSquarePlus className="w-4 h-4" />
            {showForm ? "Close Form" : "Share Test Feedback"}
          </Button>
        </div>

        {/* Role Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {ROLE_TABS.map((tab) => {
            const active = activeRole === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveRole(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#101D36] text-white"
                    : "bg-white text-[#53647D] border border-[#D7E2EE] hover:text-[#101D36]"
                }`}
              >
                {tab === "All" ? "All Reviews" : `${tab}s`}
              </button>
            );
          })}
        </div>

        {/* Success Notice after local preview submit */}
        {justSubmitted && (
          <div className="mb-6 rounded-xl bg-[#D7F6F1] border border-[#35D0BA] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#0A4D45]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Feedback preview added below. Live backend storage will save &amp; verify submissions in the next phase.
          </div>
        )}

        {/* Client-side Feedback Form (for direct link ? / #feedback) */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 rounded-2xl bg-white border border-[#D7E2EE] p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-[#101D36]">
                How Did the Assessment Test Help You?
              </h3>
              <span className="text-[11px] font-semibold text-[#53647D] bg-[#EAF0F8] px-2.5 py-1 rounded-full">
                Client Preview Mode
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#101D36] mb-1.5">
                  I am a
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["Parent", "Student", "Teacher"] as FeedbackRole[]).map(
                    (r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          role === r
                            ? "bg-[#101D36] text-white border-[#101D36]"
                            : "bg-[#FBFDFF] text-[#53647D] border-[#D7E2EE]"
                        }`}
                      >
                        {r}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#101D36] mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rajesh Kumar"
                  className="w-full rounded-lg border border-[#D7E2EE] px-3 py-2 text-sm text-[#101D36] focus:outline-none focus:ring-2 focus:ring-[#35D0BA]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#101D36] mb-1.5">
                  Class / Subject (Optional)
                </label>
                <input
                  type="text"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="e.g., Class 8 · Boring Road"
                  className="w-full rounded-lg border border-[#D7E2EE] px-3 py-2 text-sm text-[#101D36] focus:outline-none focus:ring-2 focus:ring-[#35D0BA]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-bold text-[#101D36] mb-1.5">
                Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating
                          ? "fill-[#F59E0B] text-[#F59E0B]"
                          : "text-[#CBD5E1]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-bold text-[#101D36] mb-1.5">
                Your Experience *
              </label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share how the test helped understand the student's level or match the right teacher..."
                className="w-full rounded-lg border border-[#D7E2EE] px-3 py-2 text-sm text-[#101D36] focus:outline-none focus:ring-2 focus:ring-[#35D0BA]"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <Button type="submit" variant="accent" size="md">
                <Send className="w-4 h-4" />
                Submit Feedback
              </Button>
            </div>
          </form>
        )}

        {/* Reviews Grid or Clean Empty State */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-[#D7E2EE] p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#D7F6F1] text-[#0A4D45]">
                      {item.role}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#344054] leading-relaxed">
                    &ldquo;{item.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EAF0F8] flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-[#101D36]">{item.name}</p>
                    <p className="text-[#53647D]">{item.context}</p>
                  </div>
                  <span className="text-[11px] font-medium text-[#00A896] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {item.verifiedDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-[#CBD5E1] p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF0F8] text-[#101D36]">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="mt-3 text-base font-bold text-[#101D36]">
              Verified Reviews Appear Here
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#53647D] max-w-md mx-auto">
              After each assessment &amp; tutor match, we send a feedback link to
              the parent, student, and teacher. Only genuine verified feedback is
              displayed here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
