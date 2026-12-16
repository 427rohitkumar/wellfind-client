"use client";

import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import Image from "next/image";

interface PhysicsBodyBase {
  id: string;
  className: string;
  delayMs: number;
  startY: number;
  startRot: number;
  endRot: number;
  vx: number;
  omega: number;
  restitution: number;
}

interface ToyImageBody extends PhysicsBodyBase {
  kind: "image";
  src: string;
  alt: string;
  sizes: string;
}

interface ShapeDivBody extends PhysicsBodyBase {
  kind: "shape";
  shapeClass: string;
}

type BottomBody = ToyImageBody | ShapeDivBody;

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

const BOTTOM_BODIES: BottomBody[] = [
  {
    id: "toy-wooden-shap",
    kind: "image",
    src: "/wooden-shap.png",
    alt: "Wooden shape sorting blocks",
    className: "left-[2%] bottom-2 w-20 sm:left-[3%] sm:bottom-3 sm:w-28 lg:left-[4%] lg:w-36",
    delayMs: 0,
    startY: -260,
    startRot: -28,
    endRot: -4,
    vx: 18,
    omega: 95,
    restitution: 0.45,
    sizes: "(min-width: 1024px) 144px, (min-width: 640px) 112px, 80px",
  },
  {
    id: "toy-color-box",
    kind: "image",
    src: "/color-box.png",
    alt: "Crayon and color box",
    className: "hidden sm:block sm:left-[14%] sm:bottom-3 sm:w-24 lg:left-[14%] lg:w-28",
    delayMs: 110,
    startY: -290,
    startRot: 22,
    endRot: 0,
    vx: -14,
    omega: -80,
    restitution: 0.4,
    sizes: "(min-width: 1024px) 112px, 96px",
  },
  {
    id: "toy-wooden-matching",
    kind: "image",
    src: "/wooden-matching.png",
    alt: "Wooden shape matching board",
    className: "left-[22%] bottom-2 w-24 sm:left-[24%] sm:bottom-2.5 sm:w-32 lg:left-[23%] lg:w-40",
    delayMs: 210,
    startY: -275,
    startRot: -18,
    endRot: 3,
    vx: 12,
    omega: 70,
    restitution: 0.38,
    sizes: "(min-width: 1024px) 160px, (min-width: 640px) 128px, 96px",
  },
  {
    id: "toy-flashcard",
    kind: "image",
    src: "/flashcard.png",
    alt: "Educational flashcards",
    className: "hidden md:block md:right-[26%] md:bottom-2.5 md:w-28 lg:right-[25%] lg:w-32",
    delayMs: 300,
    startY: -250,
    startRot: 24,
    endRot: -5,
    vx: -16,
    omega: -90,
    restitution: 0.36,
    sizes: "(min-width: 1024px) 128px, 112px",
  },
  {
    id: "toy-abacus",
    kind: "image",
    src: "/abacus.png",
    alt: "Colorful counting abacus",
    className: "right-[22%] bottom-2 w-20 sm:right-[15%] sm:bottom-2.5 sm:w-28 lg:right-[15%] lg:w-36",
    delayMs: 390,
    startY: -300,
    startRot: -20,
    endRot: -2,
    vx: 10,
    omega: 75,
    restitution: 0.46,
    sizes: "(min-width: 1024px) 144px, (min-width: 640px) 112px, 80px",
  },
  {
    id: "toy-gometric-shap",
    kind: "image",
    src: "/gometric-shap.png",
    alt: "Geometric learning blocks",
    className: "hidden sm:block sm:right-[8%] sm:bottom-3 sm:w-24 lg:right-[8%] lg:w-28",
    delayMs: 480,
    startY: -270,
    startRot: 26,
    endRot: 4,
    vx: -12,
    omega: -85,
    restitution: 0.48,
    sizes: "(min-width: 1024px) 112px, 96px",
  },
  {
    id: "toy-doll",
    kind: "image",
    src: "/doll.png",
    alt: "Friendly doll toy",
    className: "right-[2%] bottom-2 w-20 sm:right-[1.5%] sm:bottom-2.5 sm:w-28 lg:right-[2%] lg:w-32",
    delayMs: 570,
    startY: -285,
    startRot: -16,
    endRot: 0,
    vx: -10,
    omega: 65,
    restitution: 0.42,
    sizes: "(min-width: 1024px) 128px, (min-width: 640px) 112px, 80px",
  },
  {
    id: "shape-circle-coral",
    kind: "shape",
    className: "left-[10%] bottom-3 sm:left-[11%] sm:bottom-4",
    shapeClass: "h-9 w-9 sm:h-12 sm:w-12 rounded-full bg-[#FF6B6B] border-2 border-white/70",
    delayMs: 160,
    startY: -250,
    startRot: 0,
    endRot: 0,
    vx: 14,
    omega: 110,
    restitution: 0.6,
  },
  {
    id: "shape-square-teal",
    kind: "shape",
    className: "hidden sm:block sm:left-[37%] sm:bottom-3",
    shapeClass: "h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-[#35D0BA] border-2 border-white/70",
    delayMs: 260,
    startY: -280,
    startRot: -35,
    endRot: 14,
    vx: -12,
    omega: 140,
    restitution: 0.5,
  },
  {
    id: "shape-rect-blue",
    kind: "shape",
    className: "left-[44%] bottom-2 sm:left-[46%] sm:bottom-3",
    shapeClass: "h-7 w-16 sm:h-9 sm:w-20 rounded-lg bg-[#4D96FF] border-2 border-white/70",
    delayMs: 340,
    startY: -265,
    startRot: 24,
    endRot: -6,
    vx: 8,
    omega: -120,
    restitution: 0.44,
  },
  {
    id: "shape-circle-purple",
    kind: "shape",
    className: "hidden md:block md:right-[42%] md:bottom-4",
    shapeClass: "h-11 w-11 rounded-full bg-[#9B5DE5] border-2 border-white/70",
    delayMs: 430,
    startY: -290,
    startRot: 0,
    endRot: 0,
    vx: -15,
    omega: 90,
    restitution: 0.62,
  },
  {
    id: "shape-square-orange",
    kind: "shape",
    className: "right-[39%] bottom-2.5 sm:right-[35%] sm:bottom-3",
    shapeClass: "h-8 w-8 sm:h-11 sm:w-11 rounded-xl bg-[#FF9F1C] border-2 border-white/70",
    delayMs: 520,
    startY: -260,
    startRot: 32,
    endRot: -12,
    vx: 11,
    omega: -135,
    restitution: 0.48,
  },
  {
    id: "shape-rect-pink",
    kind: "shape",
    className: "hidden sm:block sm:right-[23%] sm:bottom-3",
    shapeClass: "h-8 w-16 sm:h-9 sm:w-20 rounded-lg bg-[#F15BB5] border-2 border-white/70",
    delayMs: 620,
    startY: -275,
    startRot: -22,
    endRot: 8,
    vx: -10,
    omega: 115,
    restitution: 0.45,
  },
  {
    id: "shape-circle-mint",
    kind: "shape",
    className: "hidden lg:block lg:left-[20%] lg:bottom-4",
    shapeClass: "h-10 w-10 rounded-full bg-[#2EC4B6] border-2 border-white/70",
    delayMs: 690,
    startY: -255,
    startRot: 0,
    endRot: 0,
    vx: 12,
    omega: -95,
    restitution: 0.58,
  },
];

