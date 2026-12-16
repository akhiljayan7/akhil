import Link from "next/link";
import { BookMarked, ExternalLink } from "lucide-react";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import {
  getActiveAffiliateLinks,
  getMonetisationControls,
} from "@/lib/monetisation/repository";
import { ROUTES } from "@/lib/routes";

export async function AffiliateResourcesPanel() {
  if (!PUBLIC_FEATURE_FLAGS.showAdsAndSponsors) {
    return null;
  }

  const [controls, links] = await Promise.all([
    getMonetisationControls(),
    getActiveAffiliateLinks(),
  ]);

  if (!controls.affiliatesEnabled && links.length === 0) {
    return (
      <section className="mt-12 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookMarked size={18} className="text-[var(--accent-bronze)]" aria-hidden="true" />
            <h2 className="font-editorial text-2xl font-bold">
              Recommended Conservation Texts &amp; Kits
            </h2>
          </div>
          <Link
            href={ROUTES.disclosures}
            className="text-xs font-semibold text-[var(--accent-forest)] underline"
          >
            Affiliate Disclosure Policy
          </Link>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
          Curated archival supplies, museum handbooks, and study texts appear here once verified
          and activated in the Admin Dashboard. All affiliate links are transparently disclosed.
        </p>
      </section>
    );
  }

  if (links.length === 0) return null;

  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BookMarked size={20} className="text-[var(--accent-bronze)]" aria-hidden="true" />
          <h2 className="editorial-h2 font-bold">Curated Books, Tools &amp; Courses</h2>
        </div>
        <Link
          href={ROUTES.disclosures}
          className="text-xs font-semibold text-[var(--accent-forest)] underline"
        >
          Affiliate Disclosure Policy
        </Link>
      </div>

      <p className="mt-2 rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] px-4 py-2.5 text-xs text-[var(--text-ink)]">
        <strong>Disclosure:</strong> Links marked below are affiliate recommendations. Purchases
        may earn a modest commission that supports <strong>akhiltj.in</strong> at no extra cost to
        you.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <a
            key={item.id}
            href={`/go/${item.slug}`}
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            className="group flex flex-col justify-between rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--accent-forest)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-mono-meta font-semibold text-[var(--accent-bronze)] uppercase">
                  {item.category} · {item.partner_name}
                </span>
                <ExternalLink size={13} className="text-[var(--accent-bronze)]" aria-hidden="true" />
              </div>
              <h3 className="font-editorial mt-2 text-lg font-bold text-[var(--text-ink)] group-hover:text-[var(--accent-forest)]">
                {item.title}
              </h3>
              {item.description ? (
                <p className="mt-2 text-xs text-[var(--text-muted)]">{item.description}</p>
              ) : null}
            </div>
            <p className="mt-4 border-t border-[var(--border-stone)] pt-2.5 text-[11px] text-[var(--text-muted)]">
              {item.disclosure_text}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
