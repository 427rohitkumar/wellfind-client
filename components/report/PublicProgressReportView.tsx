'use client';

import { useEffect, useState } from 'react';
import { getPublicProgressReport, type PublicProgressReport } from '@/lib/api';

export default function PublicProgressReportView({ token }: { token: string }) {
  const [report, setReport] = useState<PublicProgressReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await getPublicProgressReport(token);
        if (!active) return;
        if (res.success && res.data) setReport(res.data);
        else setError(res.message || 'Progress report not found.');
      } catch {
        if (active) setError('Unable to load progress report.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [token]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-600">Loading progress report…</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Report Unavailable</h1>
        <p className="mt-2 text-sm text-red-600">{error || 'This report link is invalid or expired.'}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="border-b border-slate-100 pb-4">
        <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
          Wellfind Academic · Parent Progress Report
        </span>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">{report.student.name}</h1>
        <p className="mt-1 text-sm text-slate-600">
          {report.student.studentClass} · Subject: <strong className="text-slate-900">{report.subject}</strong> · Tutor: {report.teacher.name}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-slate-50 p-3 text-center">
          <div className="text-xs text-slate-500">Classes Taught</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{report.attendance.taughtCount}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 text-center">
          <div className="text-xs text-slate-500">Attendance</div>
          <div className="mt-1 text-xl font-bold text-emerald-700">
            {report.attendance.attendanceRate !== null ? `${report.attendance.attendanceRate}%` : '—'}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 text-center">
          <div className="text-xs text-slate-500">Avg Focus</div>
          <div className="mt-1 text-xl font-bold text-slate-900">
            {report.attendance.avgFocus !== null ? `${report.attendance.avgFocus}/5` : '—'}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 text-center">
          <div className="text-xs text-slate-500">Homework Done</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{report.attendance.homeworkDoneCount}</div>
        </div>
      </div>

      {report.learningTargets.length > 0 && (
        <section>
          <h2 className="text-base font-bold text-slate-900">Learning Targets &amp; Syllabus</h2>
          <div className="mt-2 space-y-2">
            {report.learningTargets.map((tg, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm">
                <div>
                  <div className="font-medium text-slate-900">{tg.title}</div>
                  {tg.notes && <div className="text-xs text-slate-600">{tg.notes}</div>}
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-700 border border-slate-200">
                  {tg.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {report.tests.length > 0 && (
        <section>
          <h2 className="text-base font-bold text-slate-900">Recent Test Scores</h2>
          <div className="mt-2 space-y-2">
            {report.tests.map((t, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm">
                <div>
                  <div className="font-medium text-slate-900">{t.title}</div>
                  {t.feedback && <div className="text-xs text-slate-600">{t.feedback}</div>}
                </div>
                <div className="font-bold text-slate-900">
                  {t.marks}{t.maxMarks ? `/${t.maxMarks}` : ''}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {report.recentLogs.length > 0 && (
        <section>
          <h2 className="text-base font-bold text-slate-900">Recent Class &amp; Behaviour Logs</h2>
          <div className="mt-2 space-y-2">
            {report.recentLogs.map((log, i) => (
              <div key={i} className="rounded-xl border border-slate-100 p-3 text-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{log.day}</span>
                  <span>
                    {log.studentFocus ? `Focus: ${log.studentFocus}/5` : ''}
                    {log.homeworkDone !== null ? ` · HW: ${log.homeworkDone ? 'Done' : 'Pending'}` : ''}
                  </span>
                </div>
                {log.topic && <div className="mt-1 font-medium text-slate-900">{log.topic}</div>}
                {log.behaviourNote && <div className="mt-0.5 text-xs text-slate-700">Behaviour: {log.behaviourNote}</div>}
                {log.skillsNote && <div className="mt-0.5 text-xs text-slate-700">Skills: {log.skillsNote}</div>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
