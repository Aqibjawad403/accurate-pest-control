"use client";

import { useCallback, useEffect, useState } from "react";

const DESKTOP_SRC = "/home/video/desktop/best-pest-control-dubai-hero.webm";
const MOBILE_SRC = "/home/video/mob/best-pest-control-dubai-video.mp4";
const FALLBACK_SRC = "/home/video/best-pest-control-dubai-hero.mp4";
const POSTER = "/home/pest-control-technician-dubai.webp";
const DESKTOP_MQ = "(min-width: 640px)";

const ALT_TEXT =
  "Accurate Pest Control Services LLC providing Best pest control in Dubai, showing a pest control technician in a white protective suit, mask and blue gloves fogging and spraying indoors in Dubai.";

type HomeHeroVideoProps = {
  /** 0–100, higher = stronger green brand wash over the video */
  overlayOpacity?: number;
};

/**
 * Full-bleed home hero video: desktop/mobile sources with shared MP4 fallback.
 * Clips itself so the parent shell can stay overflow-visible for mobile nav.
 */
export default function HomeHeroVideo({
  overlayOpacity = 68,
}: HomeHeroVideoProps) {
  const [preferredSrc, setPreferredSrc] = useState(MOBILE_SRC);
  const [src, setSrc] = useState(MOBILE_SRC);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_MQ);

    const syncSource = () => {
      const next = media.matches ? DESKTOP_SRC : MOBILE_SRC;
      setPreferredSrc(next);
      setSrc(next);
    };

    syncSource();
    media.addEventListener("change", syncSource);
    return () => media.removeEventListener("change", syncSource);
  }, []);

  const handleError = useCallback(() => {
    setSrc((current) => {
      if (current === FALLBACK_SRC) return current;
      return FALLBACK_SRC;
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
      <video
        key={`${preferredSrc}:${src}`}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={POSTER}
        aria-label={ALT_TEXT}
        onError={handleError}
      >
        <source
          src={src}
          type={src.endsWith(".webm") ? "video/webm" : "video/mp4"}
        />
      </video>
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `rgba(0, 95, 19, ${overlayOpacity / 100})` }}
        aria-hidden
      />
      <span className="sr-only">{ALT_TEXT}</span>
    </div>
  );
}
