"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";

interface AutoPlayYouTube3DPlayerProps {
  videoId: string;
  title: string;
  theme?: "light" | "dark";
}

export function AutoPlayYouTube3DPlayer({
  videoId,
  title,
  theme = "light",
}: AutoPlayYouTube3DPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [inView, setInView] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const embedSrc = `https://www.youtube.com/embed/${videoId}?enablejsapi=1&rel=0&modestbranding=1&playsinline=1&mute=1&controls=1&cc_load_policy=0`;

  const postPlayerCommand = useCallback((func: string) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "https://www.youtube.com",
    );
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.45 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!iframeLoaded) return;
    if (inView) {
      postPlayerCommand("playVideo");
    } else {
      postPlayerCommand("pauseVideo");
    }
  }, [inView, iframeLoaded, postPlayerCommand]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    postPlayerCommand(nextMuted ? "mute" : "unMute");
    if (!nextMuted && inView) {
      postPlayerCommand("playVideo");
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 6).toFixed(2)),
      rotateY: Number((x * 7).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isDark = theme === "dark";

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full"
      style={{ perspective: "1400px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Floating 3D backplate */}
      <div
        aria-hidden="true"
        className={`absolute -inset-3 sm:-inset-4 rounded-[34px] sm:rounded-[40px] blur-xl transition-all duration-700 ${
          isDark
            ? "bg-gradient-to-tr from-[#35D0BA]/25 via-[#5C8FE8]/15 to-[#35D0BA]/20"
            : "bg-gradient-to-tr from-[#00897B]/20 via-[#1A6FC4]/10 to-[#00897B]/20"
        } ${inView ? "opacity-90 scale-100" : "opacity-0 scale-95"}`}
      />

      <div
        className={`relative rounded-[28px] sm:rounded-[32px] p-2 sm:p-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isDark
            ? "bg-gradient-to-br from-[#1B2B47] via-[#15233C] to-[#0F1B30] border border-white/15 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.55)]"
            : "bg-gradient-to-br from-white via-[#EAF2FA] to-[#E2F3F0] border border-[#CFE0EE] shadow-[0_28px_70px_-18px_rgba(16,29,54,0.28)]"
        }`}
        style={{
          transform: inView
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(0px) scale(1)`
            : "rotateX(10deg) rotateY(0deg) translateY(28px) scale(0.95)",
          opacity: inView ? 1 : 0.25,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Top control bar above the video so YouTube's native UI never overlaps */}
        <div className="flex items-center justify-between gap-3 px-2 sm:px-3 pb-2 sm:pb-2.5 pt-0.5">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border shadow-xs ${
              isDark
                ? "bg-white/10 text-white border-white/15"
                : "bg-white/90 text-[#101D36] border-[#D7E2EE]"
            }`}
          >
            <Play
              className={`w-3 h-3 ${
                inView
                  ? isDark
                    ? "text-[#35D0BA] fill-[#35D0BA]"
                    : "text-[#00897B] fill-[#00897B]"
                  : isDark
                    ? "text-slate-400"
                    : "text-[#53647D]"
              }`}
            />
            <span>{inView ? "Auto-playing" : "Paused"}</span>
          </div>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-xs transition-colors cursor-pointer ${
              isDark
                ? "bg-[#35D0BA] hover:bg-[#2BBFA9] text-[#101D36]"
                : "bg-[#101D36] hover:bg-[#1A2D4D] text-white"
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX
                  className={`w-3.5 h-3.5 ${isDark ? "text-[#101D36]" : "text-[#2DD4BF]"}`}
                />
                <span>Tap for sound</span>
              </>
            ) : (
              <>
                <Volume2
                  className={`w-3.5 h-3.5 ${isDark ? "text-[#101D36]" : "text-[#2DD4BF]"}`}
                />
                <span>Sound on</span>
              </>
            )}
          </button>
        </div>

        {/* Inner rounded video frame */}
        <div
          className={`relative aspect-video w-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#0B1528] ${
            isDark ? "ring-1 ring-white/10" : "ring-1 ring-[#101D36]/10"
          }`}
        >
          <iframe
            ref={iframeRef}
            src={embedSrc}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onLoad={() => setIframeLoaded(true)}
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
