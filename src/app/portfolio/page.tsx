import type { Metadata } from "next";
import {
  Award,
  BookOpen,
  Briefcase,
  Camera,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { ContactCopyAction } from "@/components/portfolio/ContactCopyAction";
import { CvDossierModal } from "@/components/portfolio/CvDossierModal";
import {
  type PortfolioNavSection,
  PortfolioScrollSpyNav,
} from "@/components/portfolio/PortfolioScrollSpyNav";
import { VerificationBadge } from "@/components/portfolio/VerificationBadge";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";

export const metadata: Metadata = {
  title: "Portfolio — Akhil Thattaruparambil Jayan",
  description:
    "Verified museology portfolio of Akhil Thattaruparambil Jayan: MA Museology, ICOM membership, PAMA research, ASSF & Deccan College conservation, Vazhachal Forest Museum, and exhibitions.",
};

const PORTFOLIO_SECTIONS: PortfolioNavSection[] = [
  { id: "biography", label: "Biography" },
  { id: "education", label: "Education & MA Museology" },
  { id: "icom", label: "ICOM Membership" },
  { id: "experience", label: "Museum & Conservation Work" },
  { id: "assf-manuscripts", label: "ASSF Manuscript Conservation" },
  { id: "vazhachal", label: "Vazhachal Museum Project" },
  { id: "exhibitions", label: "Exhibitions & Outreach" },
  { id: "publications", label: "Publications & Reports" },
  { id: "photography", label: "Photography" },
  { id: "skills", label: "Skills & Languages" },
  { id: "cv-download", label: "Downloadable CV" },
  { id: "contact", label: "Contact" },
];

export default function PortfolioPage() {
  const heritageRoles = VERIFIED_PORTFOLIO.experience.filter(
    (item) => item.sector !== "technical_commercial"
  );
  const additionalRoles = VERIFIED_PORTFOLIO.experience.filter(
    (item) => item.sector === "technical_commercial"
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Sticky Scrollspy Index */}
        <aside className="lg:col-span-3">
          <PortfolioScrollSpyNav sections={PORTFOLIO_SECTIONS} />
        </aside>

        {/* Main Curatorial Monograph */}
        <div className="space-y-12 lg:col-span-9">
          {/* 1. Biography & Portrait */}
          <section
            id="biography"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="grid gap-8 md:grid-cols-12 md:items-start">
              <div className="md:col-span-4">
                <figure className="overflow-hidden rounded-lg border border-[var(--border-stone)] bg-[var(--bg-stone)]">
                  <img
                    src={VERIFIED_PORTFOLIO.portraitImage}
                    alt={VERIFIED_PORTFOLIO.fullName}
                    width={520}
                    height={520}
                    fetchPriority="high"
                    className="aspect-square w-full object-cover"
                  />
                  <figcaption className="border-t border-[var(--border-stone)] bg-[var(--bg-ivory)] px-3 py-2 text-xs text-[var(--text-muted)]">
                    27th ICOM General Conference, Dubai · Nov 2025
                  </figcaption>
                </figure>
              </div>

              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  <VerificationBadge status="verified" />
                  <span className="font-mono-meta text-xs text-[var(--accent-bronze)]">
                    {VERIFIED_PORTFOLIO.location}
                  </span>
                </div>
                <h1 className="editorial-h1 mt-3 font-bold text-[var(--text-ink)]">
                  {VERIFIED_PORTFOLIO.fullName}
                </h1>
                <p className="mt-2 text-sm font-semibold text-[var(--accent-forest)]">
                  {VERIFIED_PORTFOLIO.headline}
                </p>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {VERIFIED_PORTFOLIO.biography.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="no-print mt-6 flex flex-wrap items-center gap-3">
                  <CvDossierModal triggerLabel="Inspect & Print CV Dossier" />
                  <a
                    href="#contact"
                    className="rounded-md border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
                  >
                    Professional Contact
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Education & MA Museology */}
          <section
            id="education"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
                <h2 className="editorial-h2 font-bold">Education &amp; Academic Training</h2>
              </div>
              <VerificationBadge status="verified" />
            </div>

            <div className="mt-6 space-y-6">
              {VERIFIED_PORTFOLIO.education.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)]/60 p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono-meta text-xs font-semibold text-[var(--accent-bronze)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--text-ink)]">
                    {edu.institution} · {edu.location}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[var(--accent-forest)]">
                    {edu.gradeOrRank}
                  </p>
                  <p className="mt-3 text-sm text-[var(--text-muted)]">
                    <strong className="text-[var(--text-ink)]">Research / Dissertation:</strong>{" "}
                    {edu.thesisTitle}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
                    {edu.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* 3. ICOM Membership */}
          <section
            id="icom"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <div className="flex items-center gap-2.5">
                <Globe size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
                <h2 className="editorial-h2 font-bold">
                  ICOM Membership &amp; International Representation
                </h2>
              </div>
              <VerificationBadge status="verified" />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {VERIFIED_PORTFOLIO.memberships.map((m) => (
                <article
                  key={m.id}
                  className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)]/50 p-5"
                >
                  <p className="font-mono-meta text-xs text-[var(--accent-bronze)]">{m.period}</p>
                  <h3 className="font-editorial mt-2 text-lg font-bold text-[var(--text-ink)]">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[var(--accent-forest)]">
                    {m.organisation}
                    {m.location ? ` · ${m.location}` : ""}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {m.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 4. Museum, Archaeological & Conservation Experience (incl. Deccan College) */}
          <section
            id="experience"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <div className="flex items-center gap-2.5">
                <Briefcase size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
                <h2 className="editorial-h2 font-bold">
                  Museum, Conservation &amp; Research Experience
                </h2>
              </div>
              <VerificationBadge status="verified" />
            </div>

            <div className="mt-6 space-y-5">
              {heritageRoles.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-lg border border-[var(--border-stone)] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
                      {exp.role}
                    </h3>
                    <span className="font-mono-meta text-xs font-semibold text-[var(--accent-bronze)]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--accent-forest)]">
                    {exp.organisation} · {exp.location}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {exp.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--border-stone)] pt-6">
              <h3 className="text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
                Additional Verified Professional &amp; Technical Experience
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {additionalRoles.map((exp) => (
                  <article
                    key={exp.id}
                    className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)]/40 p-4"
                  >
                    <div className="flex flex-wrap justify-between gap-1 text-sm font-semibold">
                      <span>{exp.role}</span>
                      <span className="font-mono-meta text-xs text-[var(--text-muted)]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[var(--accent-forest)]">
                      {exp.organisation} · {exp.location}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {exp.highlights[0]}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 5. ASSF Manuscript Conservation */}
          <section
            id="assf-manuscripts"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldAlert size={20} className="text-[var(--accent-bronze)]" aria-hidden="true" />
                <h2 className="editorial-h2 font-bold">ASSF Manuscript &amp; Art Conservation</h2>
              </div>
              <VerificationBadge
                status={VERIFIED_PORTFOLIO.assfManuscriptPlaceholder.verificationStatus}
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-ink)]">
              <strong>Verified Role:</strong>{" "}
              {VERIFIED_PORTFOLIO.assfManuscriptPlaceholder.verifiedRoleSummary}
            </p>
            <div className="mt-4 rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] p-4 text-sm text-[var(--text-ink)]">
              {VERIFIED_PORTFOLIO.assfManuscriptPlaceholder.confirmationNote}
            </div>
          </section>

          {/* 6. Vazhachal Forest Museum Project */}
          <section
            id="vazhachal"
            tabIndex={-1}
            className="rounded-xl border border-[var(--accent-forest)]/30 bg-[var(--bg-stone)]/70 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <div>
                <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
                  Flagship Institutional Planning Project
                </p>
                <h2 className="editorial-h2 mt-1 font-bold">
                  Vazhachal Forest Museum &amp; Interpretation Centre
                </h2>
              </div>
              <VerificationBadge status="verified" />
            </div>

            {VERIFIED_PORTFOLIO.projects
              .filter((p) => p.id === "vazhachal-forest-museum")
              .map((project) => (
                <div key={project.id} className="mt-5 space-y-3">
                  <p className="text-sm font-semibold text-[var(--accent-forest)]">
                    {project.organisation} · {project.location} · {project.period}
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

          {/* 7. Exhibition Projects & Digital Outreach */}
          <section
            id="exhibitions"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
                <h2 className="editorial-h2 font-bold">
                  Exhibition Projects, Workshops &amp; Outreach
                </h2>
              </div>
              <VerificationBadge status="verified" />
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {VERIFIED_PORTFOLIO.projects
                .filter((p) => p.id !== "vazhachal-forest-museum")
                .map((project) => (
                  <article
                    key={project.id}
                    className="rounded-lg border border-[var(--border-stone)] p-5"
                  >
                    <p className="font-mono-meta text-xs text-[var(--accent-bronze)]">
                      {project.period}
                    </p>
                    <h3 className="font-editorial mt-1.5 text-lg font-bold text-[var(--text-ink)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--accent-forest)]">
                      {project.organisation} · {project.location}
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

          {/* 8. Publications & Reports */}
          <section
            id="publications"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border-stone)] pb-4">
              <BookOpen size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h2 className="editorial-h2 font-bold">
                Publications, Dissertations &amp; Institutional Reports
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              {VERIFIED_PORTFOLIO.publications.map((pub) => (
                <article
                  key={pub.id}
                  className={
                    pub.verificationStatus === "verified"
                      ? "rounded-lg border border-[var(--border-stone)] p-5"
                      : "rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] p-5"
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-meta text-xs text-[var(--accent-bronze)]">
                      {pub.yearOrStatus}
                    </span>
                    <VerificationBadge status={pub.verificationStatus} />
                  </div>
                  <h3 className="font-editorial mt-2 text-lg font-bold text-[var(--text-ink)]">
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

          {/* 9. Photography */}
          <section
            id="photography"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border-stone)] pb-4">
              <Camera size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h2 className="editorial-h2 font-bold">Photography &amp; Visual Documentation</h2>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {VERIFIED_PORTFOLIO.photography.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)]/50"
                >
                  {item.imageSrc ? (
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      width={520}
                      height={380}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center border-b border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] p-6 text-center">
                      <p className="text-xs leading-relaxed text-[var(--text-ink)]">
                        {item.subject}
                      </p>
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-editorial text-base font-bold">{item.title}</h3>
                      <VerificationBadge status={item.verificationStatus} />
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{item.location}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 10. Skills, Achievements & Languages */}
          <section
            id="skills"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <div className="flex items-center gap-2.5">
                <Award size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
                <h2 className="editorial-h2 font-bold">
                  Skills, Achievements &amp; Languages
                </h2>
              </div>
              <VerificationBadge status="verified" />
            </div>

            <div className="mt-6 rounded-lg border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 p-5">
              <h3 className="text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
                Verified Achievements
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--text-ink)]">
                {VERIFIED_PORTFOLIO.achievements.map((ach) => (
                  <li key={ach}>{ach}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {VERIFIED_PORTFOLIO.skills.map((group) => (
                <div
                  key={group.id}
                  className="rounded-lg border border-[var(--border-stone)] p-4"
                >
                  <h3 className="font-editorial text-base font-bold text-[var(--accent-forest)]">
                    {group.label}
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
                Languages (CEFR Proficiency)
              </h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {VERIFIED_PORTFOLIO.languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="rounded-md border border-[var(--border-stone)] bg-[var(--bg-ivory)] px-3.5 py-2 text-xs"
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
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <div className="flex items-center gap-2.5">
                <FileText size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
                <h2 className="editorial-h2 font-bold">Downloadable CV &amp; Printable Dossier</h2>
              </div>
              <VerificationBadge status={VERIFIED_PORTFOLIO.downloadableCv.verificationStatus} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              Preview the complete verified dossier or print/save a clean archival PDF directly from
              your browser.
            </p>
            <div className="mt-4 rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] p-4 text-xs text-[var(--text-ink)]">
              {VERIFIED_PORTFOLIO.downloadableCv.placeholderNote}
            </div>
            <div className="no-print mt-5">
              <CvDossierModal triggerLabel="Open & Print / Save CV as PDF" />
            </div>
          </section>

          {/* 12. Professional Contact */}
          <section
            id="contact"
            tabIndex={-1}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/70 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <h2 className="editorial-h2 font-bold">Professional Contact</h2>
              <VerificationBadge status="verified" />
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-bronze)] uppercase">
                  <Mail size={15} aria-hidden="true" />
                  <span>Direct Email</span>
                </div>
                <p className="mt-2 font-mono-meta text-sm font-semibold text-[var(--text-ink)]">
                  {VERIFIED_PORTFOLIO.contact.email}
                </p>
                <div className="no-print mt-3 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                    className="rounded-md bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
                  >
                    Send Email
                  </a>
                  <ContactCopyAction
                    value={VERIFIED_PORTFOLIO.contact.email}
                    label="Copy Email"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-bronze)] uppercase">
                  <Phone size={15} aria-hidden="true" />
                  <span>Telephone &amp; Location</span>
                </div>
                <p className="mt-2 font-mono-meta text-sm font-semibold text-[var(--text-ink)]">
                  <a href={`tel:${VERIFIED_PORTFOLIO.contact.phone.replace(/\s+/g, "")}`}>
                    {VERIFIED_PORTFOLIO.contact.phone}
                  </a>
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <MapPin size={13} aria-hidden="true" />
                  <span>{VERIFIED_PORTFOLIO.location}</span>
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
              <a
                href={VERIFIED_PORTFOLIO.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-forest)] underline decoration-[var(--accent-bronze)] underline-offset-4"
              >
                LinkedIn · akhiltjmuseologist
              </a>
              <a
                href={VERIFIED_PORTFOLIO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-forest)] underline decoration-[var(--accent-bronze)] underline-offset-4"
              >
                Instagram · {VERIFIED_PORTFOLIO.contact.instagramHandle}
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
