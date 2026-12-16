"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { LOADING_DONE_EVENT_NAME, LOADING_START_EVENT_NAME } from "@/lib/feedback";

function TopProgressBarInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname ?? ""}?${searchParams?.toString() ?? ""}`;

  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState(0);
  const trickleTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const failSafeTimerRef = useRef<number | null>(null);
  const lastRouteRef = useRef(routeKey);

  const clearTimers = useCallback(() => {
    if (trickleTimerRef.current !== null) {
      window.clearInterval(trickleTimerRef.current);
      trickleTimerRef.current = null;
    }
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (failSafeTimerRef.current !== null) {
      window.clearTimeout(failSafeTimerRef.current);
      failSafeTimerRef.current = null;
    }
  }, []);

  const complete = useCallback(() => {
    clearTimers();
    setValue(100);
    hideTimerRef.current = window.setTimeout(() => {
      setVisible(false);
      setValue(0);
    }, 240);
  }, [clearTimers]);

  const start = useCallback(() => {
    clearTimers();
    setVisible(true);
    setValue(18);

    trickleTimerRef.current = window.setInterval(() => {
      setValue((prev) => {
        if (prev >= 88) return prev;
        const step = prev < 50 ? 11 : prev < 75 ? 5 : 2;
        return Math.min(88, prev + step);
      });
    }, 220);

    // Safety reset if a navigation is cancelled cleanly
    failSafeTimerRef.current = window.setTimeout(() => {
      complete();
    }, 10000);
  }, [clearTimers, complete]);

  useEffect(() => {
    if (lastRouteRef.current !== routeKey) {
      lastRouteRef.current = routeKey;
      complete();
    }
  }, [routeKey, complete]);

  useEffect(() => {
    const onStart = () => start();
    const onDone = () => complete();

    const onDocumentClick = (event: MouseEvent) => {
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
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        const sameTarget =
          nextUrl.pathname === window.location.pathname &&
          nextUrl.search === window.location.search;
        if (sameTarget) return;
        start();
      } catch {
        // Ignore malformed URLs
      }
    };

    window.addEventListener(LOADING_START_EVENT_NAME, onStart);
    window.addEventListener(LOADING_DONE_EVENT_NAME, onDone);
    document.addEventListener("click", onDocumentClick, { capture: true });

    return () => {
      clearTimers();
      window.removeEventListener(LOADING_START_EVENT_NAME, onStart);
      window.removeEventListener(LOADING_DONE_EVENT_NAME, onDone);
      document.removeEventListener("click", onDocumentClick, { capture: true });
    };
  }, [start, complete, clearTimers]);

  if (!visible) return null;

  return (
    <div className="top-progress-shell no-print pointer-events-none fixed inset-x-0 top-0 z-[100]">
      <progress
        className="top-progress-bar block w-full"
        max={100}
        value={value}
        aria-label="Page loading progress"
      />
    </div>
  );
}

export function TopProgressBar() {
  return (
    <Suspense fallback={null}>
      <TopProgressBarInner />
    </Suspense>
  );
}
