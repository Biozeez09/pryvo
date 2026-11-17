"use client";

import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { MediaImage } from "@/components/media/media-image";
import { heroPortraitQuery, heroTabletQuery } from "@/config/hero-media-query";
import type { ImageMedia, VideoMedia } from "@/config/media";
import { cn } from "@/lib/cn";

type NetworkInformationLike = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
};

type HeroState =
  | "loading"
  | "playing"
  | "paused-by-user"
  | "poster-reduced-motion"
  | "poster-save-data"
  | "poster-slow-connection"
  | "poster-autoplay-blocked"
  | "poster-error"
  | "poster-offscreen";

type VideoTier = "desktop" | "tablet" | "portrait";

type HeroVideoProps = {
  video: VideoMedia;
  poster: ImageMedia;
  portraitPoster: ImageMedia;
  posterAlt: string;
  className?: string;
};

const SLOW_CONNECTIONS = new Set(["slow-2g", "2g"]);

function subscribeToMediaQuery(query: string, callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);

  return () => media.removeEventListener("change", callback);
}

function getConnection() {
  return (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
}

let connectionSnapshot = { saveData: false, effectiveType: "" };
let connectionKey = "";

function readConnectionSnapshot() {
  const connection = getConnection();
  const next = {
    saveData: connection?.saveData === true,
    effectiveType: String(connection?.effectiveType ?? ""),
  };
  const nextKey = `${next.saveData}:${next.effectiveType}`;

  if (nextKey !== connectionKey) {
    connectionKey = nextKey;
    connectionSnapshot = next;
  }

  return connectionSnapshot;
}

function serverConnectionSnapshot() {
  return connectionSnapshot;
}

function subscribeToConnection(callback: () => void) {
  const connection = getConnection();
  connection?.addEventListener?.("change", callback);

  return () => connection?.removeEventListener?.("change", callback);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (callback) => subscribeToMediaQuery("(prefers-reduced-motion: reduce)", callback),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function usePortraitViewport() {
  return useSyncExternalStore(
    (callback) => subscribeToMediaQuery(heroPortraitQuery, callback),
    () => window.matchMedia(heroPortraitQuery).matches,
    () => false,
  );
}

function useNarrowLandscape() {
  return useSyncExternalStore(
    (callback) => subscribeToMediaQuery(heroTabletQuery, callback),
    () => window.matchMedia(heroTabletQuery).matches,
    () => false,
  );
}

export function HeroVideo({
  video,
  poster,
  portraitPoster,
  posterAlt,
  className,
}: HeroVideoProps) {
  const t = useTranslations("common");
  const tAll = useTranslations();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadedTierRef = useRef<VideoTier | null>(null);
  const userPausedRef = useRef(false);

  const isPortrait = usePortraitViewport();
  const isNarrowLandscape = useNarrowLandscape();
  const reducedMotion = usePrefersReducedMotion();
  const connection = useSyncExternalStore(
    subscribeToConnection,
    readConnectionSnapshot,
    serverConnectionSnapshot,
  );

  const [userOverride, setUserOverride] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [state, setState] = useState<HeroState>("loading");
  const [videoVisible, setVideoVisible] = useState(false);

  const saveData = connection.saveData;
  const slowConnection = SLOW_CONNECTIONS.has(connection.effectiveType);
  const heldBack = reducedMotion || saveData || slowConnection;
  const heldBackReason: HeroState = reducedMotion
    ? "poster-reduced-motion"
    : saveData
      ? "poster-save-data"
      : "poster-slow-connection";

  const tier: VideoTier = isPortrait
    ? "portrait"
    : connection.effectiveType === "3g" || isNarrowLandscape
      ? "tablet"
      : "desktop";

  /* A manual play request always uses the lightest tier that fits the screen. */
  const activeTier: VideoTier =
    userOverride && (saveData || slowConnection || reducedMotion)
      ? isPortrait
        ? "portrait"
        : "tablet"
      : tier;

  const activeSources =
    activeTier === "portrait"
      ? video.portraitSources
      : activeTier === "tablet"
        ? video.tabletSources
        : video.sources;

  const activePoster = isPortrait ? portraitPoster : poster;
  const canAttempt = video.available && (!heldBack || userOverride);
  const preload = canAttempt ? "auto" : "none";

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!video.available) {
      return;
    }

    if (heldBack && !userOverride) {
      videoRef.current?.pause();
    }
  }, [heldBack, userOverride, video.available]);

  const attemptPlay = useCallback(async () => {
    const element = videoRef.current;

    if (!element || !video.available) {
      return;
    }

    if (loadedTierRef.current !== activeTier) {
      element.load();
      loadedTierRef.current = activeTier;
    }

    /* Set muted on the element before calling play. The attribute alone is not
       enough on every mobile browser. */
    element.muted = true;

    try {
      await element.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      setState("poster-autoplay-blocked");
      setVideoVisible(false);
    }
  }, [activeTier, video.available]);

  useEffect(() => {
    const element = videoRef.current;

    if (!element || !canAttempt) {
      element?.pause();
      return;
    }

    if (!inView || userPaused) {
      element.pause();
      return;
    }

    /* play() is a DOM side effect. State only changes if the browser rejects it. */
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void attemptPlay();
  }, [attemptPlay, canAttempt, inView, userPaused]);

  useEffect(() => {
    if (state !== "poster-autoplay-blocked") {
      return;
    }

    function retry() {
      void attemptPlay();
    }

    document.addEventListener("pointerdown", retry, { once: true });
    document.addEventListener("keydown", retry, { once: true });

    return () => {
      document.removeEventListener("pointerdown", retry);
      document.removeEventListener("keydown", retry);
    };
  }, [attemptPlay, state]);

  function play() {
    if (heldBack) {
      setUserOverride(true);
    }

    setUserPaused(false);
    userPausedRef.current = false;
    setState("loading");
    void attemptPlay();
  }

  function togglePlayback() {
    const element = videoRef.current;

    if (!element) {
      return;
    }

    if (element.paused) {
      play();
      return;
    }

    setUserPaused(true);
    userPausedRef.current = true;
    element.pause();
    setState("paused-by-user");
  }

  const effectiveState: HeroState = !video.available
    ? "poster-error"
    : heldBack && !userOverride
      ? heldBackReason
      : !inView && canAttempt && !userPaused
        ? "poster-offscreen"
        : state;

  const showVideo = videoVisible && canAttempt && inView;
  const showLargePlay = effectiveState !== "playing";
  const showSmallPause = effectiveState === "playing";

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 overflow-hidden", className)}
      data-hero-state={effectiveState}
      data-hero-tier={activeTier}
    >
      <MediaImage
        item={activePoster}
        alt={posterAlt}
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="h-full w-full object-cover"
      />

      <video
        key={activeTier}
        ref={videoRef}
        className="hero-media-video absolute inset-0 h-full w-full object-cover"
        data-visible={showVideo ? "true" : "false"}
        muted
        loop
        playsInline
        preload={preload}
        aria-label={tAll(video.ariaLabelKey)}
        tabIndex={-1}
        disablePictureInPicture
        onPlaying={() => {
          setState("playing");
          setVideoVisible(true);
        }}
        onPause={() => {
          if (userPausedRef.current) {
            setState("paused-by-user");
          }
        }}
        onError={() => {
          const element = videoRef.current;

          if (!element || element.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
            setState("poster-error");
            setVideoVisible(false);
          }
        }}
      >
        <source src={activeSources.webm} type="video/webm" />
        <source src={activeSources.mp4} type="video/mp4" />
      </video>

      {showLargePlay ? (
        <button
          type="button"
          onClick={play}
          aria-label={t("playVideo")}
          title={t("playVideo")}
          className="border-on-dark/40 bg-brand/90 text-on-dark hover:bg-brand absolute end-6 bottom-6 z-30 inline-flex size-16 items-center justify-center rounded-full border shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-dark"
        >
          <Play className="rtl-flip size-7 ps-0.5" aria-hidden="true" />
        </button>
      ) : null}

      {showSmallPause ? (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={t("pauseVideo")}
          title={t("pauseVideo")}
          className="border-on-dark/40 bg-brand/80 text-on-dark hover:bg-brand absolute end-6 bottom-6 z-30 inline-flex size-12 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-dark"
        >
          <Pause className="size-5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
