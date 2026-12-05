'use client';

import { useEffect, useState } from 'react';
import { OnlineTestAttempt, type Demo, type Paper, type Session } from './OnlineTestAttempt';

// Only the CRM may hand a paper to this page: question text is rendered as HTML.
const CRM_ORIGINS = [
  process.env.NEXT_PUBLIC_CRM_URL || 'https://crm.wellfindacademic.com',
  ...(process.env.NODE_ENV === 'production' ? [] : ['http://localhost:5173']),
].map((url) => url.replace(/\/+$/, ''));
const STORE_KEY = 'wf-test-preview-paper';

const SCREENS = [
  { id: 'verify', label: 'Phone & PIN' },
  { id: 'wrong_pin', label: 'Wrong PIN' },
  { id: 'locked', label: 'Locked (5 wrong tries)' },
  { id: 'not_started', label: 'Before start time' },
  { id: 'live', label: 'Test running' },
  { id: 'submitted', label: 'Submitted' },
  { id: 'expired', label: 'Time over' },
  { id: 'invalid', label: 'Invalid link' },
  { id: 'cancelled', label: 'Cancelled test' },
] as const;
type ScreenId = (typeof SCREENS)[number]['id'];

const ERRORS: Partial<Record<ScreenId, string>> = {
  wrong_pin: 'The mobile number or 4-digit PIN is not correct.',
  locked: 'Too many wrong attempts. Try again after 15 minutes.',
  invalid: 'Online test link not found or expired.',
  cancelled: 'This test has been cancelled.',
};

function demoData(id: ScreenId, paper: Paper): Omit<Demo, 'onGo'> {
  if (ERRORS[id]) return { error: ERRORS[id] };
  if (id === 'verify') return {};
  const minute = 60_000;
  const length = paper.durationMinutes * minute;
  const now = Date.now();
  const startsAt = id === 'not_started' ? now + 10 * minute : id === 'expired' ? now - length - 10 * minute : now;
  const session: Session = {
    test: { id: 0, studentName: 'Demo Student', studentClass: paper.studentClass, submissionStatus: 'not_started', submittedAt: null, objectiveScore: null, totalScore: null, maxScore: null },
    window: {
      state: id === 'not_started' ? 'not_started' : id === 'expired' ? 'expired' : 'open',
      startsAt: new Date(startsAt).toISOString(),
      endsAt: new Date(startsAt + length).toISOString(),
      serverNow: new Date(now).toISOString(),
      durationMinutes: paper.durationMinutes,
    },
    paper,
  };
  if (id !== 'submitted') return { session };
  const hasSubjective = paper.sections.some((s) => s.questions.some((q) => q.questionType === 'subjective'));
  return { session, submittedInfo: { submittedAt: new Date(now).toISOString(), objectiveScore: 0, maxScore: paper.totalMarks, hasSubjective } };
}

function readStored(): Paper | null {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORE_KEY) || 'null');
  } catch {
    return null;
  }
}

export function OnlineTestPreview() {
  const [paper, setPaper] = useState<Paper | null>(null);
  const [view, setView] = useState<{ id: ScreenId; turn: number; data: Omit<Demo, 'onGo'> } | null>(null);

  useEffect(() => {
    const show = (next: Paper) => {
      setPaper(next);
      setView({ id: 'verify', turn: 0, data: {} });
    };
    const onMessage = (event: MessageEvent) => {
      if (!CRM_ORIGINS.includes(event.origin) || event.data?.type !== 'wf-preview-paper') return;
      try {
        window.sessionStorage.setItem(STORE_KEY, JSON.stringify(event.data.paper));
      } catch {
        // ignore
      }
      show(event.data.paper);
    };
    window.addEventListener('message', onMessage);
    // A reload keeps the last paper; the opener is asked for a fresh copy either way.
    const timer = window.setTimeout(() => {
      const stored = readStored();
      if (stored) show(stored);
      CRM_ORIGINS.forEach((origin) => window.opener?.postMessage({ type: 'wf-preview-ready' }, origin));
    }, 0);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
    };
  }, []);

  if (!paper || !view) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 shadow-sm">
        Open this preview from the CRM: Question Papers, then <b>Web Preview</b>.
      </div>
    );
  }

  const go = (id: ScreenId) => setView((v) => ({ id, turn: (v?.turn ?? 0) + 1, data: demoData(id, paper) }));

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-3xl rounded-2xl border border-amber-300 bg-amber-50 p-4">
        <p className="text-sm font-bold text-[#0B1E36]">Demo preview: {paper.code} — {paper.title}</p>
        <p className="mt-1 text-xs text-slate-600">This is what the student sees online. Choose a screen. Nothing is saved or sent.</p>
        <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Preview screens">
          {SCREENS.map((screen, i) => (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={view.id === screen.id}
              onClick={() => go(screen.id)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold ${
                view.id === screen.id ? 'border-[#0B1E36] bg-[#0B1E36] text-white' : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              {i + 1}. {screen.label}
            </button>
          ))}
        </div>
      </div>
      <OnlineTestAttempt key={view.turn} token="preview" demo={{ ...view.data, onGo: go }} />
    </div>
  );
}
