"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { FEEDBACK_EVENT_NAME, type FeedbackEventDetail, type FeedbackTone } from "@/lib/feedback";

interface ToastItem {
  id: number;
  message: string;
  tone: FeedbackTone;
}

const AUTO_DISMISS_MS = 3800;

export function FeedbackToastRegion() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const nextIdRef = useRef(1);
  const pausedIdsRef = useRef<Set<number>>(new Set());
  const timersRef = useRef<Map<number, number>>(new Map());
  const regionRef = useRef<HTMLDivElement | null>(null);

  const dismissToast = useCallback((id: number) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    pausedIdsRef.current.delete(id);
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const scheduleDismiss = useCallback(
    (id: number) => {
      const existing = timersRef.current.get(id);
      if (existing !== undefined) {
        window.clearTimeout(existing);
      }
      const timer = window.setTimeout(() => {
        if (pausedIdsRef.current.has(id)) return;
        dismissToast(id);
      }, AUTO_DISMISS_MS);
      timersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  useEffect(() => {
    const handleEvent = (event: Event) => {
      const custom = event as CustomEvent<FeedbackEventDetail>;
      const detail = custom.detail;
      if (!detail?.message) return;

      const id = nextIdRef.current++;
      setAnnouncement(detail.message);
      setToasts((prev) => [...prev.slice(-2), { id, message: detail.message, tone: detail.tone ?? "success" }]);
      scheduleDismiss(id);
    };

    window.addEventListener(FEEDBACK_EVENT_NAME, handleEvent);
    const activeTimers = timersRef.current;
    return () => {
      window.removeEventListener(FEEDBACK_EVENT_NAME, handleEvent);
      for (const timer of activeTimers.values()) {
        window.clearTimeout(timer);
      }
      activeTimers.clear();
    };
  }, [scheduleDismiss]);

  useEffect(() => {
    const region = regionRef.current;
    if (!region) return;
    if (toasts.length > 0 && typeof region.showPopover === "function") {
      try {
        if (!region.matches(":popover-open")) {
          region.showPopover();
        }
      } catch {
        // Ignore if popover API throws when hidden/unmounted
      }
    } else if (toasts.length === 0 && typeof region.hidePopover === "function") {
      try {
        if (region.matches(":popover-open")) {
          region.hidePopover();
        }
      } catch {
        // Ignore
      }
    }
  }, [toasts.length]);

  return (
    <>
      <p className="sr-only">Action confirmations</p>
      <div aria-live="polite" role="status" className="sr-only">
        {announcement}
      </div>

      <div
        ref={regionRef}
        popover="manual"
        role="region"
        aria-label="Action notifications"
        className={`toast-region no-print fixed top-20 right-4 z-[95] m-0 flex max-w-[min(360px,calc(100vw-2rem))] flex-col gap-2 border-0 bg-transparent p-0 sm:right-5 ${
          toasts.length === 0 ? "pointer-events-none hidden" : ""
        }`}
      >
        {toasts.map((toast) => {
          const isError = toast.tone === "error";
          const isInfo = toast.tone === "info";
          return (
            <div
              key={toast.id}
              onMouseEnter={() => {
                pausedIdsRef.current.add(toast.id);
              }}
              onMouseLeave={() => {
                pausedIdsRef.current.delete(toast.id);
                scheduleDismiss(toast.id);
              }}
              onFocus={() => {
                pausedIdsRef.current.add(toast.id);
              }}
              onBlur={() => {
                pausedIdsRef.current.delete(toast.id);
                scheduleDismiss(toast.id);
              }}
              className={`colourful-card flex items-start gap-2.5 rounded-[12px] border px-3.5 py-2.5 text-left shadow-md ${
                isError
                  ? "border-rose-300 bg-rose-50/95 text-rose-950"
                  : isInfo
                    ? "border-slate-300 bg-white/95 text-slate-900"
                    : "border-emerald-300 bg-emerald-50/95 text-emerald-950"
              }`}
            >
              {isError ? (
                <AlertCircle size={16} className="mt-0.5 shrink-0 text-rose-700" aria-hidden="true" />
              ) : isInfo ? (
                <Info size={16} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
              ) : (
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
              )}

              <p className="flex-1 text-xs leading-relaxed font-medium">{toast.message}</p>

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="-mr-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-current/70 hover:bg-black/[0.06] hover:text-current"
              >
                <X size={13} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
