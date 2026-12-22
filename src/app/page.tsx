import Image from "next/image";
import Link from "next/link";
import { HERITAGE_JOB_BOARDS } from "@/data/job-boards";
import { PROFILE } from "@/data/profile";
import { extractYouTubeEmbedUrl } from "@/lib/careers/validation";
import { getSiteStudioConfig } from "@/lib/studio/site-studio";

export const dynamic = "force-dynamic";

const FEATURED_WORKS = [
  {
    eyebrow: "Museum planning · Ongoing",
    title: "Vazhachal Forest Museum & Interpretation Centre",
    description:
      "Took over conversion of an Information Centre into a natural history museum with nine volunteers, authoring a 20-chapter Detailed Project Report covering exhibit programming, biophilic design, AV systems and revenue planning.",
    href: "/portfolio#vazhachal",
    cta: "Read project dossier",
  },
  {
    eyebrow: "Conservation & collections",
    title: "Acharya Shanti Sagar Foundation & Deccan College",
    description:
      "Hands-on conservation examination, documentation and treatment records in Bengaluru alongside archaeological collection cataloguing and gallery interpretation at Deccan College Archaeology Museum, Pune.",
    href: "/portfolio#experience",
    cta: "View experience",
  },
  {
    eyebrow: "Exhibitions & archaeological research",
    title: "PAMA Institute, SSUS Exhibitions & Digital Outreach",
    description:
      "Early historic Kerala and green archaeology research at PAMA Institute, curatorial leadership for Uṭuppum Uṭalum and Evolution of Early Human Technology & Culture, plus educational storytelling on @museoexplorer.in.",
    href: "/portfolio#projects",
    cta: "Explore exhibitions",
  },
] as const;

