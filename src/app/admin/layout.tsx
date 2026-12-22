import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="min-h-dvh bg-[#f8fafc] text-[#0f172a]"
      style={
        {
          "--bg-ivory": "#f8fafc",
          "--bg-stone": "#f1f5f9",
          "--bg-surface": "#ffffff",
          "--text-ink": "#0f172a",
          "--text-muted": "#475569",
          "--studio-accent": "#0f766e",
          "--accent-forest": "#0f766e",
          "--accent-forest-hover": "#0d5c56",
          "--accent-bronze": "#b45309",
          "--accent-pill-bg": "#0f766e",
          "--accent-pill-fg": "#ffffff",
          "--border-stone": "#e2e8f0",
          "--border-strong": "#cbd5e1",
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
