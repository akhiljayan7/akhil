import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PrintCvButton } from "@/components/PrintCvButton";
import { PROFILE } from "@/data/profile";
import { getPortfolioMedia } from "@/lib/portfolio/media-repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio & CV — Museologist, Conservation & Heritage Research",
  description:
    "Full CV and museology portfolio of AKHIL T J (Akhil Thattaruparambil Jayan): MA Museology, PAMA Institute, ASSF conservation, Deccan College, and Vazhachal DPR.",
  keywords: [
    "AKHIL T J Portfolio",
    "Akhil T J Portfolio",
    "Akhil Thattaruparambil Jayan CV",
    "MA Museology Sree Sankaracharya University of Sanskrit",
    "Vazhachal Forest Museum DPR",
    "Acharya Shanti Sagar Foundation Conservation",
    "Deccan College Archaeology Museum Intern",
    "PAMA Institute Research Associate",
    "ICOM Individual Member India",
  ],
  alternates: {
    canonical: "https://akhiltj.in/portfolio",
  },
  openGraph: {
    type: "profile",
    url: "https://akhiltj.in/portfolio",
    title: "Portfolio & CV | Akhil Thattaruparambil Jayan",
    description:
      "Verified education, museum exhibitions, art conservation, and archaeological fieldwork dossier of AKHIL T J.",
    images: [{ url: PROFILE.portraitImage, width: 800, height: 800, alt: PROFILE.fullName }],
  },
};

