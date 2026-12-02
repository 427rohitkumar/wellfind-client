"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Laptop,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { WhatsAppCTA } from "@/components/inquiry/WhatsAppCTA";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { useTutorEnquiryModal } from "@/components/inquiry/modal/TutorEnquiryModalContext";
import { AssessmentFeedbackSection } from "@/components/assessment/AssessmentFeedbackSection";
import { assessmentFaqs } from "@/content/faqs";

const fourPillars = [
  {
    title: "Academic",
    tag: "Subject concepts & basics",
    questionStyle: "“Why does this happen?”",
    howItFinds: "Checks real understanding instead of memorized definitions.",
    icon: BookOpen,
    tone: "bg-[#D7F6F1] text-[#0A4D45]",
    bar: "w-[82%] bg-[#00A896]",
  },
  {
    title: "Creativity",
    tag: "Ideas & thinking style",
    questionStyle: "“How else can you solve this?”",
    howItFinds: "Shows how the student connects ideas & visualizes answers.",
    icon: Sparkles,
    tone: "bg-[#FEF3C7] text-[#92400E]",
    bar: "w-[68%] bg-[#F59E0B]",
  },
  {
    title: "IQ Level",
    tag: "Logic & pattern speed",
    questionStyle: "“What comes next & why?”",
    howItFinds: "Measures logical reasoning, sequences & problem speed.",
    icon: Brain,
    tone: "bg-[#E6EEFA] text-[#101D36]",
    bar: "w-[74%] bg-[#101D36]",
  },
  {
    title: "Mental Level",
    tag: "Confidence & learning pace",
    questionStyle: "“How do you handle a new problem?”",
    howItFinds: "Observes focus, patience & comfort when challenged.",
    icon: Compass,
    tone: "bg-[#FCE7F3] text-[#831843]",
    bar: "w-[64%] bg-[#EC4899]",
  },
];

const approvalSteps = [
  {
    step: "01",
    title: "Grade-Calibrated Design",
    tag: "Tailored for UKG to Class 10 (CBSE, ICSE & State Board) — never one-size-fits-all.",
    icon: SlidersHorizontal,
  },
  {
    step: "02",
    title: "Mentor-Reviewed Questions",
    tag: "Every question is vetted by senior educators to test thinking, not exam mugging.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Proven by Teacher Fit",
    tag: "Validated by real 2-day demo success & parent-teacher feedback after matching.",
    icon: Award,
  },
];

const valueCards = [
  {
    step: "01",
    title: "Know Where You Stand",
    tag: "Clear strengths & weak areas before tuition starts.",
  },
  {
    step: "02",
    title: "Best-Fit Teacher Match",
    tag: "Teacher matched to your child's pace & style.",
  },
  {
    step: "03",
    title: "Optional, Never Forced",
    tag: "Take it for growth or skip anytime before demo.",
  },
];

const simpleFlow = [
  "Share Class & Need",
  "Take Test (or Skip)",
  "Level Snapshot",
  "Matched Teacher + Demo",
];

