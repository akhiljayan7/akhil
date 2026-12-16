"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface ContactCopyActionProps {
  value: string;
  label: string;
}

export function ContactCopyAction({ value, label }: ContactCopyActionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-ink)] transition hover:border-[var(--accent-forest)]"
      >
        {copied ? (
          <Check size={14} className="text-[var(--accent-forest)]" aria-hidden="true" />
        ) : (
          <Copy size={14} aria-hidden="true" />
        )}
        <span>{copied ? "Copied" : label}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${value} copied to clipboard` : ""}
      </span>
    </div>
  );
}
