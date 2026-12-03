'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3004').replace(/\/+$/, '');
const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function OnlineTestAttempt({ token }: { token: string }) {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [session, setSession] = useState<{
    test: {
      id: number;
      studentName: string;
      studentClass: string;
      submissionStatus: string;
      submittedAt: string | null;
      objectiveScore: number | null;
      totalScore: number | null;
      maxScore: number | null;
    };
    paper: {
      code: string;
      title: string;
      studentClass: string;
      durationMinutes: number;
      totalMarks: number;
      instructions: string;
      sections: Array<{
        category: string;
        title: string;
        instructions?: string;
        questions: Array<{
          prompt: string;
          marks: number;
          questionType: 'objective' | 'subjective';
          subType: string;
          options: string[];
          answerLines?: number;
        }>;
      }>;
    };
  } | null>(null);

  const [answers, setAnswers] = useState<Record<string, number | number[] | string>>({});
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    submittedAt: string;
    objectiveScore: number;
    maxScore: number;
    hasSubjective: boolean;
  } | null>(null);

  useEffect(() => {
    if (secondsLeft === null || secondsLeft <= 0 || submittedInfo) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s !== null && s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [secondsLeft, submittedInfo]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/public/online-tests/${encodeURIComponent(token)}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phone.trim(), pin: pin.trim() }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.message || 'Verification failed.');
      const data = json?.data || json;
      setSession(data);
      if (data?.test?.submissionStatus === 'submitted') {
        setSubmittedInfo({
          submittedAt: data.test.submittedAt || new Date().toISOString(),
          objectiveScore: Number(data.test.objectiveScore || 0),
          maxScore: Number(data.test.maxScore || data.paper?.totalMarks || 100),
          hasSubjective: true,
        });
      } else {
        setSecondsLeft(Number(data?.paper?.durationMinutes || 45) * 60);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      setVerifying(false);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/public/online-tests/${encodeURIComponent(token)}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phone.trim(), pin: pin.trim(), answers }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.message || 'Could not submit test.');
      const data = json?.data || json;
      setSubmittedInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit test.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!session) {
    return (
      <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="bg-gradient-to-br from-[#0B1E36] via-[#101D36] to-[#162B4D] px-6 py-5 text-white">
          <Image src="/horizontal-logo.png" alt="Wellfind Academic" width={160} height={38} className="h-9 w-auto object-contain" priority />
          <h1 className="mt-4 text-xl font-bold text-white">Online Assessment Verification</h1>
          <p className="mt-1 text-xs text-slate-300">Enter your registered mobile number and the 4-digit PIN shared by your teacher.</p>
        </div>
        <form onSubmit={handleVerify} className="space-y-4 p-6">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Registered Mobile Number *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 9661421824"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#35D0BA]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">4-Digit Access PIN *</label>
            <input
              type="text"
              required
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="e.g. 4829"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tracking-widest outline-none focus:border-[#35D0BA]"
            />
          </div>
          <button
            type="submit"
            disabled={verifying}
            className="w-full cursor-pointer rounded-xl bg-[#35D0BA] px-5 py-3 text-sm font-extrabold text-[#0B1E36] shadow-md transition hover:bg-[#29B8A3] disabled:opacity-60"
          >
            {verifying ? 'Verifying…' : 'Verify & Start Test'}
          </button>
        </form>
      </div>
    );
  }

  if (submittedInfo) {
    return (
      <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-xl">
        <div className="bg-gradient-to-br from-[#0B1E36] via-[#101D36] to-[#162B4D] px-6 py-5 text-white">
          <Image src="/horizontal-logo.png" alt="Wellfind Academic" width={160} height={38} className="h-9 w-auto object-contain" />
          <h1 className="mt-4 text-xl font-bold text-[#35D0BA]">Test Submitted Successfully</h1>
          <p className="mt-1 text-xs text-slate-300">Your responses are locked and cannot be edited.</p>
        </div>
        <div className="space-y-3 p-6 text-sm text-slate-700">
          <p><b>Student:</b> {session.test.studentName} ({session.test.studentClass})</p>
          <p><b>Question Paper:</b> {session.paper.code} — {session.paper.title}</p>
          <p><b>Objective Auto-Score:</b> {submittedInfo.objectiveScore} / {submittedInfo.maxScore}</p>
          <p className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-xs text-teal-900">
            {submittedInfo.hasSubjective
              ? 'Your assigned teacher will review your subjective answers and share the final evaluation report.'
              : 'Your assessment score has been recorded.'}
          </p>
        </div>
      </div>
    );
  }

  const mins = secondsLeft !== null ? Math.floor(secondsLeft / 60) : 0;
  const secs = secondsLeft !== null ? secondsLeft % 60 : 0;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-br from-[#0B1E36] via-[#101D36] to-[#162B4D] px-6 py-5 text-white">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#35D0BA]">
              {session.paper.code} · {session.test.studentName}
            </div>
            <h1 className="mt-1 text-xl font-bold">{session.paper.title}</h1>
          </div>
          <div className="rounded-xl bg-white/10 px-4 py-2 text-right">
            <div className="text-[11px] text-teal-200">Time Remaining</div>
            <div className="font-mono text-lg font-extrabold text-[#35D0BA]">
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
          </div>
        </div>
        {session.paper.instructions && (
          <div
            className="border-b border-slate-200 bg-slate-50 px-6 py-3 text-xs text-slate-700"
            dangerouslySetInnerHTML={{ __html: session.paper.instructions }}
          />
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      {session.paper.sections.map((sec, sIdx) => (
        <div key={sIdx} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-[#0B1E36]">{sec.title}</h2>
            {sec.instructions && <p className="mt-1 text-xs text-slate-500">{sec.instructions}</p>}
          </div>

          <div className="space-y-6">
            {sec.questions.map((qItem, qIdx) => {
              const key = `${sIdx}_${qIdx}`;
              const cur = answers[key];
              return (
                <div key={key} className="space-y-3 border-b border-slate-100 pb-5 last:border-0 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="text-sm font-medium text-slate-900"
                      dangerouslySetInnerHTML={{ __html: `<b>Q${qIdx + 1}.</b> ${qItem.prompt}` }}
                    />
                    <span className="shrink-0 text-xs font-semibold text-slate-500">[{qItem.marks} marks]</span>
                  </div>

                  {qItem.questionType === 'objective' ? (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {qItem.options.map((opt, oIdx) => {
                        const isMulti = qItem.subType === 'multi_select';
                        const selected = isMulti ? Array.isArray(cur) && cur.includes(oIdx) : cur === oIdx;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => {
                              if (isMulti) {
                                const arr = Array.isArray(cur) ? cur : [];
                                setAnswers((prev) => ({
                                  ...prev,
                                  [key]: arr.includes(oIdx) ? arr.filter((x) => x !== oIdx) : [...arr, oIdx],
                                }));
                              } else {
                                setAnswers((prev) => ({ ...prev, [key]: oIdx }));
                              }
                            }}
                            className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                              selected
                                ? 'border-[#0B1E36] bg-[#0B1E36]/5 font-semibold text-[#0B1E36]'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="font-bold text-slate-500">({OPTION_LABELS[oIdx] || oIdx + 1})</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <textarea
                      rows={Math.max(3, Number(qItem.answerLines || 4))}
                      value={typeof cur === 'string' ? cur : ''}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [key]: e.target.value }))}
                      placeholder="Write your answer here..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#35D0BA]"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex justify-end pb-8">
        <button
          type="button"
          disabled={submitting}
          onClick={handleSubmit}
          className="cursor-pointer rounded-xl bg-[#35D0BA] px-7 py-3.5 text-base font-extrabold text-[#0B1E36] shadow-lg transition hover:bg-[#29B8A3] disabled:opacity-60"
        >
          {submitting ? 'Submitting…' : 'Confirm & Submit Test'}
        </button>
      </div>
    </div>
  );
}
