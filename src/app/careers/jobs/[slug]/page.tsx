import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Building2,
  CalendarClock,
  ExternalLink,
  FileText,
  Globe,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import {
  getDeadlineStatus,
  isSafeHttpUrl,
  isSearchListingUrl,
  OPPORTUNITY_TYPES,
} from "@/lib/careers/validation";
import { getPublishedVacancyBySlug } from "@/lib/careers/vacancies-repository";
import { ROUTES, SITE_URL } from "@/lib/routes";

interface VacancyDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: VacancyDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const vacancy = await getPublishedVacancyBySlug(slug);
  if (!vacancy) {
    return { title: "Opportunity Not Found" };
  }
  return {
    title: { absolute: `${vacancy.title} | Heritage jobs | Akhil T J` },
    description: vacancy.summary,
    alternates: {
      canonical: `${SITE_URL}${ROUTES.jobs}/${vacancy.slug}`,
    },
  };
}

export default async function VacancyDetailPage({ params }: VacancyDetailProps) {
  const { slug } = await params;
  const vacancy = await getPublishedVacancyBySlug(slug);

  if (!vacancy) {
    notFound();
  }

  const institutionName =
    vacancy.institution_name || vacancy.institution_name_override || "Heritage Institution";
  const opportunityMeta = OPPORTUNITY_TYPES.find((o) => o.value === vacancy.opportunity_type);
  const deadline = getDeadlineStatus(vacancy.deadline_at, vacancy.is_rolling_deadline);
  const safeApplyUrl = isSafeHttpUrl(vacancy.official_apply_url);
  const linksToSearchPage = safeApplyUrl && isSearchListingUrl(vacancy.official_apply_url);
  const isExpired = deadline.status === "expired";
  const locationLabel = vacancy.city ? `${vacancy.city}, ${vacancy.country}` : vacancy.country;
  const jobPostingJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: vacancy.title,
    description: vacancy.description || vacancy.summary,
    datePosted: vacancy.published_at || vacancy.created_at,
    validThrough: vacancy.deadline_at || undefined,
    employmentType: vacancy.opportunity_type.toUpperCase(),
    hiringOrganization: {
      "@type": "Organization",
      name: institutionName,
    },
    jobLocationType: vacancy.workplace_type === "remote" ? "TELECOMMUTE" : undefined,
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: vacancy.city || undefined,
        addressCountry: vacancy.country,
      },
    },
    url: `${SITE_URL}${ROUTES.jobs}/${vacancy.slug}`,
  }).replace(/</g, "\\u003c");

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jobPostingJsonLd }}
      />
      <nav aria-label="Breadcrumbs" className="breadcrumb mb-6">
        <ol>
          <li>
            <Link href={ROUTES.jobs}>Heritage jobs</Link>
          </li>
          <li>
            <Link href={`${ROUTES.jobs}/${vacancy.slug}`} aria-current="page">
              {vacancy.title}
            </Link>
          </li>
        </ol>
      </nav>

      <article className="colourful-card rounded-[16px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-[var(--bg-stone)] px-3 py-1 text-xs font-semibold text-[var(--accent-forest)]">
            {opportunityMeta?.label ?? vacancy.opportunity_type}
          </span>
          {vacancy.category_name ? (
            <span className="rounded border border-[var(--border-stone)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
              {vacancy.category_name}
            </span>
          ) : null}
          {vacancy.is_sponsored ? (
            <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] px-3 py-1 text-xs font-semibold text-[var(--accent-bronze)]">
              {vacancy.sponsor_label || "Sponsored Opportunity"}
            </span>
          ) : null}
        </div>

        <h1 className="editorial-h1 mt-4 font-bold text-[var(--text-ink)]">{vacancy.title}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-ink)]">
            <Building2 size={16} className="text-[var(--accent-bronze)]" aria-hidden="true" />
            <span>{institutionName}</span>
            {vacancy.institution_verified ? (
              <ShieldCheck
                size={15}
                className="text-[var(--accent-forest)]"
                aria-label="Verified institution"
              />
            ) : null}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} aria-hidden="true" />
            <span>
              {vacancy.city ? `${vacancy.city}, ` : ""}
              {vacancy.country} ({vacancy.workplace_type})
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-forest)]">
            <CalendarClock size={15} aria-hidden="true" />
            <span>{deadline.label}</span>
          </span>
        </div>

        <dl className="mt-6 grid gap-4 rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)] p-4 text-xs sm:grid-cols-3">
          <div>
            <dt className="font-mono-meta text-[var(--text-muted)]">Compensation</dt>
            <dd className="mt-1 font-semibold text-[var(--text-ink)]">
              {vacancy.salary_text || "Not disclosed by institution"}
            </dd>
          </div>
          <div>
            <dt className="font-mono-meta text-[var(--text-muted)]">Experience level</dt>
            <dd className="mt-1 font-semibold text-[var(--text-ink)]">
              {vacancy.experience_level || "See official listing"}
            </dd>
          </div>
          <div>
            <dt className="font-mono-meta text-[var(--text-muted)]">Languages</dt>
            <dd className="mt-1 font-semibold text-[var(--text-ink)]">
              {vacancy.languages_required.length > 0
                ? vacancy.languages_required.join(", ")
                : "See description"}
            </dd>
          </div>
        </dl>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--text-ink)]">
          <section className="max-w-[75ch]">
            <h2 className="font-editorial text-xl font-bold">Role overview</h2>
            <p className="mt-2 whitespace-pre-line text-[var(--text-muted)]">
              {vacancy.description}
            </p>
          </section>

          {vacancy.requirements ? (
            <section className="max-w-[75ch]">
              <h2 className="font-editorial text-xl font-bold">Eligibility and requirements</h2>
              <p className="mt-2 whitespace-pre-line text-[var(--text-muted)]">
                {vacancy.requirements}
              </p>
            </section>
          ) : null}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-stone)] pt-6">
          <div className="flex flex-wrap gap-3">
            {!isExpired && safeApplyUrl ? (
              <a
                href={vacancy.official_apply_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-forest)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
              >
                <span>
                  {linksToSearchPage
                    ? `Search external job board for ${locationLabel}`
                    : `Apply on ${institutionName}`}
                </span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            ) : null}
            <Link
              href={ROUTES.cvBuilder}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
            >
              <FileText size={15} aria-hidden="true" />
              <span>Prepare CV</span>
            </Link>
            <Link
              href={ROUTES.letterBuilder}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
            >
              <span>Prepare application letter</span>
            </Link>
          </div>

          {vacancy.source_attribution ? (
            <p className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Globe size={13} aria-hidden="true" />
              <span>Source: {vacancy.source_attribution}</span>
            </p>
          ) : null}
        </div>
      </article>
    </main>
  );
}
