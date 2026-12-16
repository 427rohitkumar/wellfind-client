"use client";

import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
  Atom,
  Award,
  BookOpen,
  Brain,
  Calculator,
  Code2,
  Compass,
  Divide,
  Equal,
  FlaskConical,
  Globe,
  GraduationCap,
  Lightbulb,
  Microscope,
  Minus,
  Music,
  NotebookPen,
  Palette,
  Pencil,
  Percent,
  Pi,
  Plus,
  Puzzle,
  Rocket,
  Ruler,
  Sigma,
  Sparkles,
  Target,
  Trophy,
  X as MultiplyIcon,
  type LucideIcon,
} from "lucide-react";

interface StudyIconBody {
  id: string;
  Icon: LucideIcon;
  label: string;
  className: string;
  badgeClass: string;
  delayMs: number;
  startY: number;
  startRot: number;
  endRot: number;
  vx: number;
  omega: number;
  restitution: number;
}

interface BodyState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  omega: number;
  settled: boolean;
  dragging: boolean;
  scale: number;
}

const STUDY_BODIES: StudyIconBody[] = [
  { id: "icon-plus", Icon: Plus, label: "Plus", className: "left-[1.5%] bottom-3", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#FF6B6B] text-white", delayMs: 0, startY: -620, startRot: -25, endRot: -8, vx: 12, omega: 90, restitution: 0.48 },
  { id: "icon-minus", Icon: Minus, label: "Minus", className: "hidden sm:flex sm:left-[5%] sm:bottom-4", badgeClass: "h-11 w-11 rounded-full bg-[#4D96FF] text-white", delayMs: 50, startY: -680, startRot: 20, endRot: 6, vx: -10, omega: -85, restitution: 0.5 },
  { id: "icon-multiply", Icon: MultiplyIcon, label: "Multiply", className: "left-[11%] bottom-3 sm:left-[8.5%] sm:bottom-3", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#FF9F1C] text-white", delayMs: 100, startY: -640, startRot: -18, endRot: 10, vx: 14, omega: 80, restitution: 0.46 },
  { id: "icon-divide", Icon: Divide, label: "Divide", className: "hidden md:flex md:left-[12%] md:bottom-4", badgeClass: "h-11 w-11 rounded-full bg-[#9B5DE5] text-white", delayMs: 150, startY: -710, startRot: 16, endRot: -6, vx: -12, omega: -75, restitution: 0.52 },
  { id: "icon-calc", Icon: Calculator, label: "Calculator", className: "hidden sm:flex sm:left-[15.5%] sm:bottom-3", badgeClass: "h-12 w-12 rounded-2xl bg-[#35D0BA] text-[#101D36]", delayMs: 200, startY: -660, startRot: -22, endRot: -5, vx: 10, omega: 70, restitution: 0.44 },
  { id: "icon-equal", Icon: Equal, label: "Equals", className: "hidden lg:flex lg:left-[19%] lg:bottom-4", badgeClass: "h-11 w-11 rounded-full bg-[#F15BB5] text-white", delayMs: 250, startY: -690, startRot: 24, endRot: 8, vx: -14, omega: -85, restitution: 0.49 },
  { id: "icon-rocket", Icon: Rocket, label: "Rocket", className: "left-[21%] bottom-3 sm:left-[22.5%] sm:bottom-3", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#FF9F1C] text-white", delayMs: 300, startY: -730, startRot: 28, endRot: 12, vx: 16, omega: -95, restitution: 0.52 },
  { id: "icon-pencil", Icon: Pencil, label: "Pencil", className: "hidden md:flex md:left-[26%] md:bottom-4", badgeClass: "h-12 w-12 rounded-2xl bg-[#9B5DE5] text-white", delayMs: 350, startY: -650, startRot: -20, endRot: -10, vx: -10, omega: 80, restitution: 0.46 },
  { id: "icon-pi", Icon: Pi, label: "Pi", className: "hidden lg:flex lg:left-[29.5%] lg:bottom-3", badgeClass: "h-11 w-11 rounded-full bg-[#101D36] text-[#FFE08A]", delayMs: 400, startY: -700, startRot: 18, endRot: 5, vx: 11, omega: -70, restitution: 0.5 },
  { id: "icon-brain", Icon: Brain, label: "IQ & Brain", className: "left-[32%] bottom-3 sm:left-[33%] sm:bottom-4", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#F15BB5] text-white", delayMs: 450, startY: -670, startRot: -16, endRot: -4, vx: -12, omega: 85, restitution: 0.5 },
  { id: "icon-microscope", Icon: Microscope, label: "Biology", className: "hidden md:flex md:left-[36.5%] md:bottom-3", badgeClass: "h-12 w-12 rounded-2xl bg-[#2EC4B6] text-white", delayMs: 500, startY: -720, startRot: 22, endRot: 7, vx: 13, omega: -90, restitution: 0.47 },
  { id: "icon-idea", Icon: Lightbulb, label: "Idea", className: "hidden sm:flex sm:left-[40%] sm:bottom-4", badgeClass: "h-12 w-12 rounded-full bg-[#FFE08A] text-[#101D36]", delayMs: 550, startY: -660, startRot: -24, endRot: -6, vx: -11, omega: 75, restitution: 0.51 },
  { id: "icon-puzzle", Icon: Puzzle, label: "Logic", className: "left-[43%] bottom-3 sm:left-[43.5%] sm:bottom-3", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#4D96FF] text-white", delayMs: 600, startY: -740, startRot: 20, endRot: 9, vx: 10, omega: -80, restitution: 0.48 },
  { id: "icon-sigma", Icon: Sigma, label: "Summation", className: "hidden lg:flex lg:left-[47%] lg:bottom-4", badgeClass: "h-11 w-11 rounded-full bg-[#FF6B6B] text-white", delayMs: 650, startY: -690, startRot: -18, endRot: -5, vx: -13, omega: 85, restitution: 0.52 },
  { id: "icon-target", Icon: Target, label: "Goal", className: "hidden md:flex md:right-[47%] md:bottom-3", badgeClass: "h-11 w-11 rounded-full bg-[#0F6F63] text-white", delayMs: 700, startY: -710, startRot: 16, endRot: 4, vx: 12, omega: -75, restitution: 0.5 },
  { id: "icon-sparkles", Icon: Sparkles, label: "IQ Spark", className: "right-[43%] bottom-3 sm:right-[43.5%] sm:bottom-4", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#9B5DE5] text-white", delayMs: 750, startY: -680, startRot: -22, endRot: -7, vx: -14, omega: 90, restitution: 0.49 },
  { id: "icon-flask", Icon: FlaskConical, label: "Chemistry", className: "hidden sm:flex sm:right-[40%] sm:bottom-3", badgeClass: "h-12 w-12 rounded-2xl bg-[#35D0BA] text-[#101D36]", delayMs: 800, startY: -650, startRot: 24, endRot: 6, vx: 11, omega: -85, restitution: 0.46 },
  { id: "icon-code", Icon: Code2, label: "Coding", className: "hidden lg:flex lg:right-[36.5%] lg:bottom-4", badgeClass: "h-12 w-12 rounded-2xl bg-[#101D36] text-[#35D0BA]", delayMs: 850, startY: -730, startRot: -20, endRot: -8, vx: -10, omega: 70, restitution: 0.47 },
  { id: "icon-ruler", Icon: Ruler, label: "Measurement", className: "hidden md:flex md:right-[33%] md:bottom-3", badgeClass: "h-11 w-11 rounded-2xl bg-[#FF9F1C] text-white", delayMs: 900, startY: -670, startRot: 18, endRot: 5, vx: 14, omega: -80, restitution: 0.45 },
  { id: "icon-globe", Icon: Globe, label: "Geography", className: "right-[32%] bottom-3 sm:right-[29.5%] sm:bottom-4", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#4D96FF] text-white", delayMs: 950, startY: -700, startRot: -16, endRot: -4, vx: -12, omega: 75, restitution: 0.51 },
  { id: "icon-compass", Icon: Compass, label: "Geometry", className: "hidden sm:flex sm:right-[26%] sm:bottom-3", badgeClass: "h-12 w-12 rounded-2xl bg-[#2EC4B6] text-white", delayMs: 1000, startY: -660, startRot: 22, endRot: 7, vx: 10, omega: -90, restitution: 0.48 },
  { id: "icon-palette", Icon: Palette, label: "Creativity", className: "hidden lg:flex lg:right-[22.5%] lg:bottom-4", badgeClass: "h-11 w-11 rounded-full bg-[#F15BB5] text-white", delayMs: 1050, startY: -720, startRot: -24, endRot: -6, vx: -15, omega: 85, restitution: 0.5 },
  { id: "icon-percent", Icon: Percent, label: "Math", className: "right-[21%] bottom-3 sm:right-[19%] sm:bottom-3", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#FF6B6B] text-white", delayMs: 1100, startY: -690, startRot: 20, endRot: 8, vx: 12, omega: -70, restitution: 0.49 },
  { id: "icon-atom", Icon: Atom, label: "Science", className: "hidden md:flex md:right-[15.5%] md:bottom-4", badgeClass: "h-12 w-12 rounded-full bg-[#35D0BA] text-[#101D36]", delayMs: 1150, startY: -640, startRot: -18, endRot: -5, vx: -11, omega: 95, restitution: 0.52 },
  { id: "icon-notebook", Icon: NotebookPen, label: "Notes", className: "hidden sm:flex sm:right-[12%] sm:bottom-3", badgeClass: "h-12 w-12 rounded-2xl bg-[#FFE08A] text-[#101D36]", delayMs: 1200, startY: -710, startRot: 16, endRot: 4, vx: 13, omega: -80, restitution: 0.46 },
  { id: "icon-trophy", Icon: Trophy, label: "Excellence", className: "right-[11%] bottom-3 sm:right-[8.5%] sm:bottom-4", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#FF9F1C] text-white", delayMs: 1250, startY: -670, startRot: -22, endRot: -6, vx: -14, omega: 85, restitution: 0.48 },
  { id: "icon-grad", Icon: GraduationCap, label: "Academic", className: "hidden md:flex md:right-[5%] md:bottom-3", badgeClass: "h-12 w-12 rounded-2xl bg-[#101D36] text-[#35D0BA]", delayMs: 1300, startY: -690, startRot: 24, endRot: 6, vx: 10, omega: -75, restitution: 0.47 },
  { id: "icon-music", Icon: Music, label: "Arts", className: "hidden lg:flex lg:right-[23.5%] lg:bottom-4", badgeClass: "h-11 w-11 rounded-full bg-[#9B5DE5] text-white", delayMs: 1350, startY: -650, startRot: -18, endRot: -5, vx: -12, omega: 70, restitution: 0.5 },
  { id: "icon-award", Icon: Award, label: "Achievement", className: "hidden lg:flex lg:left-[24.5%] lg:bottom-4", badgeClass: "h-11 w-11 rounded-full bg-[#0F6F63] text-[#FFE08A]", delayMs: 1400, startY: -700, startRot: 20, endRot: 5, vx: 11, omega: -85, restitution: 0.49 },
  { id: "icon-book", Icon: BookOpen, label: "Study", className: "right-[1.5%] bottom-3", badgeClass: "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-[#0F6F63] text-white", delayMs: 1450, startY: -660, startRot: 22, endRot: 6, vx: -14, omega: -80, restitution: 0.45 },
];

const GRAVITY = 2100; // px / s^2

export function InquiryPhysicsBackdrop({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const statesRef = useRef<BodyState[]>([]);
  const rafRef = useRef<number | null>(null);
  const simStartRef = useRef<number>(0);
  const dragRef = useRef<{
    idx: number;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startBodyX: number;
    startBodyY: number;
    moved: boolean;
    samples: Array<{ x: number; y: number; t: number }>;
  } | null>(null);

  const applyTransform = useCallback((idx: number, s: BodyState) => {
    const el = bodyRefs.current[idx];
    if (!el) return;
    el.style.opacity = "1";
    el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0px) rotate(${s.rot.toFixed(1)}deg) scale(${s.scale})`;
  }, []);

  const ensureLoopRunning = useCallback(() => {
    if (rafRef.current !== null) return;
    let lastTime: number | null = null;

    const step = (now: number) => {
      if (lastTime === null) lastTime = now;
      const elapsedMs = now - simStartRef.current;
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const section = sectionRef.current;
      const sectionW = section?.clientWidth ?? 1200;
      const sectionH = section?.clientHeight ?? 760;

      let anyActive = false;

      STUDY_BODIES.forEach((body, idx) => {
        const el = bodyRefs.current[idx];
        const s = statesRef.current[idx];
        if (!el || !s) return;

        if (s.dragging) {
          anyActive = true;
          applyTransform(idx, s);
          return;
        }

        if (s.settled) return;

        if (elapsedMs < body.delayMs) {
          anyActive = true;
          return;
        }

        anyActive = true;

        s.vy += GRAVITY * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.omega * dt;

        const baseLeft = el.offsetLeft;
        const elW = el.offsetWidth;
        const elH = el.offsetHeight;
        const minX = -baseLeft + 8;
        const maxX = Math.max(minX, sectionW - baseLeft - elW - 8);
        const minY = -(sectionH - elH - 16);

        if (s.x < minX) {
          s.x = minX;
          s.vx = Math.abs(s.vx) * 0.65;
          s.omega *= -0.7;
        } else if (s.x > maxX) {
          s.x = maxX;
          s.vx = -Math.abs(s.vx) * 0.65;
          s.omega *= -0.7;
        }

        if (s.y < minY) {
          s.y = minY;
          s.vy = Math.abs(s.vy) * 0.55;
        }

        if (s.y >= 0) {
          s.y = 0;
          if (Math.abs(s.vy) < 85) {
            s.vy = 0;
            s.vx *= Math.pow(0.04, dt);
            s.omega *= Math.pow(0.05, dt);
            if (Math.abs(s.vx) < 12) {
              s.vx = 0;
              s.omega = 0;
              s.settled = true;
            }
          } else {
            s.vy = -s.vy * body.restitution;
            s.vx *= 0.78;
            s.omega = s.vx * 0.35;
          }
        }

        applyTransform(idx, s);
      });

      if (anyActive) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [applyTransform]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const resetBodies = (visible: boolean) => {
      statesRef.current = STUDY_BODIES.map((body) => ({
        x: visible ? 0 : -body.vx * 0.35,
        y: visible ? 0 : body.startY,
        vx: visible ? 0 : body.vx,
        vy: 0,
        rot: visible ? body.endRot : body.startRot,
        omega: visible ? 0 : body.omega,
        settled: visible,
        dragging: false,
        scale: 1,
      }));

      STUDY_BODIES.forEach((body, idx) => {
        const el = bodyRefs.current[idx];
        if (!el) return;
        if (visible) {
          applyTransform(idx, statesRef.current[idx]);
        } else {
          el.style.opacity = "0";
          el.style.transform = `translate3d(${(-body.vx * 0.35).toFixed(1)}px, ${body.startY}px, 0px) rotate(${body.startRot}deg)`;
        }
      });
    };

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      resetBodies(true);
      return;
    }

    resetBodies(false);

    let hasPlayed = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting && !hasPlayed) {
          hasPlayed = true;
          resetBodies(false);
          simStartRef.current = performance.now();
          ensureLoopRunning();
        } else if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) {
          hasPlayed = false;
          if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
          }
          resetBodies(false);
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [applyTransform, ensureLoopRunning]);

  const handlePointerDown = (idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
    const s = statesRef.current[idx];
    if (!s) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.zIndex = "30";

    s.dragging = true;
    s.settled = false;
    s.vx = 0;
    s.vy = 0;
    s.omega = 0;
    s.scale = 1.08;

    dragRef.current = {
      idx,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startBodyX: s.x,
      startBodyY: s.y,
      moved: false,
      samples: [{ x: e.clientX, y: e.clientY, t: e.timeStamp }],
    };

    ensureLoopRunning();
  };

  const handlePointerMove = (idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const s = statesRef.current[idx];
    if (!drag || drag.idx !== idx || drag.pointerId !== e.pointerId || !s) return;

    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) drag.moved = true;

    s.x = drag.startBodyX + dx;
    s.y = Math.min(0, drag.startBodyY + dy);

    const now = e.timeStamp;
    drag.samples.push({ x: e.clientX, y: e.clientY, t: now });
    while (drag.samples.length > 6 && now - drag.samples[0].t > 90) {
      drag.samples.shift();
    }
  };

  const handlePointerUp = (idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const s = statesRef.current[idx];
    if (!drag || drag.idx !== idx || drag.pointerId !== e.pointerId || !s) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    e.currentTarget.style.zIndex = "";

    let vx = 0;
    let vy = 0;
    const samples = drag.samples;
    if (!drag.moved) {
      vy = -340;
      vx = (idx % 2 === 0 ? 1 : -1) * 75;
    } else if (samples.length >= 2) {
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = Math.max((last.t - first.t) / 1000, 0.016);
      vx = Math.max(-1400, Math.min(1400, (last.x - first.x) / dt));
      vy = Math.max(-1400, Math.min(1400, (last.y - first.y) / dt));
    }

    s.dragging = false;
    s.settled = false;
    s.scale = 1;
    s.vx = vx;
    s.vy = vy;
    s.omega = vx * 0.25;

    dragRef.current = null;
    ensureLoopRunning();
  };

  return (
    <section
      id="inquire"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF0F8] to-white pt-16 pb-24 md:pt-24 md:pb-28"
    >
      {/* Physics-simulated study, math, IQ & rocket icons */}
      <div className="pointer-events-none absolute inset-0 z-10 select-none">
        {STUDY_BODIES.map((body, idx) => {
          const IconComponent = body.Icon;
          return (
            <div
              key={body.id}
              ref={(el) => {
                bodyRefs.current[idx] = el;
              }}
              title={body.label}
              onPointerDown={(e) => handlePointerDown(idx, e)}
              onPointerMove={(e) => handlePointerMove(idx, e)}
              onPointerUp={(e) => handlePointerUp(idx, e)}
              onPointerCancel={(e) => handlePointerUp(idx, e)}
              className={`pointer-events-auto absolute flex cursor-grab touch-none select-none items-center justify-center border-2 border-white/80 shadow-lg will-change-transform active:cursor-grabbing ${body.className} ${body.badgeClass}`}
            >
              <IconComponent className="h-6 w-6 sm:h-7 sm:w-7 pointer-events-none" strokeWidth={2.2} aria-hidden="true" />
            </div>
          );
        })}
      </div>

      <div className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
