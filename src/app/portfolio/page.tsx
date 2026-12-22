import type { Metadata } from "next";
import { ContactCopyAction } from "@/components/portfolio/ContactCopyAction";
import { CvDossierModal } from "@/components/portfolio/CvDossierModal";
import {
  type PortfolioNavSection,
  PortfolioScrollSpyNav,
} from "@/components/portfolio/PortfolioScrollSpyNav";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { getPortfolioMedia } from "@/lib/portfolio/media-repository";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Portfolio | Akhil Thattaruparambil Jayan" },
  description:
    "Museology portfolio of Akhil Thattaruparambil Jayan (Akhil T J): MA Museology, ICOM membership, PAMA research, ASSF and Deccan College conservation, Vazhachal Forest Museum, and exhibitions.",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.portfolio}`,
  },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}${ROUTES.portfolio}`,
    title: "Portfolio | Akhil Thattaruparambil Jayan",
    description:
      "Museology portfolio of Akhil Thattaruparambil Jayan (Akhil T J): MA Museology, ICOM membership, conservation fieldwork, Vazhachal Forest Museum, and exhibitions.",
    images: [
      {
        url: VERIFIED_PORTFOLIO.portraitImage,
        width: 800,
        height: 800,
        alt: "Portrait of Akhil Thattaruparambil Jayan",
      },
    ],
  },
};

const PORTFOLIO_SECTIONS: PortfolioNavSection[] = [
  { id: "biography", label: "Biography" },
  { id: "education", label: "Education and MA Museology" },
  { id: "icom", label: "ICOM membership" },
  { id: "experience", label: "Museum and conservation work" },
  { id: "assf-manuscripts", label: "ASSF manuscript conservation" },
  { id: "vazhachal", label: "Vazhachal Forest Museum" },
  { id: "exhibitions", label: "Exhibitions and outreach" },
  { id: "publications", label: "Publications and reports" },
  { id: "photography", label: "Photography" },
  { id: "skills", label: "Skills and languages" },
  { id: "cv-download", label: "Downloadable CV" },
  { id: "contact", label: "Contact" },
];

