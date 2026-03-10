"use client";

import { useRef, useEffect, useState } from "react";

/**
 * Герой главной: фон — видео с зелёным газоном.
 * Приоритет: NEXT_PUBLIC_HERO_VIDEO_URL → /hero-video.mp4 (локальный) → таймлапс Mixkit → статичный фон.
 */
const GRASS_VIDEO_URL = "https://assets.mixkit.co/videos/15959/15959-720.mp4";
const BASE = typeof window !== "undefined" ? (process.env.NEXT_PUBLIC_BASE_PATH || "") : "";
const LOCAL_VIDEO = `${BASE}/hero-video.mp4`;

const SOURCES = [LOCAL_VIDEO, GRASS_VIDEO_URL] as const;

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const envSrc =
    typeof window !== "undefined" ? process.env.NEXT_PUBLIC_HERO_VIDEO_URL : undefined;

  const currentSrc = envSrc ?? (failed ? null : SOURCES[sourceIndex]);

  const handleError = () => {
    if (envSrc) {
      setFailed(true);
      return;
    }
    if (sourceIndex < SOURCES.length - 1) {
      setSourceIndex((i) => i + 1);
    } else {
      setFailed(true);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !currentSrc) return;
    const play = () => video.play().catch(() => {});
    video.addEventListener("canplay", play);
    play();
    return () => video.removeEventListener("canplay", play);
  }, [currentSrc]);

  return (
    <div className="absolute inset-0 z-0">
      {currentSrc ? (
        <video
          ref={videoRef}
          src={currentSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
          aria-hidden
          onError={handleError}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #0f3d2a 0%, #1a5c3d 50%, #0f3d2a 100%)",
          }}
          aria-hidden
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-primary/50 via-primary/30 to-transparent"
        aria-hidden
      />
    </div>
  );
}
