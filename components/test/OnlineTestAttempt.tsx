'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3004').replace(/\/+$/, '');
const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];

type TestWindow = {
  state: 'not_started' | 'open' | 'expired';
  startsAt: string;
  endsAt: string;
  serverNow: string;
  durationMinutes: number;
};

export type Paper = {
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

export type Session = {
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
  window: TestWindow;
  paper: Paper;
};

type SubmittedInfo = {
  submittedAt: string;
  objectiveScore: number | null;
  maxScore: number | null;
  hasSubjective: boolean;
};

/** Staff preview: shows one screen of the test from given data. Nothing is sent to the API or saved. */
export type Demo = {
  session?: Session;
  submittedInfo?: SubmittedInfo;
  error?: string;
  onGo: (screen: 'not_started' | 'live' | 'submitted') => void;
};

const deviceNow = () => Date.now();

const formatWhen = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

function formatLeft(total: number) {
  const days = Math.floor(total / 86400);
  const clock = [Math.floor((total % 86400) / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
  return days > 0 ? `${days}d ${clock}` : clock;
}

// Answers survive a page reload during the test. Storage can be unavailable (private mode).
const answersKey = (token: string) => `wf-test-answers-${token}`;
function readAnswers(token: string) {
  try {
    return JSON.parse(window.localStorage.getItem(answersKey(token)) || '{}');
  } catch {
    return {};
  }
}
function storeAnswers(token: string, value: unknown) {
  try {
    if (value === null) window.localStorage.removeItem(answersKey(token));
    else window.localStorage.setItem(answersKey(token), JSON.stringify(value));
  } catch {
    // ignore
  }
}

function Notice({ title, tone, children }: { title: string; tone: 'wait' | 'over'; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
      <div className="bg-gradient-to-br from-[#0B1E36] via-[#101D36] to-[#162B4D] px-6 py-5 text-white">
        <Image src="/horizontal-logo.png" alt="Wellfind Academic" width={160} height={38} className="h-9 w-auto object-contain" />
        <h1 className={`mt-4 text-xl font-bold ${tone === 'wait' ? 'text-[#35D0BA]' : 'text-amber-300'}`}>{title}</h1>
      </div>
      <div className="space-y-3 p-6 text-sm text-slate-700">{children}</div>
    </div>
  );
}

export function OnlineTestAttempt({ token, demo }: { token: string; demo?: Demo }) {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(demo?.error ?? '');

  const [session, setSession] = useState<Session | null>(demo?.session ?? null);

  const [answers, setAnswers] = useState<Record<string, number | number[] | string>>({});
  const [submittedInfo, setSubmittedInfo] = useState<SubmittedInfo | null>(demo?.submittedInfo ?? null);
  // Server time minus this device's time, so a wrong phone clock cannot change the test time.
  const [clock, setClock] = useState(() => ({ now: demo ? deviceNow() : 0, offset: 0 }));
  const answersRef = useRef(answers);
  const busyRef = useRef(false);
  const autoDoneRef = useRef(false);

  const post = async (path: 'verify' | 'submit', extra: object = {}) => {
    const res = await fetch(`${API_BASE}/api/public/online-tests/${encodeURIComponent(token)}/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: phone.trim(), pin: pin.trim(), ...extra }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json?.message || 'Something went wrong. Please try again.');
    return json?.data || json;
  };

  const openTest = async () => {
    if (demo) return demo.onGo(demo.session?.window.state === 'not_started' ? 'live' : 'not_started');
    if (busyRef.current) return;
    busyRef.current = true;
    setVerifying(true);
    setError('');
    try {
      const data = await post('verify');
      const now = deviceNow();
      setClock({ now, offset: Date.parse(data.window.serverNow) - now });
      if (data.window.state === 'open') {
        const saved = readAnswers(token);
        answersRef.current = saved;
        setAnswers(saved);
      }
      autoDoneRef.current = false;
      setSession(data);
      if (data.test.submissionStatus === 'submitted') {
        setSubmittedInfo({
          submittedAt: data.test.submittedAt || '',
          objectiveScore: data.test.objectiveScore,
          maxScore: data.test.maxScore,
          hasSubjective: data.test.totalScore === null,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      busyRef.current = false;
      setVerifying(false);
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    void openTest();
  };

  const handleSubmit = async () => {
    if (demo) return demo.onGo('submitted');
    if (busyRef.current) return;
    busyRef.current = true;
    setSubmitting(true);
    setError('');
    try {
      const data = await post('submit', { answers: answersRef.current });
      storeAnswers(token, null);
      setSubmittedInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit test.');
    } finally {
      busyRef.current = false;
      setSubmitting(false);
    }
  };

  const updateAnswer = (key: string, value: number | number[] | string) => {
    const next = { ...answersRef.current, [key]: value };
    answersRef.current = next;
    if (!demo) storeAnswers(token, next);
    setAnswers(next);
  };

  const state = session?.window.state;
  const target = session ? Date.parse(state === 'open' ? session.window.endsAt : session.window.startsAt) : 0;
  const secondsLeft = Math.max(0, Math.ceil((target - (clock.now + clock.offset)) / 1000));

  // Runs every second: counts down, opens the test at the start time and submits it at the end.
  const tickRef = useRef(() => {});
  useEffect(() => {
    tickRef.current = () => {
      const now = deviceNow();
      setClock((c) => ({ ...c, now }));
      if (!session || submittedInfo || autoDoneRef.current || target > now + clock.offset) return;
      if (state === 'not_started') {
        autoDoneRef.current = true;
        void openTest();
      } else if (state === 'open') {
        autoDoneRef.current = true;
        void handleSubmit();
      }
    };
  });
  useEffect(() => {
    const id = setInterval(() => tickRef.current(), 1000);
    return () => clearInterval(id);
  }, []);

  // Bring each new screen into view, e.g. the result after pressing submit at the bottom of the paper.
  const windowState = session?.window.state;
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [submittedInfo, windowState]);

  if (!session) {
    return (
      <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="bg-gradient-to-br from-[#0B1E36] via-[#101D36] to-[#162B4D] px-6 py-5 text-white">
          <Image src="/horizontal-logo.png" alt="Wellfind Academic" width={160} height={38} className="h-9 w-auto object-contain" priority />
          <h1 className="mt-4 text-xl font-bold text-white">Online Assessment Verification</h1>
          <p className="mt-1 text-xs text-slate-300">Enter your registered mobile number and the 4-digit PIN sent to you on WhatsApp.</p>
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
              inputMode="numeric"
              maxLength={4}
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
          <p><b>Objective Auto-Score:</b> {submittedInfo.objectiveScore ?? 0} / {submittedInfo.maxScore ?? session.paper.totalMarks}</p>
          <p className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-xs text-teal-900">
            {submittedInfo.hasSubjective
              ? 'Your assigned teacher will review your subjective answers and share the final evaluation report.'
              : 'Your assessment score has been recorded.'}
          </p>
        </div>
      </div>
    );
  }

  if (state === 'not_started') {
    return (
      <Notice title="Your test has not started yet" tone="wait">
        <p><b>Student:</b> {session.test.studentName} ({session.test.studentClass})</p>
        <p><b>Test:</b> {session.paper.title} ({session.window.durationMinutes} minutes)</p>
        <p><b>Starts:</b> {formatWhen(session.window.startsAt)}</p>
        <div className="rounded-xl bg-[#0B1E36] px-4 py-5 text-center">
          <div className="text-[11px] uppercase tracking-wider text-teal-200">Starts in</div>
          <div className="font-mono text-3xl font-extrabold text-[#35D0BA]" role="timer">{formatLeft(secondsLeft)}</div>
        </div>
        <p className="text-xs text-slate-500">Keep this page open. The questions appear automatically at the start time.</p>
        {error && <p className="text-xs font-medium text-red-700">{error}</p>}
        <button type="button" onClick={() => void openTest()} disabled={verifying} className="w-full cursor-pointer rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#0B1E36] disabled:opacity-60">
          {verifying ? 'Checking…' : 'Check again'}
        </button>
      </Notice>
    );
  }

  if (state === 'expired') {
    return (
      <Notice title="This test has expired" tone="over">
        <p><b>Student:</b> {session.test.studentName} ({session.test.studentClass})</p>
        <p>The test time ({formatWhen(session.window.startsAt)} to {formatWhen(session.window.endsAt)}) is over, so it can no longer be opened.</p>
        <p className="text-xs text-slate-500">Please contact Wellfind Academic or your teacher for a new date.</p>
      </Notice>
    );
  }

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
              {formatLeft(secondsLeft)}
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
                                updateAnswer(key, arr.includes(oIdx) ? arr.filter((x) => x !== oIdx) : [...arr, oIdx]);
                              } else {
                                updateAnswer(key, oIdx);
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
                      onChange={(e) => updateAnswer(key, e.target.value)}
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
