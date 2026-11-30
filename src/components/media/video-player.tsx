"use client";

import { Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { MediaImage } from "@/components/media/media-image";
import type { AdvertMedia } from "@/config/media";
import { cn } from "@/lib/cn";

type VideoPlayerProps = {
  item: AdvertMedia;
  posterAlt: string;
  className?: string;
};

type SourceTier = "small" | "medium" | "full";

type FilmState =
  | "loading"
  | "playing"
  | "paused-by-user"
  | "poster-reduced-motion"
  | "poster-save-data"
  | "poster-slow-connection"
  | "poster-autoplay-blocked"
  | "poster-error"
  | "poster-offscreen";

type NetworkInformationLike = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);

  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

export function VideoPlayer({ item, posterAlt, className }: VideoPlayerProps) {
  const t = useTranslations("film");
  const tAll = useTranslations();
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [youtubeLoaded, setYoutubeLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [sourceTier, setSourceTier] = useState<SourceTier>("full");
  const [error, setError] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [connectionType, setConnectionType] = useState<string | undefined>();
  const [manualStart, setManualStart] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const slowConnection = connectionType === "slow-2g" || connectionType === "2g";
  const hold = reducedMotion || saveData || slowConnection;
  const ready = (near && !hold) || manualStart;

  useEffect(() => {
    function handleFullscreenChange() {
      setFullscreen(document.fullscreenElement === containerRef.current);
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    const connection = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function update() {
      const width = window.innerWidth;
      const effectiveType = connection?.effectiveType;

      setReducedMotion(motionQuery.matches);
      setSaveData(Boolean(connection?.saveData));
      setConnectionType(effectiveType);

      if (connection?.saveData || effectiveType === "slow-2g" || effectiveType === "2g") {
        setSourceTier("small");
        return;
      }

      if (effectiveType === "3g") {
        setSourceTier(width < 768 ? "small" : "medium");
        return;
      }

      if (width < 768) {
        setSourceTier("small");
        return;
      }

      setSourceTier(width < 1024 ? "medium" : "full");
    }

    update();
    window.addEventListener("resize", update);
    connection?.addEventListener?.("change", update);
    motionQuery.addEventListener?.("change", update);

    return () => {
      window.removeEventListener("resize", update);
      connection?.removeEventListener?.("change", update);
      motionQuery.removeEventListener?.("change", update);
    };
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
        }
      },
      { rootMargin: "600px 0px 600px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry) {
          setVisible(entry.intersectionRatio >= 0.35);
        }
      },
      { threshold: [0, 0.35, 0.6, 1] },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || item.type === "youtube") {
      return;
    }

    if (!visible) {
      if (!element.paused) {
        element.pause();
      }
      return;
    }

    if (!ready || hold || userPaused || !element.paused) {
      return;
    }

    element.muted = true;
    setMuted(true);

    void element.play().then(
      () => {
        setBlocked(false);
        setError(false);
      },
      () => {
        setBlocked(true);
      },
    );
  }, [visible, ready, hold, userPaused, sourceTier, item.type]);

  useEffect(() => {
    if (!manualStart || !ready) {
      return;
    }

    const element = videoRef.current;
    if (!element || !element.paused) {
      return;
    }

    void element.play().then(
      () => {
        setBlocked(false);
        setError(false);
      },
      () => {
        setBlocked(true);
      },
    );
  }, [manualStart, ready, sourceTier]);

  useEffect(() => {
    if (!blocked) {
      return;
    }

    function retry() {
      setManualStart(true);
      setUserPaused(false);
    }

    document.addEventListener("pointerdown", retry, { once: true });
    document.addEventListener("keydown", retry, { once: true });

    return () => {
      document.removeEventListener("pointerdown", retry);
      document.removeEventListener("keydown", retry);
    };
  }, [blocked]);

  const sources =
    sourceTier === "small"
      ? item.smallSources
      : sourceTier === "medium"
        ? item.mediumSources
        : item.sources;

  const caption = item.captions.find((track) => track.locale === locale && track.available);

  function requestPlay() {
    setManualStart(true);
    setUserPaused(false);
    setError(false);
  }

  function togglePlayback() {
    const element = videoRef.current;

    if (!element || item.type === "youtube") {
      return;
    }

    if (element.paused) {
      requestPlay();
      return;
    }

    element.pause();
    setUserPaused(true);
  }

  function toggleMute() {
    const element = videoRef.current;

    if (!element) {
      return;
    }

    element.muted = !element.muted;
    setMuted(element.muted);
  }

  function seek(value: number) {
    const element = videoRef.current;

    if (!element) {
      return;
    }

    element.currentTime = value;
    setProgress(value);
  }

  async function toggleFullscreen() {
    if (!containerRef.current) {
      return;
    }

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await containerRef.current.requestFullscreen();
      }
    } catch {
      /* Browsers can refuse fullscreen. The video still plays inline. */
    }
  }

  const filmState: FilmState = error
    ? "poster-error"
    : blocked
      ? "poster-autoplay-blocked"
      : playing
        ? "playing"
        : userPaused
          ? "paused-by-user"
          : reducedMotion
            ? "poster-reduced-motion"
            : saveData
              ? "poster-save-data"
              : slowConnection
                ? "poster-slow-connection"
                : !near || !visible
                  ? "poster-offscreen"
                  : "loading";

  if (item.type === "youtube" && item.youtubeId) {
    return (
      <div
        data-film-state="loading"
        className={cn(
          "border-border bg-brand-raised shadow-card relative aspect-video w-full overflow-hidden rounded-tile border",
          className,
        )}
      >
        {youtubeLoaded ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
            title={tAll(item.ariaLabelKey)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setYoutubeLoaded(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={t("play")}
          >
            <MediaImage
              item={item.poster}
              alt={posterAlt}
              fill
              sizes="(min-width: 1024px) 960px, 100vw"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="bg-brand/40 transition-colors group-hover:bg-brand/30 absolute inset-0" />
            <span className="bg-brand-secondary text-on-primary absolute start-1/2 top-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg rtl:translate-x-1/2">
              <Play className="size-7 ps-0.5 rtl-flip" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div data-film-state={filmState} className={cn("space-y-3", className)}>
      <div
        ref={containerRef}
        className={cn(
          "border-border bg-brand-raised shadow-card relative aspect-video w-full overflow-hidden rounded-tile border",
          fullscreen && "flex h-full items-center justify-center rounded-none border-0",
        )}
      >
        <MediaImage
          item={item.poster}
          alt={posterAlt}
          fill
          sizes="(min-width: 1024px) 960px, 100vw"
          loading="lazy"
          className={cn("h-full w-full object-cover", playing && !error ? "opacity-0" : "opacity-100")}
        />

        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
            playing && !error ? "opacity-100" : "opacity-0",
            fullscreen ? "object-contain" : "object-cover",
          )}
          preload={ready ? "metadata" : "none"}
          playsInline
          loop
          muted={muted}
          tabIndex={0}
          aria-label={tAll(item.ariaLabelKey)}
          onClick={togglePlayback}
          onKeyDown={(event) => {
            if (event.key === " " || event.key === "Enter") {
              event.preventDefault();
              togglePlayback();
            }
          }}
          onPlay={() => {
            setPlaying(true);
            setBlocked(false);
            setError(false);
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onError={() => {
            setError(true);
            setPlaying(false);
          }}
        >
          {ready ? (
            <>
              <source src={sources.webm} type="video/webm" />
              <source src={sources.mp4} type="video/mp4" />
              {caption ? (
                <track
                  kind="captions"
                  src={caption.src}
                  srcLang={caption.locale}
                  label={caption.label}
                  default
                />
              ) : null}
            </>
          ) : null}
        </video>

        {!playing ? (
          <button
            type="button"
            onClick={requestPlay}
            aria-label={t("play")}
            title={t("play")}
            className="bg-brand-secondary text-on-primary hover:bg-primary-hover absolute start-1/2 top-1/2 z-20 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-on-primary/25 shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus rtl:translate-x-1/2"
          >
            <Play className="size-7 ps-0.5 rtl-flip" aria-hidden="true" />
          </button>
        ) : null}

        {ready ? (
          <div className="from-brand/95 via-brand/55 absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t to-transparent px-3 pt-10 pb-3">
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={Math.min(progress, duration || 0)}
              onChange={(event) => seek(Number(event.target.value))}
              aria-label={t("progress")}
              aria-valuetext={`${formatTime(progress)} / ${formatTime(duration)}`}
              className="accent-brand-secondary h-11 w-full cursor-pointer"
            />
            <div className="text-on-dark flex items-center gap-1">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={playing ? t("pause") : t("play")}
                title={playing ? t("pause") : t("play")}
                className="hover:bg-on-dark/15 inline-flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-dark"
              >
                {playing ? (
                  <Pause className="size-5" aria-hidden="true" />
                ) : (
                  <Play className="size-5 ps-0.5 rtl-flip" aria-hidden="true" />
                )}
              </button>
              <span className="text-xs tabular-nums" aria-hidden="true">
                {formatTime(progress)} / {formatTime(duration)}
              </span>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? t("unmute") : t("mute")}
                title={muted ? t("unmute") : t("mute")}
                className="hover:bg-on-dark/15 ms-auto inline-flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-dark"
              >
                {muted ? (
                  <VolumeX className="size-5" aria-hidden="true" />
                ) : (
                  <Volume2 className="size-5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                aria-label={fullscreen ? t("exitFullscreen") : t("fullscreen")}
                title={fullscreen ? t("exitFullscreen") : t("fullscreen")}
                className="hover:bg-on-dark/15 inline-flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-dark"
              >
                {fullscreen ? (
                  <Minimize className="size-5" aria-hidden="true" />
                ) : (
                  <Maximize className="size-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="type-body text-danger">
          {t("error")}
        </p>
      ) : null}
    </div>
  );
}
