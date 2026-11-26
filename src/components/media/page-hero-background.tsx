"use client";

/* eslint-disable @next/next/no-img-element -- Animated slides need raw srcset and fetch priority while Next image optimisation is off. */
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { PageHeroSlide } from "@/config/media";

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
};

type PageHeroBackgroundProps = {
  id: string;
  slides: readonly PageHeroSlide[];
  pauseLabel: string;
  playLabel: string;
};

const slideDurationMs = 6500;

export function PageHeroBackground({
  id,
  slides,
  pauseLabel,
  playLabel,
}: PageHeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [limitedConnection, setLimitedConnection] = useState(false);
  const [inView, setInView] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    queueMicrotask(() => {
      setMounted(true);
      setDocumentVisible(!document.hidden);
      if (document.readyState === "complete") setLoaded(true);
    });

    const markLoaded = () => setLoaded(true);
    window.addEventListener("load", markLoaded);
    return () => window.removeEventListener("load", markLoaded);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;

    if (!connection) {
      return;
    }

    const update = () => {
      const type = connection.effectiveType ?? "";
      setLimitedConnection(Boolean(connection.saveData) || type === "slow-2g" || type === "2g");
    };

    update();
    connection.addEventListener?.("change", update);
    return () => connection.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const node = containerRef.current;

    if (!node) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      queueMicrotask(() => setInView(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const canAnimate = mounted && motionAllowed && !limitedConnection && slides.length > 1;
  const paused = userPaused || !inView || !documentVisible;

  useEffect(() => {
    if (!canAnimate || !loaded || paused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, slideDurationMs);

    return () => window.clearInterval(timer);
  }, [canAnimate, loaded, paused, slides.length]);

  const visibleSlides = canAnimate && loaded ? slides : slides.slice(0, 1);
  const active = canAnimate ? activeIndex : 0;

  if (slides.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="page-hero-background"
      data-page-hero={id}
      data-hero-slides={slides.length}
      data-hero-active={active + 1}
      data-hero-paused={String(canAnimate && paused)}
      data-hero-static={String(!canAnimate)}
    >
      <div className="absolute inset-0" aria-hidden="true">
        {visibleSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            srcSet={`${slide.compactSrc} ${slide.compactWidth}w, ${slide.src} ${slide.width}w`}
            sizes="100vw"
            width={slide.width}
            height={slide.height}
            alt=""
            aria-hidden="true"
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
            className="page-hero-slide"
            data-active={index === active}
          />
        ))}
      </div>

      {canAnimate ? (
        <button
          type="button"
          className="page-hero-toggle"
          onClick={() => setUserPaused((current) => !current)}
          aria-label={userPaused ? playLabel : pauseLabel}
          data-page-hero-toggle=""
        >
          {userPaused ? (
            <Play className="size-4" aria-hidden="true" />
          ) : (
            <Pause className="size-4" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}
