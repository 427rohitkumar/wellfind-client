"use client";

import { useCallback, useEffect, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { getPhoneUrl, getWhatsAppUrl } from "@/config/site";
import { KIDS_WHATSAPP_MESSAGE } from "@/content/kids";
import styles from "./KidsHeroSection.module.css";

interface ToyConfig {
  src: string;
  alt: string;
  className: string;
  delay: string;
  duration: string;
  dropY: string;
  startRot: string;
  midRot: string;
  bounce1: string;
  endRot: string;
  sizes: string;
}

const TOYS: ToyConfig[] = [
  {
    src: "/wooden-shap.png",
    alt: "Wooden shape sorting blocks",
    className: "left-[4%] bottom-[8%] w-16 sm:left-auto sm:right-[44%] sm:bottom-[4%] sm:w-24 lg:right-[43%] lg:w-28 z-30",
    delay: "0.55s",
    duration: "0.85s",
    dropY: "-85px",
    startRot: "-4deg",
    midRot: "1deg",
    bounce1: "-13px",
    endRot: "0deg",
    sizes: "(min-width: 1024px) 112px, (min-width: 640px) 96px, 64px",
  },
  {
    src: "/wooden-matching.png",
    alt: "Wooden shape matching board",
    className: "left-[29%] bottom-[6%] w-20 sm:left-auto sm:right-[23%] sm:bottom-[0.5%] sm:w-28 lg:right-[22%] lg:bottom-[0.5%] lg:w-32 z-30",
    delay: "0.70s",
    duration: "0.85s",
    dropY: "-90px",
    startRot: "3deg",
    midRot: "-1deg",
    bounce1: "-12px",
    endRot: "0deg",
    sizes: "(min-width: 1024px) 128px, (min-width: 640px) 112px, 80px",
  },
  {
    src: "/abacus.png",
    alt: "Colorful counting abacus",
    className: "right-[28%] bottom-[6%] w-16 sm:right-[13%] sm:bottom-[0.5%] sm:w-24 lg:right-[13%] lg:bottom-[0.5%] lg:w-28 z-30",
    delay: "0.85s",
    duration: "0.85s",
    dropY: "-95px",
    startRot: "-3deg",
    midRot: "1deg",
    bounce1: "-14px",
    endRot: "0deg",
    sizes: "(min-width: 1024px) 112px, (min-width: 640px) 96px, 64px",
  },
  {
    src: "/gometric-shap.png",
    alt: "Geometric learning blocks",
    className: "right-[4%] bottom-[7%] w-16 sm:right-[7.5%] sm:bottom-[1.5%] sm:w-24 lg:right-[7.5%] lg:bottom-[1.5%] lg:w-28 z-30",
    delay: "1.00s",
    duration: "0.85s",
    dropY: "-85px",
    startRot: "4deg",
    midRot: "-1deg",
    bounce1: "-12px",
    endRot: "0deg",
    sizes: "(min-width: 1024px) 112px, (min-width: 640px) 96px, 64px",
  },
  {
    src: "/flashcard.png",
    alt: "Educational flashcards",
    className: "hidden sm:block sm:right-[33%] sm:bottom-[1%] sm:w-24 lg:right-[33%] lg:w-28 z-30",
    delay: "1.15s",
    duration: "0.80s",
    dropY: "-80px",
    startRot: "-3deg",
    midRot: "1deg",
    bounce1: "-11px",
    endRot: "0deg",
    sizes: "(min-width: 1024px) 112px, 96px",
  },
  {
    src: "/color-box.png",
    alt: "Crayon and color box",
    className: "hidden md:block md:right-[58%] md:bottom-[1.5%] md:w-20 lg:right-[57%] lg:bottom-[1.5%] lg:w-24 z-30 drop-shadow-[0_6px_6px_rgba(40,25,12,0.18)]",
    delay: "1.30s",
    duration: "0.80s",
    dropY: "-85px",
    startRot: "3deg",
    midRot: "-1deg",
    bounce1: "-11px",
    endRot: "0deg",
    sizes: "(min-width: 1024px) 96px, 80px",
  },
  {
    src: "/doll.png",
    alt: "Friendly doll toy",
    className: "hidden sm:block sm:right-[0.5%] sm:bottom-[1.5%] sm:w-20 lg:right-[0.5%] lg:bottom-[1.5%] lg:w-24 z-30 drop-shadow-[0_6px_6px_rgba(40,25,12,0.18)]",
    delay: "1.45s",
    duration: "0.85s",
    dropY: "-90px",
    startRot: "-3deg",
    midRot: "1deg",
    bounce1: "-13px",
    endRot: "0deg",
    sizes: "(min-width: 1024px) 96px, 80px",
  },
];

interface ToyPhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  omega: number;
  active: boolean;
  dragging: boolean;
  scale: number;
  endRotNum: number;
  restitution: number;
}

