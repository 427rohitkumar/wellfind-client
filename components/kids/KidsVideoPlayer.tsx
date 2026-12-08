"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, Volume2, VolumeX } from "lucide-react";

interface KidsVideoPlayerProps {
  youtubeId?: string;
  src?: string;
  poster?: string;
}

export function KidsVideoPlayer({
  youtubeId,
  src,
  poster,
}: KidsVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);
  const [muted, setMuted] = useState(true);

  const sendYoutubeCommand = useCallback((func: string) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "*"
    );
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          setInView(true);
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.15) {
          setInView(false);
        }
      },
      { threshold: [0, 0.15, 0.35, 0.6] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (youtubeId && iframeReady) {
      sendYoutubeCommand(inView ? "playVideo" : "pauseVideo");
    } else if (src && videoRef.current) {
      if (inView) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [inView, iframeReady, youtubeId, src, sendYoutubeCommand]);

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (youtubeId && iframeReady) {
      sendYoutubeCommand(nextMuted ? "mute" : "unMute");
    } else if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const embedUrl = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&rel=0&modestbranding=1&playsinline=1&mute=1`
    : "";

  return (
    <div
      ref={containerRef}
      className="mx-auto mt-10 w-full max-w-6xl"
      style={{ perspective: "1400px" }}
    >
      <div
        className="relative aspect-video w-full overflow-hidden rounded-3xl bg-[#1E3154]"
        style={{
          transform: inView
            ? "rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)"
            : "rotateX(14deg) rotateY(-3deg) scale(0.9) translateY(44px)",
          opacity: inView ? 1 : 0.25,
          boxShadow: inView
            ? "0 32px 72px -16px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(53, 208, 186, 0.28)"
            : "0 12px 30px -10px rgba(0, 0, 0, 0.4)",
          transition:
            "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease, box-shadow 0.85s ease",
          transformStyle: "preserve-3d",
          willChange: "transform, opacity",
        }}
      >
        {youtubeId ? (
          <>
            <iframe
              ref={iframeRef}
              src={embedUrl}
              title="Wellfind Kids — Ek jhalak"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              onLoad={() => setIframeReady(true)}
              className="h-full w-full border-0"
            />
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#101D36]/85 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm transition hover:bg-[#101D36]"
            >
              {muted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#35D0BA]" />
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#35D0BA]" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </>
        ) : src ? (
          <video
            ref={videoRef}
            controls
            playsInline
            muted={muted}
            preload="metadata"
            poster={poster || undefined}
            aria-label="Wellfind Kids video"
            className="h-full w-full object-cover"
          >
            <source src={src} />
          </video>
        ) : (
          <div className="relative flex h-full flex-col items-center justify-center gap-4 text-white">
            {poster && (
              <Image
                src={poster}
                alt=""
                fill
                sizes="(min-width: 1024px) 72rem, 100vw"
                className="object-cover brightness-50"
              />
            )}
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#FF6B6B]">
              <Play className="h-9 w-9 fill-white" aria-hidden="true" />
            </span>
            <p className="relative font-bold">Video jald aa raha hai</p>
          </div>
        )}
      </div>
    </div>
  );
}
