"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type ProgressState = "idle" | "active" | "complete";

const FAILSAFE_MS = 8_000;
const COMPLETE_FADE_MS = 240;

export function RouteProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<ProgressState>("idle");
  const [width, setWidth] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const failsafeRef = useRef<number | null>(null);
  const fadeRef = useRef<number | null>(null);
  const previousPathRef = useRef(pathname);

  function clearTimers() {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (failsafeRef.current !== null) {
      window.clearTimeout(failsafeRef.current);
      failsafeRef.current = null;
    }
    if (fadeRef.current !== null) {
      window.clearTimeout(fadeRef.current);
      fadeRef.current = null;
    }
  }

  useEffect(() => {
    function start() {
      clearTimers();
      setState("active");

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        setWidth(80);
      } else {
        setWidth(8);
        intervalRef.current = window.setInterval(() => {
          setWidth((current) =>
            current < 80 ? Math.min(80, current + Math.max(1, (80 - current) * 0.16)) : current,
          );
        }, 120);
      }

      failsafeRef.current = window.setTimeout(() => {
        clearTimers();
        setState("idle");
        setWidth(0);
      }, FAILSAFE_MS);
    }

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest("a");
      if (!anchor || anchor.hasAttribute("download")) {
        return;
      }

      const targetAttribute = anchor.getAttribute("target");
      if (targetAttribute && targetAttribute !== "_self") {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) {
        return;
      }

      const hashOnly =
        url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        url.hash.length > 0;
      if (hashOnly) {
        return;
      }

      start();
    }

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (previousPathRef.current === pathname) {
      return;
    }

    previousPathRef.current = pathname;
    clearTimers();
    setState("complete");
    setWidth(100);
    fadeRef.current = window.setTimeout(() => {
      setState("idle");
      setWidth(0);
    }, COMPLETE_FADE_MS);
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      data-route-progress=""
      data-state={state}
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px]"
    >
      <div
        className="bg-link absolute inset-y-0 start-0 transition-[width,opacity] duration-200 ease-out motion-reduce:transition-none"
        style={{ width: `${width}%`, opacity: state === "idle" ? 0 : 1 }}
      />
    </div>
  );
}