const HERO_GRAVITY = 2100;

export function KidsHeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const toyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const statesRef = useRef<ToyPhysicsState[]>(
    TOYS.map((t) => {
      const endRotNum = Number.parseFloat(t.endRot) || 0;
      return {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        rot: endRotNum,
        omega: 0,
        active: false,
        dragging: false,
        scale: 1,
        endRotNum,
        restitution: 0.48,
      };
    }),
  );
  const rafRef = useRef<number | null>(null);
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

  const whatsapp = getWhatsAppUrl(KIDS_WHATSAPP_MESSAGE);
  const phone = getPhoneUrl();

  const applyToyTransform = useCallback((idx: number, s: ToyPhysicsState) => {
    const el = toyRefs.current[idx];
    if (!el) return;
    el.style.animation = "none";
    el.style.opacity = "1";
    el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0px) rotate(${s.rot.toFixed(1)}deg) scale(${s.scale})`;
  }, []);

  const ensureLoopRunning = useCallback(() => {
    if (rafRef.current !== null) return;
    let lastTime: number | null = null;

    const step = (now: number) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const stage = stageRef.current;
      const stageW = stage?.clientWidth ?? 1200;
      const stageH = stage?.clientHeight ?? 420;
      let anyActive = false;

      statesRef.current.forEach((s, idx) => {
        const el = toyRefs.current[idx];
        if (!el || !s.active) return;

        if (s.dragging) {
          anyActive = true;
          applyToyTransform(idx, s);
          return;
        }

        anyActive = true;
        s.vy += HERO_GRAVITY * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.omega * dt;

        const baseLeft = el.offsetLeft;
        const elW = el.offsetWidth;
        const elH = el.offsetHeight;
        const minX = -baseLeft + 6;
        const maxX = Math.max(minX, stageW - baseLeft - elW - 6);
        const minY = -(stageH - elH - 8);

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
              s.rot = 0;
              s.active = false;
            }
          } else {
            s.vy = -s.vy * s.restitution;
            s.vx *= 0.78;
            s.omega = s.vx * 0.35;
          }
        }

        applyToyTransform(idx, s);
      });

      if (anyActive) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [applyToyTransform]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleToyPointerDown = (idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
    const s = statesRef.current[idx];
    if (!s) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.zIndex = "45";

    s.active = true;
    s.dragging = true;
    s.vx = 0;
    s.vy = 0;
    s.omega = 0;
    s.scale = 1.08;
    applyToyTransform(idx, s);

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

  const handleToyPointerMove = (idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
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

  const handleToyPointerUp = (idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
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
      // Quick touch/tap gives a playful bounce in place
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
    s.active = true;
    s.scale = 1;
    s.vx = vx;
    s.vy = vy;
    s.omega = vx * 0.12;

    dragRef.current = null;
    ensureLoopRunning();
  };

  return (
    <section
      id="kids-hero"
      className={`${styles.heroScene} relative w-full overflow-hidden bg-[#F7EFE4] min-h-[calc(100svh-112px)] sm:min-h-[calc(100svh-120px)] flex flex-col justify-between`}
    >
      {/* Base Layer: Indian Apartment Living Room Background */}
      <Image
        src="/hall-flate-image.png"
        alt="Indian apartment living room for Wellfind Kids home learning"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center pointer-events-none select-none z-0"
      />

      {/* Left-Side Hero Content Card (top on mobile, vertically centered on sm+) */}
      <div className="relative z-40 mx-auto w-full max-w-7xl px-4 pt-6 sm:pointer-events-none sm:absolute sm:inset-0 sm:flex sm:items-center sm:px-8 sm:pt-0 lg:px-12">
        <div className="mx-auto max-w-md rounded-3xl bg-white/88 px-5 py-5 text-center shadow-sm backdrop-blur-sm sm:pointer-events-auto sm:mx-0 sm:px-7 sm:py-6 sm:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#FFE08A] px-3.5 py-1 text-xs font-bold text-[#101D36] sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            Nursery · LKG · UKG
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold leading-tight text-[#101D36] sm:text-5xl">
            Wellfind Kids
            <span className="mt-1.5 block text-lg font-bold text-[#0F6F63] sm:text-2xl">
              Ghar par play-based learning, Patna
            </span>
          </h1>

          <div
            className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start sm:gap-3"
            data-track-location="kids_hero"
          >
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full whitespace-nowrap bg-[#25D366] px-4 py-2 text-sm font-bold text-white shadow-md transition-transform hover:scale-105 hover:bg-[#20BA59] sm:min-h-11 sm:gap-2 sm:px-6 sm:py-2.5 sm:text-base"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                WhatsApp karein
              </a>
            )}
            {phone && (
              <a
                href={phone}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-[#101D36] bg-white whitespace-nowrap px-4 py-2 text-sm font-bold text-[#101D36] transition-transform hover:scale-105 sm:min-h-11 sm:gap-2 sm:px-6 sm:py-2.5 sm:text-base"
              >
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                Call karein
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Right-Side Character Group & Carpet Toys Stage */}
      <div ref={stageRef} className="relative mx-auto w-full max-w-7xl flex-1 min-h-[340px] sm:min-h-[430px] lg:min-h-[500px] pointer-events-none select-none">
        {/* Background Character Layer: Mobile large/carpet-aligned, Desktop balanced */}
        <div
          style={{ animationDelay: "0.65s" }}
          className={`${styles.motherLayer} ${styles.characterEnter} absolute right-[-5%] bottom-[26%] sm:right-[-10%] sm:bottom-[11%] md:right-[-9.5%] md:bottom-[12%] lg:right-[-9%] lg:bottom-[12%] z-10`}
        >
          <Image
            src="/mom.png"
            alt="Mother sitting near the sofa watching her child learn"
            width={700}
            height={700}
            priority
            sizes="(min-width: 1024px) 390px, (min-width: 640px) 275px, 265px"
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Foreground Learning Group: Teacher Didi */}
        <div
          style={{ animationDelay: "0.25s" }}
          className={`${styles.teacherLayer} ${styles.characterEnter} absolute left-[-3%] bottom-[11%] sm:left-auto sm:right-[24%] sm:bottom-[4%] md:right-[25%] lg:right-[25%] z-20`}
        >
          <Image
            src="/teacher-didi.png"
            alt="Wellfind Kids Teacher Didi sitting and teaching the child"
            width={700}
            height={700}
            priority
            sizes="(min-width: 1024px) 560px, (min-width: 640px) 380px, 360px"
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Foreground Learning Group: Student */}
        <div
          style={{ animationDelay: "0.45s" }}
          className={`${styles.studentLayer} ${styles.characterEnter} absolute right-[1%] bottom-[8%] sm:right-[5%] sm:bottom-[1%] md:right-[6%] md:bottom-[1%] lg:right-[6%] lg:bottom-[1%] z-20`}
        >
          <Image
            src="/student.png"
            alt="Little child sitting happily learning with Teacher Didi"
            width={650}
            height={650}
            priority
            sizes="(min-width: 1024px) 405px, (min-width: 640px) 280px, 270px"
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Foreground Carpet Layer: Interactive Draggable & Throwable Educational Toys */}
        {TOYS.map((toy, idx) => {
          const toyStyle = {
            animationDelay: toy.delay,
            "--drop-duration": toy.duration,
            "--drop-y": toy.dropY,
            "--start-rot": toy.startRot,
            "--mid-rot": toy.midRot,
            "--bounce-1": toy.bounce1,
            "--end-rot": toy.endRot,
          } as CSSProperties;

          return (
            <div
              key={toy.src}
              ref={(el) => {
                toyRefs.current[idx] = el;
              }}
              style={toyStyle}
              onPointerDown={(e) => handleToyPointerDown(idx, e)}
              onPointerMove={(e) => handleToyPointerMove(idx, e)}
              onPointerUp={(e) => handleToyPointerUp(idx, e)}
              onPointerCancel={(e) => handleToyPointerUp(idx, e)}
              className={`pointer-events-auto absolute cursor-grab touch-none select-none active:cursor-grabbing ${toy.className} ${styles.toyDrop}`}
            >
              <Image
                src={toy.src}
                alt={toy.alt}
                width={320}
                height={320}
                draggable={false}
                sizes={toy.sizes}
                className="pointer-events-none h-auto w-full object-contain"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
