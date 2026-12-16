"use client";

export type FeedbackTone = "success" | "error" | "info";

export interface FeedbackEventDetail {
  message: string;
  tone: FeedbackTone;
}

export const FEEDBACK_EVENT_NAME = "akhiltj:feedback";
export const LOADING_START_EVENT_NAME = "akhiltj:loading-start";
export const LOADING_DONE_EVENT_NAME = "akhiltj:loading-done";

/**
 * Emits a site-wide action confirmation message for toast + screen reader announcement.
 */
export function notifyFeedback(message: string, tone: FeedbackTone = "success") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<FeedbackEventDetail>(FEEDBACK_EVENT_NAME, {
      detail: { message, tone },
    })
  );
}

/**
 * Starts the top progress indicator for explicit async form submissions or transitions.
 */
export function startTopLoading() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(LOADING_START_EVENT_NAME));
}

/**
 * Completes and hides the top progress indicator cleanly.
 */
export function doneTopLoading() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(LOADING_DONE_EVENT_NAME));
}
