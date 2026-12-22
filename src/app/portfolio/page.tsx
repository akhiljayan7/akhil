import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PrintCvButton } from "@/components/PrintCvButton";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Portfolio & CV",
  description:
    "Full museology and heritage curriculum vitae of Akhil Thattaruparambil Jayan: education, PAMA Institute, Acharya Shanti Sagar Foundation, Deccan College, Vazhachal Forest Museum DPR, exhibitions and skills.",
  alternates: {
    canonical: "https://akhiltj.in/portfolio",
  },
};

const SECTION_LINKS = [
  { href: "#biography", label: "Biography" },
  { href: "#experience", label: "Heritage experience" },
  { href: "#projects", label: "Projects & exhibitions" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#memberships", label: "Memberships & conferences" },
  { href: "#languages", label: "Languages" },
  { href: "#additional-experience", label: "Additional experience" },
] as const;

export default function PortfolioPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      {/* Page Hero */}
      <header className="studio-card rounded-2xl p-6 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#09090b] sm:h-28 sm:w-28">
              <Image
                src={PROFILE.portraitImage}
                alt={`Portrait of ${PROFILE.fullName}`}
                fill
                unoptimized
                sizes="(max-width: 640px) 96px, 112px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#d2ff00]">
                Curriculum Vitae · {PROFILE.location}
              </p>
              <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                {PROFILE.fullName}
              </h1>
              <p className="mt-1 text-sm text-[#a1a1aa] sm:text-base">
                {PROFILE.headline} · ICOM Individual Member
              </p>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            <PrintCvButton />
            <Link
              href="/jobs"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
            >
              Heritage jobs
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-sm text-[#d4d4d8]">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[#d2ff00]">
            {PROFILE.email}
          </a>
          <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="hover:text-[#d2ff00]">
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d2ff00]"
          >
            {PROFILE.linkedinLabel} ↗
          </a>
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d2ff00]"
          >
            {PROFILE.instagramHandle} ↗
          </a>
        </div>
      </header>

      {/* Responsive Grid with Sticky Desktop Index */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="no-print lg:col-span-3">
          <nav
            aria-label="Portfolio sections"
            className="studio-card sticky top-20 rounded-2xl p-4"
          >
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-[#a1a1aa]">
              Contents
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5 lg:flex-col">
              {SECTION_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block rounded-lg px-2.5 py-2 text-sm text-[#d4d4d8] transition-colors hover:bg-white/[0.06] hover:text-[#d2ff00]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="space-y-12 lg:col-span-9">
          {/* Biography */}
          <section id="biography" className="studio-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Biography
            </h2>
            <p className="mt-3 max-w-[72ch] text-base leading-relaxed text-[#d4d4d8]">
              {PROFILE.summary}
            </p>
          </section>

          {/* Heritage experience */}
          <section id="experience" className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Heritage &amp; Museum Experience
            </h2>
            <div className="space-y-4">
              {PROFILE.heritageExperience.map((item) => (
                <article
                  key={`${item.organisation}-${item.role}`}
                  className="studio-card rounded-2xl p-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold text-white">{item.role}</h3>
                    <span className="text-xs font-medium text-[#d2ff00]">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#a1a1aa]">
                    {item.organisation} · {item.location}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#d4d4d8]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Projects & exhibitions */}
          <section id="projects" className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Projects, Exhibitions &amp; Outreach
            </h2>
            <div className="space-y-4">
              {PROFILE.projects.map((project) => (
                <article
                  key={project.id}
                  id={project.id}
                  className="studio-card rounded-2xl p-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold text-white">{project.title}</h3>
                    <span className="text-xs font-medium text-[#d2ff00]">
                      {project.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#a1a1aa]">{project.organisation}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#d4d4d8]">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Education */}
          <section id="education" className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Education
            </h2>
            <div className="space-y-4">
              {PROFILE.education.map((edu) => (
                <article key={edu.degree} className="studio-card rounded-2xl p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold text-white">{edu.degree}</h3>
                    <span className="text-xs font-medium text-[#d2ff00]">{edu.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#a1a1aa]">{edu.institution}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#d4d4d8]">
                    {edu.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-white">Skills</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.skills.map((skill) => (
                <article key={skill.group} className="studio-card rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-[#d2ff00]">{skill.group}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#d4d4d8]">
                    {skill.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Memberships & conferences */}
          <section id="memberships" className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Memberships, Conferences &amp; Volunteering
            </h2>
            <div className="space-y-4">
              {PROFILE.memberships.map((item) => (
                <article key={item.title} className="studio-card rounded-2xl p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <span className="text-xs font-medium text-[#d2ff00]">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#a1a1aa]">{item.organisation}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#d4d4d8]">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Languages */}
          <section id="languages" className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-white">Languages</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PROFILE.languages.map((lang) => (
                <div key={lang.name} className="studio-card rounded-xl p-4">
                  <p className="text-sm font-semibold text-white">{lang.name}</p>
                  <p className="mt-1 text-xs text-[#a1a1aa]">{lang.level}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Additional experience */}
          <section id="additional-experience" className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Additional Work Experience
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.additionalExperience.map((item) => (
                <article
                  key={`${item.organisation}-${item.period}`}
                  className="studio-card rounded-2xl p-5"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-[#d2ff00]">
                      {item.period}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-white">
                      {item.role}
                    </h3>
                    <p className="text-xs text-[#a1a1aa]">
                      {item.organisation} · {item.location}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#d4d4d8]">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
