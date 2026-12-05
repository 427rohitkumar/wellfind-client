import React from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The Wellfind Academic process (Class 1 to 10). Same steps as the home page journey. */
const STEPS: Array<[string, string]> = [
  ["Requirement understood", "Class, school board, subjects, area in Patna, timing and budget."],
  ["Assessment before we begin", "A short test to understand the current level and learning gaps."],
  ["Right teacher, 2-day demo", "A suitable teacher is shortlisted. Regular classes start only if the demo fits."],
  ["Structured classes", "One-to-one classes at home on a schedule agreed with you."],
  ["Weekly tests and practice", "Regular practice and tests show what needs revision."],
  ["Progress review and support", "Progress is reviewed, and a replacement teacher is arranged if the fit is not right."],
];

const STAGES = [
  {
    range: "Class 1 to 5",
    focus: "Reading, writing, basic Maths and a daily study routine.",
    links: [1, 2, 3, 4, 5],
  },
  {
    range: "Class 6 to 8",
    focus: "Concept clarity as Algebra and separate Science subjects begin.",
    links: [6, 7, 8],
  },
  {
    range: "Class 9 to 10",
    focus: "Subject depth, regular revision and board exam preparation.",
    links: [9, 10],
  },
];

export function AcademicManagementSection({
  subject,
  showStages = false,
}: {
  /** Class or range named in the heading, e.g. "Class 4". */
  subject: string;
  showStages?: boolean;
}) {
  return (
    <section id="how-we-manage" className="scroll-mt-20 border-b border-[#D7E2EE] bg-[#F4F8FC] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Wellfind Academic"
          title={`How we manage ${subject}`}
          description="The teacher teaches. Wellfind manages the steps around the teaching."
          className="!mb-8"
        />
        <ol className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map(([title, text], index) => (
            <li key={title} className="rounded-2xl border border-[#D7E2EE] bg-white p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D7F6F1] text-sm font-black text-[#0F6F63]">
                {index + 1}
              </span>
              <h3 className="mt-3 text-base font-bold text-[#101D36]">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#53647D]">{text}</p>
            </li>
          ))}
        </ol>

        {showStages && (
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {STAGES.map((stage) => (
              <div key={stage.range} className="rounded-2xl border border-[#9FE3D8] bg-white p-5">
                <h3 className="text-lg font-extrabold text-[#101D36]">{stage.range}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#53647D]">{stage.focus}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {stage.links.map((n) => (
                    <li key={n}>
                      <Link
                        href={`/classes/class-${n}`}
                        className="inline-flex rounded-full border border-[#D7E2EE] px-3 py-1.5 text-xs font-bold text-[#101D36] hover:border-[#00897B] hover:text-[#0F6F63]"
                      >
                        Class {n}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