const BASE_SECTION_LINKS = [
  { href: "#biography", label: "Biography" },
  { href: "#experience", label: "Heritage experience" },
  { href: "#projects", label: "Projects & exhibitions" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#memberships", label: "Memberships & conferences" },
  { href: "#languages", label: "Languages" },
  { href: "#additional-experience", label: "Additional experience" },
] as const;

export default async function PortfolioPage() {
  const mediaItems = await getPortfolioMedia();
  const sectionLinks =
    mediaItems.length > 0
      ? [
          ...BASE_SECTION_LINKS.slice(0, 3),
          { href: "#gallery", label: "Photography & visuals" },
          ...BASE_SECTION_LINKS.slice(3),
        ]
      : BASE_SECTION_LINKS;

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: "https://akhiltj.in/portfolio",
        name: `Portfolio & CV — ${PROFILE.fullName}`,
        mainEntity: { "@id": "https://akhiltj.in/#person" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://akhiltj.in" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Portfolio",
            item: "https://akhiltj.in/portfolio",
          },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(portfolioSchema).replace(/</g, "\\u003c"),
        }}
      />
      {/* Page Hero */}
      <header className="studio-card rounded-2xl p-6 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#09090b] sm:rounded-xl">
              <Image
                src={PROFILE.portraitImage}
                alt={`Portrait of ${PROFILE.fullName}`}
                fill
                unoptimized
                sizes="112px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#facc15] sm:text-xs">
                Curriculum Vitae · {PROFILE.location}
              </p>
              <h1 className="mt-1.5 text-[2rem] leading-tight font-semibold tracking-tight text-white sm:text-4xl">
                {PROFILE.fullName}
              </h1>
              <p className="mt-1.5 text-base text-[#a1a1aa] sm:mt-1">
                {PROFILE.headline} · ICOM Individual Member
              </p>
            </div>
          </div>

          <div className="no-print flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <PrintCvButton />
            <Link
              href="/jobs"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-base font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:min-h-11 sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Heritage jobs
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/10 pt-5 text-base text-[#d4d4d8] sm:gap-y-2 sm:text-sm">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[#facc15]">
            {PROFILE.email}
          </a>
          <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="hover:text-[#facc15]">
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#facc15]"
          >
            {PROFILE.linkedinLabel} ↗
          </a>
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#facc15]"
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
              {sectionLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block rounded-lg px-2.5 py-2 text-sm text-[#d4d4d8] transition-colors hover:bg-white/[0.06] hover:text-[#facc15]"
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
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">
              Biography
            </h2>
            <p className="mt-3 max-w-[72ch] text-lg leading-relaxed text-[#d4d4d8] sm:text-base">
              {PROFILE.summary}
            </p>
          </section>

          {/* Heritage experience */}
          <section id="experience" className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">
              Heritage &amp; Museum Experience
            </h2>
            <div className="space-y-4">
              {PROFILE.heritageExperience.map((item) => (
                <article
                  key={`${item.organisation}-${item.role}`}
                  className="studio-card rounded-2xl p-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-semibold text-white sm:text-base">{item.role}</h3>
                    <span className="text-sm font-medium text-[#facc15] sm:text-xs">{item.period}</span>
                  </div>
                  <p className="mt-1 text-base text-[#a1a1aa] sm:text-sm">
                    {item.organisation} · {item.location}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#d4d4d8] sm:text-sm">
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
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">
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
                    <h3 className="text-lg font-semibold text-white sm:text-base">{project.title}</h3>
                    <span className="text-sm font-medium text-[#facc15] sm:text-xs">
                      {project.period}
                    </span>
                  </div>
                  <p className="mt-1 text-base text-[#a1a1aa] sm:text-sm">{project.organisation}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#d4d4d8] sm:text-sm">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Photography & documentation gallery */}
          {mediaItems.length > 0 && (
            <section id="gallery" className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">
                Photography &amp; Visual Documentation
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {mediaItems.map((item) => (
                  <article key={item.id} className="studio-card overflow-hidden rounded-2xl">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-56 w-full object-cover"
                    />
                    <div className="p-5">
                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      {item.location && (
                        <p className="mt-0.5 text-xs text-[#facc15]">{item.location}</p>
                      )}
                      {item.caption && (
                        <p className="mt-2 text-sm leading-relaxed text-[#d4d4d8]">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          <section id="education" className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">
              Education
            </h2>
            <div className="space-y-4">
              {PROFILE.education.map((edu) => (
                <article key={edu.degree} className="studio-card rounded-2xl p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-semibold text-white sm:text-base">{edu.degree}</h3>
                    <span className="text-sm font-medium text-[#facc15] sm:text-xs">{edu.period}</span>
                  </div>
                  <p className="mt-1 text-base text-[#a1a1aa] sm:text-sm">{edu.institution}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#d4d4d8] sm:text-sm">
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
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">Skills</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.skills.map((skill) => (
                <article key={skill.group} className="studio-card rounded-2xl p-5">
                  <h3 className="text-base font-semibold text-[#facc15] sm:text-sm">{skill.group}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#d4d4d8] sm:text-sm">
                    {skill.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Memberships & conferences */}
          <section id="memberships" className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">
              Memberships, Conferences &amp; Volunteering
            </h2>
            <div className="space-y-4">
              {PROFILE.memberships.map((item) => (
                <article key={item.title} className="studio-card rounded-2xl p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-semibold text-white sm:text-base">{item.title}</h3>
                    <span className="text-sm font-medium text-[#facc15] sm:text-xs">{item.period}</span>
                  </div>
                  <p className="mt-1 text-base text-[#a1a1aa] sm:text-sm">{item.organisation}</p>
                  <p className="mt-3 text-base leading-relaxed text-[#d4d4d8] sm:text-sm">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Languages */}
          <section id="languages" className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">Languages</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PROFILE.languages.map((lang) => (
                <div key={lang.name} className="studio-card rounded-xl p-4">
                  <p className="text-base font-semibold text-white sm:text-sm">{lang.name}</p>
                  <p className="mt-1 text-sm text-[#a1a1aa] sm:text-xs">{lang.level}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Additional experience */}
          <section id="additional-experience" className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-xl">
              Additional Work Experience
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.additionalExperience.map((item) => (
                <article
                  key={`${item.organisation}-${item.period}`}
                  className="studio-card rounded-2xl p-5"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-[#facc15] sm:text-xs">
                      {item.period}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-white sm:text-sm">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[#a1a1aa] sm:text-xs">
                      {item.organisation} · {item.location}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#d4d4d8] sm:text-xs">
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
