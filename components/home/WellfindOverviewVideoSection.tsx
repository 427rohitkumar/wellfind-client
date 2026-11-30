"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { AutoPlayYouTube3DPlayer } from "@/components/ui/AutoPlayYouTube3DPlayer";

export function WellfindOverviewVideoSection() {
  return (
    <section
      id="about-wellfind-video"
      className="relative py-16 md:py-24 bg-gradient-to-b from-white via-[#F4F8FC] to-white border-b border-[#D7E2EE] overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <div className="absolute top-12 left-1/4 h-72 w-72 rounded-full bg-[#00897B]/10 blur-3xl" />
        <div className="absolute bottom-8 right-1/4 h-80 w-80 rounded-full bg-[#1A6FC4]/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F7F4] border border-[#B8ECE3] text-[#007364] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            All About Wellfind Academic
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101D36] tracking-tight leading-tight">
            See How Wellfind{" "}
            <span className="text-[#00897B]">Transforms Home Tuition</span>
          </h2>
          <p className="text-sm sm:text-base text-[#53647D] leading-relaxed">
            Watch a quick walkthrough of how we evaluate teachers, match the
            right mentor for your child, and track academic progress every step
            of the way.
          </p>
        </div>

        <AutoPlayYouTube3DPlayer
          videoId="qfipP3Yv75Y"
          title="All About Wellfind Academic"
          theme="light"
        />
      </div>
    </section>
  );
}
