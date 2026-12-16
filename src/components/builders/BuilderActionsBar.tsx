"use client";

import { useState } from "react";
import { Check, Copy, Printer, RotateCcw, Save } from "lucide-react";
import { notifyFeedback, startTopLoading, doneTopLoading } from "@/lib/feedback";

interface BuilderActionsBarProps {
  getPlainText: () => string;
  onSaveDraft: () => Promise<string>;
  onReset: () => void;
}

export function BuilderActionsBar({
  getPlainText,
  onSaveDraft,
  onReset,
}: BuilderActionsBarProps) {
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getPlainText());
      setCopied(true);
      setStatusMessage("Formatted text copied to clipboard.");
      notifyFeedback("Formatted text copied to clipboard.", "success");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const errMsg = "Clipboard blocked by browser; please copy directly from preview.";
      setStatusMessage(errMsg);
      notifyFeedback(errMsg, "error");
    }
  };

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    startTopLoading();
    try {
      const msg = await onSaveDraft();
      setStatusMessage(msg);
      const isErr = /unable|failed|error|please/i.test(msg);
      notifyFeedback(msg, isErr ? "error" : "success");
    } finally {
      doneTopLoading();
      setSaving(false);
    }
  };

  return (
    <div className="no-print space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-black/15 bg-white px-4 py-2 text-xs font-medium text-black hover:border-black"
        >
          {copied ? (
            <Check size={14} className="text-black" aria-hidden="true" />
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}
          <span>{copied ? "Copied text" : "Copy text"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            notifyFeedback("Print and PDF preview opened.", "info");
            window.print();
          }}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] bg-black px-4 py-2 text-xs font-medium text-white transition hover:bg-black/80"
        >
          <Printer size={14} aria-hidden="true" />
          <span>Export PDF</span>
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-black/15 bg-white px-4 py-2 text-xs font-medium text-black hover:border-black disabled:opacity-50"
        >
          <Save size={14} aria-hidden="true" />
          <span>{saving ? "Saving..." : "Save draft"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onReset();
            setStatusMessage("Template reset to sample structure.");
            notifyFeedback("Template reset to sample structure.", "info");
          }}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] px-3 py-2 text-xs font-medium text-[#6e6e6e] hover:bg-[#f5f5f5] hover:text-black"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {statusMessage ? (
        <p role="status" aria-live="polite" className="text-xs font-medium text-[var(--accent-forest)]">
          {statusMessage}
        </p>
      ) : null}
    </div>
  );
}