const GRAVITY = 2100; // px / s^2

export function KidsBottomToyDrop({ children }: { children: ReactNode }) {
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
      const sectionH = section?.clientHeight ?? 340;

      let anyActive = false;

      BOTTOM_BODIES.forEach((body, idx) => {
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

        // Horizontal wall bounds relative to element's CSS offsetLeft
        const baseLeft = el.offsetLeft;
        const elW = el.offsetWidth;
        const elH = el.offsetHeight;
        const minX = -baseLeft + 6;
        const maxX = Math.max(minX, sectionW - baseLeft - elW - 6);
        const minY = -(sectionH - elH - 12);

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

        // Floor collision at y = 0
        if (s.y >= 0) {
          s.y = 0;
          if (Math.abs(s.vy) < 85) {
            s.vy = 0;
            // Slide with floor friction until horizontal speed drops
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
      statesRef.current = BOTTOM_BODIES.map((body) => ({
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

      BOTTOM_BODIES.forEach((body, idx) => {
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
      { threshold: 0.4 },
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
    s.scale = 1.07;

    dragRef.current = {
      idx,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startBodyX: s.x,
      startBodyY: s.y,
      samples: [{ x: e.clientX, y: e.clientY, t: e.timeStamp }],
    };

    ensureLoopRunning();
  };

  const handlePointerMove = (idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const s = statesRef.current[idx];
    if (!drag || drag.idx !== idx || drag.pointerId !== e.pointerId || !s) return;

    s.x = drag.startBodyX + (e.clientX - drag.startClientX);
    s.y = Math.min(0, drag.startBodyY + (e.clientY - drag.startClientY));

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

    const samples = drag.samples;
    let vx = 0;
    let vy = 0;
    if (samples.length >= 2) {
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
      id="kids-cta"
      ref={sectionRef}
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-[#FFE08A] px-4 pt-14 pb-24 sm:pt-20 sm:pb-32"
    >
      <div className="pointer-events-none relative z-20 mx-auto max-w-3xl space-y-6 text-center [&_a]:pointer-events-auto">
        {children}
      </div>

      {/* Interactive draggable & throwable 2D physics toys & geometric shapes */}
      <div className="pointer-events-none absolute inset-0 z-10 select-none">
        {BOTTOM_BODIES.map((body, idx) => (
          <div
            key={body.id}
            ref={(el) => {
              bodyRefs.current[idx] = el;
            }}
            onPointerDown={(e) => handlePointerDown(idx, e)}
            onPointerMove={(e) => handlePointerMove(idx, e)}
            onPointerUp={(e) => handlePointerUp(idx, e)}
            onPointerCancel={(e) => handlePointerUp(idx, e)}
            className={`pointer-events-auto absolute cursor-grab touch-none select-none will-change-transform drop-shadow-[0_6px_6px_rgba(40,25,12,0.16)] active:cursor-grabbing ${body.className}`}
          >
            {body.kind === "image" ? (
              <Image
                src={body.src}
                alt={body.alt}
                width={256}
                height={256}
                draggable={false}
                sizes={body.sizes}
                className="pointer-events-none h-auto w-full object-contain"
              />
            ) : (
              <div aria-hidden="true" className={`pointer-events-none ${body.shapeClass}`} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