export default async function HomePage() {
  const studio = await getSiteStudioConfig();
  const highlightedPortals = HERITAGE_JOB_BOARDS.slice(0, 4);
  const ytEmbed = studio.featuredVideoUrl ? extractYouTubeEmbedUrl(studio.featuredVideoUrl) : null;
  const hasVideo = studio.showVideoSection && Boolean(studio.featuredVideoUrl);
  const hasAudio = studio.showAudioSection && Boolean(studio.featuredAudioUrl);

  return (
    <main>
      {/* Hero Bento */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-14">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="studio-card flex flex-col justify-between rounded-2xl p-6 sm:p-10 lg:col-span-7">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#8a5e1a]/25 bg-[#f5efe1] px-3.5 py-1.5 text-sm font-semibold text-[#8a5e1a] sm:px-3 sm:py-1 sm:text-xs">
                {studio.heroSubtitle} · {PROFILE.location}
              </p>

              <h1 className="mt-5 text-[2.75rem] leading-[1.06] font-semibold tracking-tight text-[#111c16] sm:text-5xl">
                {studio.heroTitle}
              </h1>
              <p className="mt-2.5 text-lg font-medium text-[#4b5e53] sm:mt-2 sm:text-base">
                {PROFILE.fullName}
              </p>

              <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-[#25362c] sm:text-base">
                {studio.heroDescription}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/portfolio"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#14532d] px-6 py-3 text-base font-semibold text-[#faf7f2] transition-colors hover:bg-[#0f3f22] sm:min-h-11 sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
              >
                View portfolio
              </Link>
              <Link
                href="/jobs"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#111c16]/18 bg-[#faf7f2] px-6 py-3 text-base font-medium text-[#111c16] transition-colors hover:border-[#14532d]/45 hover:bg-[#f3efe6] sm:min-h-11 sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
              >
                Heritage jobs
              </Link>
              <a
                href="#contact"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#111c16]/12 px-6 py-3 text-base font-medium text-[#4b5e53] transition-colors hover:text-[#14532d] sm:min-h-11 sm:w-auto sm:border-transparent sm:px-4 sm:py-2.5 sm:text-sm"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="studio-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[#111c16]/15 bg-[#f3efe6] sm:h-28 sm:w-28 sm:rounded-xl">
                <Image
                  src={PROFILE.portraitImage}
                  alt={`Portrait of ${PROFILE.fullName}`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 128px, 112px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#14532d] sm:text-xs">Verified profile</p>
                <p className="mt-1 text-xl font-semibold text-[#111c16] sm:text-base">
                  MA Museology
                </p>
                <p className="mt-1.5 text-base leading-relaxed text-[#4b5e53] sm:mt-1 sm:text-sm">
                  Individual Member, ICOM · 27th ICOM General Conference attendee (Dubai, 2025)
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#111c16]/10 pt-5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-4 sm:p-3.5">
                <dt className="text-sm text-[#4b5e53] sm:text-xs">Research role</dt>
                <dd className="mt-1 text-base font-medium text-[#111c16] sm:text-sm">
                  PAMA Institute, Ernakulam
                </dd>
              </div>
              <div className="rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-4 sm:p-3.5">
                <dt className="text-sm text-[#4b5e53] sm:text-xs">Conservation internship</dt>
                <dd className="mt-1 text-base font-medium text-[#111c16] sm:text-sm">
                  Acharya Shanti Sagar Foundation
                </dd>
              </div>
              <div className="rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-4 sm:p-3.5">
                <dt className="text-sm text-[#4b5e53] sm:text-xs">Museum internship</dt>
                <dd className="mt-1 text-base font-medium text-[#111c16] sm:text-sm">
                  Deccan College Museum, Pune
                </dd>
              </div>
              <div className="rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-4 sm:p-3.5">
                <dt className="text-sm text-[#4b5e53] sm:text-xs">Languages</dt>
                <dd className="mt-1 text-base font-medium text-[#111c16] sm:text-sm">
                  Malayalam, English (C1) + 4 B1
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Optional Studio Video & Audio Showcase */}
      {(hasVideo || hasAudio) && (
        <section className="border-t border-[#111c16]/10 py-10 sm:py-12">
          <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
            {hasVideo && (
              <div className="studio-card overflow-hidden rounded-2xl p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#8a5e1a] sm:text-xs">
                  Featured video
                </p>
                {studio.featuredVideoTitle && (
                  <h2 className="mt-1.5 text-2xl font-semibold text-[#111c16]">
                    {studio.featuredVideoTitle}
                  </h2>
                )}
                <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-[#111c16]/10 bg-[#111c16]">
                  {ytEmbed ? (
                    <iframe
                      src={ytEmbed}
                      title={studio.featuredVideoTitle || "Featured museum video"}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <video
                      src={studio.featuredVideoUrl}
                      poster={studio.featuredVideoThumbnail || undefined}
                      controls
                      preload="metadata"
                      className="h-full w-full"
                    />
                  )}
                </div>
              </div>
            )}

            {hasAudio && (
              <div className="studio-card rounded-2xl p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#8a5e1a] sm:text-xs">
                  Featured audio
                </p>
                <h2 className="mt-1 text-lg font-semibold text-[#111c16]">
                  {studio.featuredAudioTitle || "Audio recording"}
                </h2>
                <audio
                  src={studio.featuredAudioUrl}
                  controls
                  preload="metadata"
                  className="mt-4 w-full"
                />
                {studio.featuredAudioLicense && (
                  <p className="mt-2 text-xs text-[#4b5e53]">{studio.featuredAudioLicense}</p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Selected work */}
      {studio.showPortfolioSection && (
        <section className="border-t border-[#111c16]/10 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#8a5e1a] sm:text-xs">
                  Selected work
                </p>
                <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#111c16]">
                  Museum practice, conservation and fieldwork
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="text-base font-semibold text-[#14532d] transition-colors hover:text-[#0f3f22] sm:text-sm"
              >
                Open full portfolio →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {FEATURED_WORKS.map((item) => (
                <article
                  key={item.title}
                  className="studio-card-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <p className="text-sm font-medium text-[#8a5e1a] sm:text-xs">{item.eyebrow}</p>
                    <h3 className="mt-2.5 text-xl font-semibold leading-snug text-[#111c16] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#4b5e53] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#111c16]/10 pt-4">
                    <Link
                      href={item.href}
                      className="inline-flex items-center text-base font-semibold text-[#14532d] transition-colors hover:text-[#0f3f22] sm:text-sm"
                    >
                      {item.cta} →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Official Heritage Job Portals preview */}
      {studio.showJobsPreviewSection && (
        <section className="border-t border-[#111c16]/10 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="studio-card rounded-2xl p-6 sm:p-10">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#8a5e1a] sm:text-xs">
                    Heritage job directory
                  </p>
                  <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#111c16]">
                    Official museum, conservation and archaeology portals
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed text-[#4b5e53] sm:text-base">
                    A clean, direct directory linking straight to verified international and Indian institutional career pages across museums, conservation labs, archaeology and archives — without fabricated listings.
                  </p>
                </div>
                <Link
                  href="/jobs"
                  className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-full bg-[#14532d] px-6 py-3 text-base font-semibold text-[#faf7f2] transition-colors hover:bg-[#0f3f22] sm:min-h-11 sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  Browse all {HERITAGE_JOB_BOARDS.length} portals
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {highlightedPortals.map((portal) => (
                  <a
                    key={portal.id}
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-5 transition-colors hover:border-[#14532d]/40 hover:bg-[#f3efe6] sm:p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-sm text-[#4b5e53] sm:text-xs">
                        <span>{portal.region}</span>
                        <span className="font-semibold text-[#8a5e1a]">{portal.sector}</span>
                      </div>
                      <h3 className="mt-2.5 text-lg font-semibold text-[#111c16] group-hover:text-[#14532d] sm:text-sm">
                        {portal.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4b5e53] sm:text-xs">
                        {portal.organisation}
                      </p>
                    </div>
                    <span className="mt-4 text-sm font-semibold text-[#14532d] sm:text-xs">
                      Visit portal ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      {studio.showContactSection && (
        <section id="contact" className="border-t border-[#111c16]/10 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#8a5e1a] sm:text-xs">
                  Contact
                </p>
                <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#111c16]">
                  Connect with Akhil T J
                </h2>
                <p className="mt-3 max-w-[50ch] text-lg leading-relaxed text-[#4b5e53] sm:text-base">
                  Available for museum curation, archaeological documentation, heritage research collaborations, and conservation project support.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <a href={`mailto:${PROFILE.email}`} className="studio-card-hover rounded-xl p-5">
                  <p className="text-sm text-[#4b5e53] sm:text-xs">Email</p>
                  <p className="mt-1.5 break-all text-base font-semibold text-[#111c16] sm:text-sm">
                    {PROFILE.email}
                  </p>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="studio-card-hover rounded-xl p-5"
                >
                  <p className="text-sm text-[#4b5e53] sm:text-xs">Phone</p>
                  <p className="mt-1.5 text-base font-semibold text-[#111c16] sm:text-sm">
                    {PROFILE.phone}
                  </p>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card-hover rounded-xl p-5"
                >
                  <p className="text-sm text-[#4b5e53] sm:text-xs">LinkedIn</p>
                  <p className="mt-1.5 break-all text-base font-semibold text-[#111c16] sm:text-sm">
                    {PROFILE.linkedinLabel} ↗
                  </p>
                </a>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card-hover rounded-xl p-5"
                >
                  <p className="text-sm text-[#4b5e53] sm:text-xs">Museum outreach</p>
                  <p className="mt-1.5 text-base font-semibold text-[#111c16] sm:text-sm">
                    {PROFILE.instagramHandle} ↗
                  </p>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
