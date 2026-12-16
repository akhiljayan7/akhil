import Link from "next/link";
import { ROUTES } from "@/lib/routes";

interface StageStubProps {
  stageLabel: string;
  title: string;
  description: string;
}

export function StageRoutePlaceholder({ stageLabel, title, description }: StageStubProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-8">
      <div className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-8">
        <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
          {stageLabel} · akhiltj.in
        </p>
        <h1 className="editorial-h1 mt-3 font-bold text-[var(--text-ink)]">{title}</h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">{description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={ROUTES.home}
            className="rounded-md bg-[var(--accent-forest)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
          >
            Back to Homepage
          </Link>
          <Link
            href={ROUTES.portfolio}
            className="rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
