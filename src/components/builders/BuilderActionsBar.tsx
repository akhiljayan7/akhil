"use client";

import { useState } from "react";
import { Check, Copy, Printer, RotateCcw, Save } from "lucide-react";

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
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusMessage("Clipboard blocked by browser; please copy directly from preview.");
    }
  };

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const msg = await onSaveDraft();
      setStatusMessage(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="no-print space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
        >
          {copied ? (
            <Check size={14} className="text-[var(--accent-forest)]" aria-hidden="true" />
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}
          <span>{copied ? "Copied Text" : "Copy Text"}</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
        >
          <Printer size={14} aria-hidden="true" />
          <span>Export PDF</span>
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)] disabled:opacity-50"
        >
          <Save size={14} aria-hidden="true" />
          <span>{saving ? "Saving..." : "Save Draft"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onReset();
            setStatusMessage("Template reset to sample structure.");
          }}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-transparent px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-stone)] hover:text-[var(--text-ink)]"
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