export default async function PortfolioPage() {
  const uploadedMedia = await getPortfolioMedia();
  const assfPhotos = uploadedMedia.filter((m) => m.section === "assf");
  const vazhachalPhotos = uploadedMedia.filter((m) => m.section === "vazhachal");
  const exhibitionPhotos = uploadedMedia.filter((m) => m.section === "exhibitions");
  const galleryPhotos = uploadedMedia.filter((m) => m.section === "photography");

  const heritageRoles = VERIFIED_PORTFOLIO.experience.filter(
    (item) => item.sector !== "technical_commercial"
  );
  const additionalRoles = VERIFIED_PORTFOLIO.experience.filter(
    (item) => item.sector === "technical_commercial"
  );

  const profilePageJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}${ROUTES.portfolio}`,
    name: `Portfolio | ${VERIFIED_PORTFOLIO.fullName}`,
    mainEntity: {
      "@id": `${SITE_URL}${ROUTES.portfolio}#person`,
    },
  }).replace(/</g, "\\u003c");

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: profilePageJsonLd }}
      />
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left Sticky Catalogue Index */}
        <aside className="lg:col-span-3">
          <PortfolioScrollSpyNav sections={PORTFOLIO_SECTIONS} />
        </aside>

        {/* Main Editorial Content */}
        <div className="colourful-card space-y-16 rounded-[20px] p-6 text-left sm:p-10 lg:col-span-9">
          {/* 01. Biography */}
          <section id="biography" tabIndex={-1}>
            <div className="max-w-[75ch]">
              <div className="page-title-box mb-6 flex flex-wrap items-center gap-4 rounded-[12px] border border-black/[0.08] p-4 shadow-xs">
                <img
                  src={VERIFIED_PORTFOLIO.portraitImage}
                  alt="Portrait of Akhil T J at an international museum conference"
                  width={84}
                  height={84}
                  fetchPriority="high"
                  className="h-20 w-20 shrink-0 rounded-[8px] border border-black/[0.08] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[var(--text-ink)]">
                    Museologist and heritage professional
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {VERIFIED_PORTFOLIO.location}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    27th International Council of Museums (ICOM) General Conference, Dubai, November 2025
                  </p>
                </div>
              </div>

              <h1 className="gallery-display text-[var(--text-ink)]">
                {VERIFIED_PORTFOLIO.fullName}
              </h1>
              <p className="mt-3 text-base font-medium text-[var(--accent-forest)]">
                Museologist and heritage professional
              </p>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {VERIFIED_PORTFOLIO.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="no-print mt-7 flex flex-wrap items-center gap-3">
                <CvDossierModal triggerLabel="Open and print or save CV" />
                <a
                  href="#contact"
                  className="rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-stone)] px-5 py-2.5 text-sm font-medium text-[var(--text-ink)] transition hover:border-[var(--text-muted)]"
                >
                  Contact
                </a>
              </div>
            </div>
          </section>

          {/* 02. Education */}
          <section
            id="education"
            tabIndex={-1}
            className="border-t border-[var(--border-stone)] pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Education and academic training
            </h2>

            <div className="mt-7 divide-y divide-[var(--border-stone)] border-y border-[var(--border-stone)]">
              {VERIFIED_PORTFOLIO.education.map((edu) => (
                <article key={edu.id} className="grid gap-4 py-6 sm:grid-cols-12">
                  <div className="sm:col-span-3">
                    <p className="text-xs font-medium text-[var(--accent-bronze)] tabular-nums">
                      {edu.period}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[var(--accent-forest)]">
                      {edu.gradeOrRank}
                    </p>
                  </div>
                  <div className="max-w-[70ch] sm:col-span-9">
                    <h3 className="font-editorial text-xl text-[var(--text-ink)]">{edu.degree}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-ink)]">
                      {edu.institution}, {edu.location}
                    </p>
                    <p className="mt-2.5 text-sm text-[var(--text-muted)]">
                      <strong className="text-[var(--text-ink)]">Dissertation:</strong>{" "}
                      {edu.thesisTitle}
                    </p>
                    <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
                      {edu.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 03. ICOM Membership */}
          <section
            id="icom"
            tabIndex={-1}
            className="border-t border-[var(--border-stone)] pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              ICOM membership and international representation
            </h2>

            <div className="mt-7 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[var(--border-stone)]">
              {VERIFIED_PORTFOLIO.memberships.map((m, idx) => (
                <article
                  key={m.id}
                  className={idx === 0 ? "md:pr-6" : idx === 1 ? "md:px-6" : "md:pl-6"}
                >
                  <p className="text-xs font-medium text-[var(--accent-bronze)] tabular-nums">
                    {m.period}
                  </p>
                  <h3 className="mt-2 font-editorial text-xl text-[var(--text-ink)]">{m.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-[var(--accent-forest)]">
                    {m.organisation}
                    {m.location ? `, ${m.location}` : ""}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {m.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 04. Experience */}
          <section
            id="experience"
            tabIndex={-1}
            className="border-t border-[var(--border-stone)] pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Museum, conservation and research experience
            </h2>

            <div className="mt-7 divide-y divide-[var(--border-stone)] border-y border-[var(--border-stone)]">
              {heritageRoles.map((exp) => (
                <article key={exp.id} className="grid gap-4 py-6 sm:grid-cols-12">
                  <div className="sm:col-span-3">
                    <p className="text-xs font-medium text-[var(--accent-bronze)] tabular-nums">
                      {exp.period}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{exp.location}</p>
                  </div>
                  <div className="max-w-[70ch] sm:col-span-9">
                    <h3 className="font-editorial text-xl text-[var(--text-ink)]">{exp.role}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-forest)]">
                      {exp.organisation}
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {exp.highlights.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-[var(--accent-bronze)]">
                Additional technical and professional roles
              </h3>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {additionalRoles.map((exp) => (
                  <article
                    key={exp.id}
                    className="border-b border-[var(--border-stone)] pb-4"
                  >
                    <div className="flex flex-wrap justify-between gap-1 text-sm font-semibold">
                      <span className="text-[var(--text-ink)]">{exp.role}</span>
                      <span className="text-xs font-normal text-[var(--text-muted)] tabular-nums">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[var(--accent-forest)]">
                      {exp.organisation}, {exp.location}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {exp.highlights[0]}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 05. ASSF Conservation Practice */}
          <section
            id="assf-manuscripts"
            tabIndex={-1}
            className="grok-rule pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Acharya Shanti Sagar Foundation (ASSF) art conservation
            </h2>

            <p className="mt-4 max-w-[75ch] text-sm leading-relaxed text-[var(--text-ink)]">
              <strong>Role:</strong>{" "}
              {VERIFIED_PORTFOLIO.assfManuscriptPlaceholder.verifiedRoleSummary}
            </p>
            <p className="mt-2 max-w-[75ch] text-sm leading-relaxed text-[var(--text-muted)]">
              {VERIFIED_PORTFOLIO.assfManuscriptPlaceholder.confirmationNote}
            </p>

            {assfPhotos.length > 0 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {assfPhotos.map((photo) => (
                  <figure
                    key={photo.id}
                    className="overflow-hidden rounded-[16px] border border-[var(--border-stone)] bg-[var(--bg-stone)]"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="p-3 text-xs text-[var(--text-muted)]">
                      <strong className="text-[var(--text-ink)]">{photo.title}</strong>
                      {photo.caption ? ` — ${photo.caption}` : ""}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <figure className="mt-5 overflow-hidden rounded-[16px] border border-amber-600/20 bg-amber-50/40">
                <img
                  src="/images/conservation-manuscripts-studio.jpg"
                  alt="Palm-leaf manuscripts arranged with mineral pigments, conservation brushes, and a magnifying glass"
                  width={960}
                  height={540}
                  loading="lazy"
                  className="aspect-[16/9] max-h-[280px] w-full object-cover"
                />
                <figcaption className="px-4 py-2 text-xs text-[var(--text-muted)]">
                  Artwork representing manuscript documentation and material conservation practice.
                </figcaption>
              </figure>
            )}
          </section>

          {/* 06. Vazhachal Forest Museum */}
          <section
            id="vazhachal"
            tabIndex={-1}
            className="rounded-[20px] border border-[var(--border-stone)] bg-[var(--bg-stone)] px-6 py-8 sm:px-10 sm:py-10"
          >
            <div className="border-b border-[var(--border-stone)] pb-4">
              <p className="text-xs font-semibold text-[var(--studio-accent)]">
                Institutional planning project
              </p>
              <h2 className="gallery-h2 mt-1 text-[var(--text-ink)]">Vazhachal Forest Museum</h2>
            </div>

            {vazhachalPhotos.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {vazhachalPhotos.map((photo) => (
                  <figure
                    key={photo.id}
                    className="overflow-hidden rounded-[16px] border border-[var(--border-stone)] bg-[var(--bg-surface)]"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="p-3 text-xs text-[var(--text-muted)]">
                      <strong className="text-[var(--text-ink)]">{photo.title}</strong>
                      {photo.caption ? ` — ${photo.caption}` : ""}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <figure className="mt-5">
                <div className="overflow-hidden rounded-[16px] border border-emerald-900/15">
                  <img
                    src="/images/hero-vazhachal-rainforest.jpg"
                    alt="Wooden walkway in a misty rainforest leading toward a waterfall"
                    width={960}
                    height={540}
                    loading="lazy"
                    className="aspect-[16/9] max-h-[300px] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--text-muted)]">
                  Artwork representing the Vazhachal Forest Museum planning proposal.
                </figcaption>
              </figure>
            )}

            {VERIFIED_PORTFOLIO.projects
              .filter((p) => p.id === "vazhachal-forest-museum")
              .map((project) => (
                <div key={project.id} className="mt-5 max-w-[75ch] space-y-3">
                  <p className="text-sm font-medium text-[var(--accent-forest)]">
                    {project.organisation}, {project.location} ({project.period})
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-ink)]">
                    {project.summary}
                  </p>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </section>

          {/* 07. Exhibition Projects & Outreach */}
          <section
            id="exhibitions"
            tabIndex={-1}
            className="grok-rule pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Exhibition projects, workshops and outreach
            </h2>

            {exhibitionPhotos.length > 0 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {exhibitionPhotos.map((photo) => (
                  <figure
                    key={photo.id}
                    className="overflow-hidden rounded-[16px] border border-black/[0.08] bg-white"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="p-3 text-xs text-slate-700">
                      <strong className="text-black">{photo.title}</strong>
                      {photo.location ? ` (${photo.location})` : ""}
                      {photo.caption ? ` — ${photo.caption}` : ""}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <figure className="mt-5">
                <div className="overflow-hidden rounded-[16px] border border-black/[0.08]">
                  <img
                    src="/images/heritage-museum-gallery.jpg"
                    alt="Museum gallery interior with arched passages and illuminated display cases"
                    width={960}
                    height={540}
                    loading="lazy"
                    className="aspect-[16/9] max-h-[260px] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--text-muted)]">
                  Exhibition gallery artwork representing museum planning and curation.
                </figcaption>
              </figure>
            )}

            <div className="mt-7 grid gap-8 md:grid-cols-2">
              {VERIFIED_PORTFOLIO.projects
                .filter((p) => p.id !== "vazhachal-forest-museum")
                .map((project) => (
                  <article
                    key={project.id}
                    className="border-b border-[var(--border-stone)] pb-6"
                  >
                    <p className="text-xs font-medium text-[var(--accent-bronze)] tabular-nums">
                      {project.period}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-xl text-[var(--text-ink)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--accent-forest)]">
                      {project.organisation}, {project.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.summary}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--text-muted)]">
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
            </div>
          </section>

          {/* 08. Publications & Reports */}
          <section
            id="publications"
            tabIndex={-1}
            className="grok-rule pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Publications, dissertations and institutional reports
            </h2>

            <div className="mt-7 divide-y divide-[var(--border-stone)] border-y border-[var(--border-stone)]">
              {VERIFIED_PORTFOLIO.publications.map((pub) => (
                <article key={pub.id} className="max-w-[75ch] py-5">
                  <span className="text-xs font-medium text-[var(--accent-bronze)] tabular-nums">
                    {pub.yearOrStatus}
                  </span>
                  <h3 className="mt-2 font-editorial text-xl text-[var(--text-ink)]">
                    {pub.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--accent-forest)]">
                    {pub.venueOrContext}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{pub.note}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 09. Photography */}
          <section
            id="photography"
            tabIndex={-1}
            className="grok-rule pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Photography and visual documentation
            </h2>

            <div className="mt-7 grid gap-8 sm:grid-cols-2">
              {VERIFIED_PORTFOLIO.photography
                .filter((item) => item.imageSrc)
                .map((item) => (
                  <article key={item.id}>
                    <img
                      src={item.imageSrc!}
                      alt={item.title}
                      width={520}
                      height={380}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-[16px] border border-black/[0.05] object-cover"
                    />
                    <div className="mt-3 border-b border-[var(--border-stone)] pb-3">
                      <h3 className="font-editorial text-lg text-[var(--text-ink)]">{item.title}</h3>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{item.location}</p>
                    </div>
                  </article>
                ))}

              {galleryPhotos.map((photo) => (
                <article key={photo.id}>
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    width={520}
                    height={380}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-[16px] border border-black/[0.05] object-cover"
                  />
                  <div className="mt-3 border-b border-[var(--border-stone)] pb-3">
                    <h3 className="font-editorial text-lg text-[var(--text-ink)]">{photo.title}</h3>
                    {photo.location ? (
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{photo.location}</p>
                    ) : null}
                    {photo.caption ? (
                      <p className="mt-1 text-xs text-slate-600">{photo.caption}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 10. Skills, Achievements & Languages */}
          <section
            id="skills"
            tabIndex={-1}
            className="border-t border-[var(--border-stone)] pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Skills, achievements and languages
            </h2>

            <div className="mt-6 border-l-2 border-[var(--accent-forest)] bg-[var(--bg-stone)] px-5 py-4">
              <h3 className="text-xs font-semibold text-[var(--accent-bronze)]">
                Achievements
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[var(--text-ink)]">
                {VERIFIED_PORTFOLIO.achievements.map((ach) => (
                  <li key={ach}>{ach}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {VERIFIED_PORTFOLIO.skills.map((group) => (
                <div key={group.id} className="border-b border-[var(--border-stone)] pb-4">
                  <h3 className="font-editorial text-lg text-[var(--text-ink)]">{group.label}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <h3 className="text-xs font-semibold text-[var(--accent-bronze)]">
                Languages (CEFR proficiency)
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {VERIFIED_PORTFOLIO.languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="border border-[var(--border-stone)] bg-[var(--bg-surface)] px-4 py-2 text-xs"
                  >
                    <strong className="text-[var(--text-ink)]">{lang.language}:</strong>{" "}
                    <span className="text-[var(--text-muted)]">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 11. Downloadable CV */}
          <section
            id="cv-download"
            tabIndex={-1}
            className="border-t border-[var(--border-stone)] pt-10"
          >
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Downloadable CV and printable profile
            </h2>

            <p className="mt-4 max-w-[75ch] text-sm leading-relaxed text-[var(--text-muted)]">
              Preview the complete curriculum vitae or print and save a clean PDF copy directly from
              your browser.
            </p>
            <div className="mt-4 max-w-[75ch] border-l-2 border-[var(--accent-bronze)] bg-[var(--accent-amber-bg)] px-5 py-3 text-xs text-[var(--text-ink)]">
              {VERIFIED_PORTFOLIO.downloadableCv.placeholderNote}
            </div>
            <div className="no-print mt-5">
              <CvDossierModal triggerLabel="Open and print or save CV as PDF" />
            </div>
          </section>

          {/* 12. Contact */}
          <section
            id="contact"
            tabIndex={-1}
            className="rounded-[12px] border border-[var(--border-stone)] bg-[var(--bg-stone)] px-6 py-8 sm:px-10 sm:py-10"
          >
            <div className="border-b border-[var(--border-stone)] pb-4">
              <h2 className="gallery-h2 text-[var(--text-ink)]">Contact</h2>
            </div>

            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">Direct email</p>
                <p className="mt-2 text-base font-medium text-[var(--text-ink)]">
                  <a href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`} className="underline">
                    {VERIFIED_PORTFOLIO.contact.email}
                  </a>
                </p>
                <div className="no-print mt-4 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                    className="heritage-accent-pill rounded-[10px] px-4 py-2 text-xs font-medium transition hover:opacity-90"
                  >
                    Send email
                  </a>
                  <ContactCopyAction
                    value={VERIFIED_PORTFOLIO.contact.email}
                    label="Copy email"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#6e6e6e]">Telephone and location</p>
                <p className="mt-2 text-base font-medium text-[var(--text-ink)] tabular-nums">
                  <a href={`tel:${VERIFIED_PORTFOLIO.contact.phone.replace(/\s+/g, "")}`}>
                    {VERIFIED_PORTFOLIO.contact.phone}
                  </a>
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  {VERIFIED_PORTFOLIO.location}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-6 border-t border-[var(--border-stone)] pt-5 text-sm font-medium">
              <a
                href={VERIFIED_PORTFOLIO.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-ink)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--accent-bronze)]"
              >
                LinkedIn profile for Akhil T J
              </a>
              <a
                href={VERIFIED_PORTFOLIO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-ink)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--accent-bronze)]"
              >
                Instagram account {VERIFIED_PORTFOLIO.contact.instagramHandle}
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
