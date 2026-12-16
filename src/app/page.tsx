import Link from "next/link";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

interface ShowcaseCard {
  title: string;
  subtitle: string;
  href: string;
  surfaceClass: string;
  imageSrc?: string;
}

const SELECTED_WORK_CARDS: ShowcaseCard[] = [
  {
    title: "Vazhachal Forest Museum",
    subtitle: "20-chapter museum planning DPR",
    href: `${ROUTES.portfolio}#vazhachal`,
    surfaceClass: "bg-[#181918]",
  },
  {
    title: "27th ICOM General Conference",
    subtitle: "Dubai 2025 conference dossier",
    href: `${ROUTES.portfolio}#icom`,
    surfaceClass: "bg-[#111111]",
    imageSrc: VERIFIED_PORTFOLIO.portraitImage,
  },
  {
    title: "Uṭuppum Uṭalum",
    subtitle: "PAMA cultural heritage exhibition",
    href: `${ROUTES.portfolio}#exhibitions`,
    surfaceClass: "bg-[#232422]",
  },
  {
    title: "ASSF & Deccan College",
    subtitle: "Manuscript & archaeological conservation",
    href: `${ROUTES.portfolio}#assf-manuscripts`,
    surfaceClass: "bg-[#1e2022]",
  },
  {
    title: "Heritage Notifications",
    subtitle: "Open global vacancies & FSJ/BFD calls",
    href: ROUTES.jobs,
    surfaceClass: "bg-[#141414]",
  },
  {
    title: "CV & Letter Builders",
    subtitle: "Academic, museum & European templates",
    href: ROUTES.cvBuilder,
    surfaceClass: "bg-[#2a2b2c]",
  },
];

const FOCUS_AREAS = [
  { label: "Museum planning", href: `${ROUTES.portfolio}#vazhachal` },
  { label: "Conservation", href: `${ROUTES.portfolio}#experience` },
  { label: "Exhibitions", href: `${ROUTES.portfolio}#exhibitions` },
  { label: "Job notifications", href: ROUTES.jobs },
  { label: "CV & Letter tools", href: ROUTES.cvBuilder },
];

export default function HomePage() {
  return (
    <main className="bg-white text-black">
      {/* 1. Asymmetric High-Negative-Space Hero (Matches Mobile order swap & low desktop statement) */}
      <section className="mx-auto flex max-w-[1440px] flex-col justify-between px-5 pt-6 pb-14 lg:min-h-[calc(100dvh-76px)] lg:pb-32">
        {/* Top-Right Studio Media Frame (Appears second on mobile via order) */}
        <div className="order-2 mt-8 flex justify-end lg:order-1 lg:mt-0">
          <div className="relative h-[340px] w-full overflow-hidden rounded-[10px] border border-black/[0.05] bg-[#f5f5f5] sm:h-[401px] sm:w-[339px]">
            <img
              src={VERIFIED_PORTFOLIO.portraitImage}
              alt="Akhil Thattaruparambil Jayan attending the 27th ICOM General Conference in Dubai"
              width={339}
              height={401}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Bottom Tight-Tracked Mixed-Tone Editorial Statement (Appears first on mobile) */}
        <div className="order-1 pt-8 lg:order-2 lg:pt-12">
          <h1 className="studio-statement max-w-[1225px] text-black">
            Akhil is a museologist &amp; heritage advisor based in Kerala, advancing exhibition
            research, manuscript care, and international museum careers.{" "}
            <span className="text-[#6e6e6e]">
              Affiliated with ICOM, PAMA Institute, Deccan College, and ASSF.
            </span>
          </h1>
        </div>
      </section>

      {/* 2. Selected Work (Tight 10px 3x2 Showcase Grid) */}
      <section className="mx-auto max-w-[1440px] px-5 pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="gallery-h2 text-black">Selected work</h2>
          <Link
            href={ROUTES.portfolio}
            className="text-[18px] font-semibold tracking-[-0.05em] text-black/50 no-underline transition hover:text-black"
          >
            See all
          </Link>
        </div>

        <div className="mt-5 grid gap-[10px] sm:grid-cols-2 lg:grid-cols-3">
          {SELECTED_WORK_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group relative block aspect-[0.76] overflow-hidden rounded-[10px] border border-black/[0.05] no-underline ${card.surfaceClass}`}
            >
              {card.imageSrc ? (
                <img
                  src={card.imageSrc}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div
                  className="h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_60%)]"
                  aria-hidden="true"
                />
              )}

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute right-5 bottom-5 left-5">
                <h3 className="text-[16px] leading-[1.3] font-medium tracking-normal text-white">
                  {card.title}
                </h3>
                <p className="mt-0.5 text-[14px] leading-[1.3] font-medium tracking-normal text-white/60">
                  {card.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Asymmetric 50/50 Focus Areas Split */}
      <section className="mx-auto max-w-[1440px] px-5 pt-20 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="gallery-h2 text-black">Focus areas</h2>
          </div>

          <ul className="space-y-2.5">
            {FOCUS_AREAS.map((area) => (
              <li key={area.label}>
                <Link
                  href={area.href}
                  className="studio-statement block text-black no-underline transition hover:text-black/60"
                >
                  {area.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
