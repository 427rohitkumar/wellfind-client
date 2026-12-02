"use client";

import React from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Laptop,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTutorEnquiryModal } from "@/components/inquiry/modal/TutorEnquiryModalContext";

const pillars = [
  { title: "Academic", tag: "Concept basics", icon: BookOpen, tone: "bg-[#D7F6F1] text-[#0A4D45]" },
  { title: "Creativity", tag: "Thinking style", icon: Sparkles, tone: "bg-[#FEF3C7] text-[#92400E]" },
  { title: "IQ Level", tag: "Logic & speed", icon: Brain, tone: "bg-[#E6EEFA] text-[#101D36]" },
  { title: "Mental Level", tag: "Focus & pace", icon: Compass, tone: "bg-[#FCE7F3] text-[#831843]" },
];

export function AssessmentTestSection() {
  const { openModal } = useTutorEnquiryModal();

  return (
    <section
      id="assessment-test"
      className="py-12 md:py-16 bg-[#F7FAFC] border-b border-[#D7E2EE]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-white border border-[#D7E2EE] p-6 pt-12 sm:p-8 sm:pt-12 lg:p-10 shadow-sm">
          {/* Top-right edge label bar */}
          <div className="absolute top-0 right-0 rounded-bl-2xl bg-[#D7F6F1] border-b border-l border-[#35D0BA]/60 px-4 py-2 sm:px-6 sm:py-2.5 shadow-xs">
            <span className="text-xs sm:text-sm font-extrabold tracking-wide text-[#0A4D45]">
              Optional Growth Checkup
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Video + 4 Pillars */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full aspect-video rounded-xl bg-[#101D36] border border-[#E2EAF3] overflow-hidden shadow-sm">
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

              <div className="mt-4 grid grid-cols-2 gap-2.5 w-full">
                {pillars.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E2EAF3] bg-[#FBFDFF] px-3 py-2.5"
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.tone}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#101D36] truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#53647D] truncate">
                          {item.tag}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Big Title + Emotion Line + Key Points + 2 Modes + Clean CTAs */}
            <div className="lg:col-span-7">
              <div className="mb-2">
                <span className="text-xs sm:text-sm font-semibold text-[#00A896]">
                  Diagnose first · Teach with clarity
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101D36]">
                Wellfind <span className="text-[#00A896]">Growth Checkup</span>
              </h2>

              <p className="mt-2.5 text-sm sm:text-base font-medium text-[#344054] leading-relaxed">
                Just like a doctor checks before prescribing, we understand your child&apos;s strengths, gaps, and learning pace before matching the right home tutor.
              </p>

              <ul className="mt-3.5 space-y-1.5 text-xs sm:text-sm text-[#53647D]">
                {[
                  "Checks Academic basics, IQ, Creativity & Focus in 4 simple parts",
                  "Gives your tutor a clear roadmap so every class builds real confidence",
                  "Completely optional — book a checkup or skip it anytime",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#00A896] mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* 2 Compact Mode Cards */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-[#D7E2EE] bg-[#FBFDFF] p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D7F6F1] text-[#0A4D45]">
                      <Laptop className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#101D36]">Online Checkup</p>
                      <p className="text-xs text-[#53647D]">Digital · From home</p>
                    </div>
                  </div>
                  <span className="text-xl font-extrabold text-[#101D36]">₹49</span>
                </div>

                <div className="rounded-xl bg-[#101D36] text-white p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#35D0BA] text-[#101D36]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Offline Checkup</p>
                      <p className="text-xs text-slate-300">In-person · At home</p>
                    </div>
                  </div>
                  <span className="text-xl font-extrabold text-[#35D0BA]">₹99</span>
                </div>
              </div>

              {/* Clean CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button variant="accent" size="md" href="/assessment-test">
                  How It Works
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => openModal({ inquiryIntent: "test_and_tutor" })}
                >
                  Book Checkup / Find Tutor
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
