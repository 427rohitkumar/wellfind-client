'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  getPublicFeedbackByToken,
  lookupPublicFeedbackTargets,
  submitPublicFeedback,
  type PublicFeedbackByToken,
  type PublicFeedbackStudentLookup,
} from '@/lib/api';

const RATING_LABELS: Record<number, string> = {
  1: 'Poor — Needs urgent attention',
  2: 'Below Average — Needs improvement',
  3: 'Average — Satisfactory',
  4: 'Good — Happy with teaching',
  5: 'Excellent — Very satisfied',
};

export default function TutorFeedbackForm({ token }: { token?: string }) {
  const [tokenData, setTokenData] = useState<PublicFeedbackByToken | null>(null);
  const [loadingToken, setLoadingToken] = useState(Boolean(token));

  const [lookupMode, setLookupMode] = useState<'phone' | 'id'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [studentId, setStudentId] = useState('');
  const [lookingUp, setLookingUp] = useState(false);
  const [students, setStudents] = useState<PublicFeedbackStudentLookup[]>([]);
  const [selectedAllocationId, setSelectedAllocationId] = useState<number | null>(null);

  const [rating, setRating] = useState<number>(5);
  const [satisfied, setSatisfied] = useState<boolean>(true);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    rating: number;
    teacherName: string;
    studentName: string;
    subject: string;
  } | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;
    (async () => {
      try {
        const res = await getPublicFeedbackByToken(token);
        if (!active) return;
        if (res.success && res.data) {
          setTokenData(res.data);
          setSelectedAllocationId(res.data.allocationId);
        } else {
          setError(res.message || 'Feedback link not found or expired.');
        }
      } catch {
        if (active) setError('Unable to load feedback form.');
      } finally {
        if (active) setLoadingToken(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [token]);

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    if (lookingUp) return;
    setLookingUp(true);
    setError('');
    setStudents([]);
    setSelectedAllocationId(null);
    try {
      const res = await lookupPublicFeedbackTargets(
        lookupMode === 'phone' ? { phoneNumber: phoneNumber.trim() } : { studentId: studentId.trim() },
      );
      if (res.success && res.data?.students?.length) {
        setStudents(res.data.students);
        const firstAlloc = res.data.students[0]?.allocations[0];
        if (firstAlloc) setSelectedAllocationId(firstAlloc.allocationId);
      } else {
        setError(res.message || 'No student or allocated teacher found.');
      }
    } catch {
      setError('Could not look up your details. Please try again.');
    } finally {
      setLookingUp(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await submitPublicFeedback({
        ...(token ? { token } : { allocationId: selectedAllocationId ?? undefined }),
        rating,
        satisfied,
        message,
      });
      if (res.success && res.data) {
        setSubmitted(res.data);
      } else {
        setError(res.message || 'Please check your feedback and try again.');
      }
    } catch {
      setError('Could not submit feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingToken) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <p className="text-sm font-medium text-slate-600">Loading feedback form…</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-teal-200 bg-white p-8 text-center shadow-lg">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D7F6F1] text-2xl font-bold text-[#0F6F63]">
          ✓
        </div>
        <h2 className="mt-4 text-2xl font-bold text-[#101D36]">Thank You for Your Feedback!</h2>
        <p className="mt-2 text-sm text-slate-600">
          Your {submitted.rating}/5 rating for <strong className="text-[#101D36]">{submitted.teacherName}</strong> ({submitted.subject}) has been recorded for <strong className="text-[#101D36]">{submitted.studentName}</strong>.
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Wellfind Academic reviews every parent/student feedback to ensure the best home tuition quality.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
      <div className="bg-[#101D36] px-6 py-6 text-white sm:px-8">
        <span className="inline-flex items-center rounded-full bg-[#35D0BA]/15 px-3 py-1 text-xs font-semibold text-[#35D0BA] ring-1 ring-[#35D0BA]/30">
          Wellfind Academic · Quality Care
        </span>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">Share Your Tutor Feedback</h1>
        <p className="mt-1.5 text-sm text-slate-300">
          Tell us how your home tuition is going. If you are not satisfied, our team will step in immediately.
        </p>
      </div>

      <div className="p-6 sm:p-8">
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Token mode: show pre-loaded student & teacher */}
        {token && tokenData && (
          <div className="mb-6 rounded-2xl border border-[#D7E2EE] bg-slate-50 p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#0F6F63]">Verified Tuition Record</div>
            <div className="mt-1.5 text-base font-bold text-[#101D36]">
              Tutor: {tokenData.teacher?.name || 'Assigned Tutor'} ({tokenData.subject})
            </div>
            {tokenData.student && (
              <div className="mt-1 text-sm text-slate-600">
                Student: <strong className="text-slate-900">{tokenData.student.name}</strong> · {tokenData.student.studentClass} · {tokenData.student.locality}
              </div>
            )}
          </div>
        )}

        {/* Public lookup mode: Student ID or Phone Number */}
        {!token && (
          <form onSubmit={handleLookup} className="mb-6 rounded-2xl border border-[#D7E2EE] bg-slate-50/70 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#101D36]">Step 1: Find Your Student &amp; Tutor</span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setLookupMode('phone')}
                  className={`rounded-md px-3 py-1 font-semibold transition ${
                    lookupMode === 'phone' ? 'bg-[#101D36] text-white' : 'text-slate-600'
                  }`}
                >
                  Phone Number
                </button>
                <button
                  type="button"
                  onClick={() => setLookupMode('id')}
                  className={`rounded-md px-3 py-1 font-semibold transition ${
                    lookupMode === 'id' ? 'bg-[#101D36] text-white' : 'text-slate-600'
                  }`}
                >
                  Student ID
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
              {lookupMode === 'phone' ? (
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter registered parent phone number"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#35D0BA] focus:outline-none"
                />
              ) : (
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter your Student ID (e.g. 12)"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#35D0BA] focus:outline-none"
                />
              )}
              <button
                type="submit"
                disabled={lookingUp}
                className="rounded-xl bg-[#101D36] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B2B47] disabled:opacity-60"
              >
                {lookingUp ? 'Searching…' : 'Find My Tutor'}
              </button>
            </div>

            {students.length > 0 && (
              <div className="mt-4 space-y-2.5">
                {students.map((st) => (
                  <div key={st.id} className="rounded-xl border border-teal-200 bg-white p-3.5">
                    <div className="text-xs font-semibold text-[#0F6F63]">
                      Student #{st.id}: {st.name} · {st.studentClass} · {st.locality}
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {st.allocations.map((al) => (
                        <label
                          key={al.allocationId}
                          className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm transition ${
                            selectedAllocationId === al.allocationId
                              ? 'border-[#35D0BA] bg-[#D7F6F1]/40 font-semibold text-[#101D36]'
                              : 'border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="allocation"
                              checked={selectedAllocationId === al.allocationId}
                              onChange={() => setSelectedAllocationId(al.allocationId)}
                            />
                            {al.teacherName} ({al.subject})
                          </span>
                          <span className="text-xs capitalize text-slate-500">{al.status}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </form>
        )}

        {/* Feedback Form */}
        {(tokenData || selectedAllocationId) && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#101D36]">
                1. Rate your tutor <span className="text-red-500">*</span>
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => {
                      setRating(star);
                      setSatisfied(star >= 3);
                    }}
                    className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
                      rating >= star
                        ? 'border-amber-400 bg-amber-50 text-amber-700'
                        : 'border-slate-200 bg-white text-slate-400'
                    }`}
                  >
                    ★ {star}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-600">{RATING_LABELS[rating]}</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#101D36]">
                2. Are you satisfied with the teaching?
              </label>
              <div className="mt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setSatisfied(true)}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    satisfied
                      ? 'border-teal-500 bg-[#D7F6F1] text-[#0F6F63]'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  Yes, Satisfied
                </button>
                <button
                  type="button"
                  onClick={() => setSatisfied(false)}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    !satisfied
                      ? 'border-red-400 bg-red-50 text-red-700'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  Not Satisfied / Need Support
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#101D36]">
                3. Your Feedback Message <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={4}
                required
                minLength={3}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what is going well, or any concern (punctuality, explanation, behaviour, tutor change request)…"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 focus:border-[#35D0BA] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#35D0BA] px-5 py-3.5 text-sm font-bold text-[#101D36] shadow-sm transition hover:bg-[#2BBFA9] disabled:opacity-60"
            >
              {submitting ? 'Submitting Feedback…' : 'Submit Feedback'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