export function AssessmentTestDetailView() {
  const { openModal } = useTutorEnquiryModal();

  return (
    <div className="flex flex-col bg-white">
      {/* HERO */}
      <section className="bg-gradient-to-b from-[#EAF0F8] to-white border-b border-[#D7E2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16 md:pb-24">
          <Breadcrumbs items={[{ label: "Assessment Test" }]} />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <Badge variant="subtle" size="md" className="mb-3">
                Wellfind Growth Checkup
              </Badge>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#101D36] leading-tight">
                Wellfind{" "}
                <span className="text-[#00A896]">Growth Checkup.</span>
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#53647D]">
                Just like a doctor checks before prescribing, we understand your child&apos;s strengths and gaps before matching the right tutor — or skip it anytime.
              </p>

              {/* Mode Pills */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#D7E2EE] px-4 py-2 text-sm font-bold text-[#101D36] shadow-sm">
                  <Laptop className="w-4 h-4 text-[#00A896]" />
                  Online · ₹49
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl bg-[#101D36] px-4 py-2 text-sm font-bold text-white shadow-sm">
                  <MapPin className="w-4 h-4 text-[#35D0BA]" />
                  Offline at Home · ₹99
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => openModal({ inquiryIntent: "test_and_tutor" })}
                >
                  Book Test / Find Tutor
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <WhatsAppCTA
                  size="lg"
                  variant="secondary"
                  label="Ask on WhatsApp"
                  customMessage="Hi Wellfind Academic, I want to book the student assessment test (Online ₹49 / Offline ₹99)."
                />
              </div>
            </div>

            {/* Hero Video Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#D7E2EE] p-2 sm:p-2.5 shadow-lg">
                <div className="relative w-full aspect-video rounded-xl bg-[#101D36] overflow-hidden">
                  <video
                    src="/assessment-test-explainer.mp4"
                    poster="/step-2-test.png"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                    className="w-full h-full object-cover"
                    aria-label="Wellfind Academic Assessment Test explainer video"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW QUESTIONS WORK FOR ANY STUDENT — 4 PILLARS + ASKING STYLE */}
      <section className="py-12 md:py-16 bg-white border-b border-[#D7E2EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="subtle" size="sm" className="mb-2.5">
              Question Pattern &amp; Asking Style
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101D36]">
              How One Test Measures All 4 Levels
            </h2>
            <p className="mt-2 text-sm text-[#53647D]">
              Questions adapt to your child&apos;s class — designed to reveal how they think, not scare them.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {fourPillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-[#D7E2EE] bg-[#FBFDFF] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${p.tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#101D36]">
                      {p.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#53647D]">
                      {p.tag}
                    </p>
                    <div className="mt-3 rounded-lg bg-[#EAF0F8]/70 px-3 py-2 text-xs font-semibold text-[#101D36]">
                      {p.questionStyle}
                    </div>
                    <p className="mt-2.5 text-xs text-[#53647D] leading-relaxed">
                      {p.howItFinds}
                    </p>
                  </div>
                  <div className="mt-4 h-1.5 w-full rounded-full bg-[#EAF0F8] overflow-hidden">
                    <div className={`h-full rounded-full ${p.bar}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW QUESTIONS ARE APPROVED & WORTH IT */}
      <section className="py-12 md:py-16 bg-[#F7FAFC] border-b border-[#D7E2EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="subtle" size="sm" className="mb-2.5">
              Quality &amp; Approval
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101D36]">
              How Questions Are Approved &amp; Proven Worth It
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {approvalSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-[#D7E2EE] p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold text-[#00A896]">
                      STEP {item.step}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D7F6F1] text-[#0A4D45]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-[#101D36]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#53647D] leading-relaxed">
                    {item.tag}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY IT HELPS + TEACHER MATCH VISUAL */}
      <section className="py-12 md:py-16 bg-[#101D36] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <Badge variant="accent" size="sm" className="mb-3">
                Why Take This Test
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Better Clarity. Better Teacher Match.
              </h2>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {valueCards.map((v) => (
                  <div
                    key={v.step}
                    className="rounded-xl bg-white/5 border border-white/10 p-4"
                  >
                    <span className="text-xs font-bold text-[#35D0BA]">
                      {v.step}
                    </span>
                    <h3 className="mt-1.5 text-sm font-bold text-white">
                      {v.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                      {v.tag}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white p-4 shadow-md">
                <div className="relative w-full h-48 rounded-xl bg-[#F4F9FC] overflow-hidden">
                  <Image
                    src="/step-3-teacher-maping.png"
                    alt="Teacher matching based on student assessment"
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 1024px) 100vw, 400px"
                  />
                </div>
                <div className="mt-3 flex items-center justify-center gap-2 text-xs font-bold text-[#101D36]">
                  <UserCheck className="w-4 h-4 text-[#00A896]" />
                  Matched to your child&apos;s pace from Day 1
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONLINE ₹49 VS OFFLINE ₹99 + SIMPLE 4-STEP STRIP */}
      <section className="py-12 md:py-16 bg-white border-b border-[#D7E2EE]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101D36]">
              Choose Your Mode
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#FBFDFF] border border-[#D7E2EE] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A4D45] bg-[#D7F6F1] px-2.5 py-1 rounded-full">
                    <Laptop className="w-3.5 h-3.5" />
                    Online
                  </span>
                  <span className="text-2xl font-extrabold text-[#101D36]">
                    ₹49
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[#344054]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00A896] shrink-0" />
                    Digital test from home
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00A896] shrink-0" />
                    4-part level snapshot
                  </li>
                </ul>
              </div>
              <Button
                variant="outline"
                size="md"
                className="mt-5 w-full"
                onClick={() =>
                  openModal({
                    inquiryIntent: "test_and_tutor",
                    preferredTestMode: "digital",
                  })
                }
              >
                Choose Online (₹49)
              </Button>
            </div>

            <div className="rounded-2xl bg-[#101D36] text-white border border-[#1E3154] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101D36] bg-[#35D0BA] px-2.5 py-1 rounded-full">
                    <MapPin className="w-3.5 h-3.5" />
                    Offline at Home
                  </span>
                  <span className="text-2xl font-extrabold text-[#35D0BA]">
                    ₹99
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#35D0BA] shrink-0" />
                    Home visit by evaluator
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#35D0BA] shrink-0" />
                    1-on-1 observation + report
                  </li>
                </ul>
              </div>
              <Button
                variant="accent"
                size="md"
                className="mt-5 w-full"
                onClick={() =>
                  openModal({
                    inquiryIntent: "test_and_tutor",
                    preferredTestMode: "physical",
                  })
                }
              >
                Choose Offline (₹99)
              </Button>
            </div>
          </div>

          {/* 4-Step Visual Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {simpleFlow.map((label, idx) => (
              <div
                key={label}
                className="rounded-xl bg-[#F7FAFC] border border-[#D7E2EE] px-4 py-3 text-center"
              >
                <span className="text-[11px] font-bold text-[#00A896]">
                  STEP 0{idx + 1}
                </span>
                <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#101D36]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED FEEDBACK & REVIEWS SECTION (CLIENT-SIDE READY) */}
      <AssessmentFeedbackSection />

      {/* SHORT FAQS */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#101D36] text-center mb-8">
            Quick Questions
          </h2>
          <Accordion items={assessmentFaqs} />
        </div>
      </section>
    </div>
  );
}
