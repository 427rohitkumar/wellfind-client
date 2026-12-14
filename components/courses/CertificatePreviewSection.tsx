import { Award, ShieldCheck } from "lucide-react";

export function CertificatePreviewSection({
  courseTitle,
  instructorName,
  durationLabel,
}: {
  courseTitle: string;
  instructorName?: string;
  durationLabel?: string;
}) {
  const faculty = instructorName?.trim() || "Wellfind Academic Faculty";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-[#101D36]">
            Official Certificate of Completion
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Preview of the verified certificate awarded after completing the course, quizzes &amp; Admin evaluation.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0F6F63]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Admin-Verified Credential
        </span>
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/70 p-4 sm:p-6">
        <div className="rounded-xl border-2 border-[#101D36] bg-white p-4 shadow-md sm:p-6">
          <div className="rounded-lg border border-[#35D0BA]/60 p-5 text-center sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-extrabold tracking-[0.16em] text-[#101D36]">
                WELLFIND ACADEMIC
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#CCFBF1] px-2.5 py-0.5 font-bold text-[#0F766E]">
                <ShieldCheck className="h-3 w-3" />
                Verified Sample
              </span>
            </div>

            <div className="mt-4 text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">
              Certificate of Completion
            </div>
            <p className="mt-2 text-xs text-slate-500">
              This is proudly presented to
            </p>
            <div className="mt-1 font-serif text-2xl font-extrabold text-[#101D36] sm:text-3xl">
              Student Name
            </div>
            <div className="mx-auto my-2.5 h-px w-40 bg-slate-200" />

            <p className="text-xs text-slate-600">
              for successfully completing the skill program
            </p>
            <div className="mt-1 text-base font-extrabold text-[#0F766E] sm:text-lg">
              {courseTitle}
            </div>
            {durationLabel && (
              <div className="mt-1 text-[11px] text-slate-500">
                Program Track: {durationLabel} · Performance &amp; Quiz Evaluated
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-slate-200 pt-4 text-xs">
              <div className="text-left">
                <div className="font-bold text-[#101D36]">{faculty}</div>
                <div className="text-[11px] text-slate-500">
                  Mentor / Academic Lead
                </div>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-sm">
                <Award className="h-5 w-5" />
              </div>

              <div className="text-right">
                <div className="font-mono font-bold text-[#101D36]">
                  WF-CERT-XXXXXX
                </div>
                <div className="text-[11px] text-slate-500">
                  wellfindacademic.com/verify
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
