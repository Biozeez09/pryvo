"use client";

import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { MediaImage } from "@/components/media/media-image";
import type { ImageMedia, VideoMedia } from "@/config/media";
import { cn } from "@/lib/cn";

type NetworkInformationLike = {
  saveData?: boolean;
  effectiveType?: string;
};

type HeroVideoProps = {
  video: VideoMedia;
  poster: ImageMedia;
  posterAlt: string;
  className?: string;
};

const SLOW_CONNECTIONS = new Set(["slow-2g", "2g", "3g"]);

function canPlayInBrowser() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  const slowConnection =
    connection?.saveData === true ||
    (connection?.effectiveType !== undefined && SLOW_CONNECTIONS.has(connection.effectiveType));

  return !reducedMotion && !slowConnection;
}

function subscribeToPlaybackPreference(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);

  return () => media.removeEventListener("change", callback);
}

export function HeroVideo({ video, poster, posterAlt, className }: HeroVideoProps) {
  const t = useTranslations("common");
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const browserCanPlay = useSyncExternalStore(
    subscribeToPlaybackPreference,
    canPlayInBrowser,
    () => false,
  );
  const canPlayVideo = browserCanPlay && video.available;
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!canPlayVideo || !element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }

        if (entry.isIntersecting) {
          if (!userPausedRef.current) {
            void element.play().catch(() => setIsPlaying(false));
          }
        } else {
          element.pause();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [canPlayVideo]);

  function togglePlayback() {
    const element = videoRef.current;
    if (!element) {
      return;
    }

    if (element.paused) {
      userPausedRef.current = false;
      void element.play().catch(() => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      element.pause();
    }
  }

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <MediaImage
        item={poster}
        alt={posterAlt}
        fill
        preload
        sizes="100vw"
        className="h-full w-full object-cover"
      />

      {canPlayVideo && !videoFailed ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setVideoFailed(true)}
        >
          <source src={video.mobileSources.webm} type="video/webm" media="(max-width: 767px)" />
          <source src={video.mobileSources.mp4} type="video/mp4" media="(max-width: 767px)" />
          <source src={video.sources.webm} type="video/webm" />
          <source src={video.sources.mp4} type="video/mp4" />
        </video>
      ) : null}

      {canPlayVideo && !videoFailed ? (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? t("pauseVideo") : t("playVideo")}
          title={isPlaying ? t("pauseVideo") : t("playVideo")}
          className="border-on-dark/40 bg-brand/70 text-on-dark hover:bg-brand/90 absolute end-6 bottom-6 z-30 inline-flex size-12 items-center justify-center rounded-full border backdrop-blur transition-colors"
        >
          {isPlaying ? (
            <Pause className="size-5" aria-hidden="true" />
          ) : (
            <Play className="rtl-flip size-5 ps-0.5" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}
