export interface CareerGuideArticle {
  id: string;
  title: string;
  category: string;
  readingTime: string;
  summary: string;
  keyTakeaways: string[];
}

export interface OfficialSectorDirectory {
  name: string;
  scope: string;
  url: string;
  note: string;
}

export const HERITAGE_CAREER_GUIDES: CareerGuideArticle[] = [
  {
    id: "international-museum-applications",
    title: "Preparing Competitive Museum & Curatorial Applications Internationally",
    category: "Museums & Curatorial",
    readingTime: "6 min guide",
    summary:
      "How hiring committees evaluate collections documentation, exhibition delivery, accessibility planning, and cross-disciplinary research across European, UK, MEASA, and Indian institutions.",
    keyTakeaways: [
      "Quantify exhibition scale, object handling responsibilities, budget lines, and installation timelines.",
      "Highlight collections management software, cataloguing standards (Spectrum, CIDOC CRM), and preventive care awareness.",
      "Pair your CV with a focused Motivation or Cover Letter tailored to the institution's collections mandate.",
    ],
  },
  {
    id: "conferences-and-symposia",
    title: "Submitting Abstracts for International Conferences, Workshops & Symposia",
    category: "Conferences & Symposia",
    readingTime: "5 min guide",
    summary:
      "A global guide to preparing conference paper abstracts, poster pitches, travel bursary requests, and colloquium proposals for ICOM, IIC, ICOMOS, and university heritage meetings.",
    keyTakeaways: [
      "State your research question, primary object or site corpus, and clear museum or conservation takeaway inside 250–300 words.",
      "Apply early for student and early-career travel scholarships or conference fee waivers offered by organizing committees.",
      "Align keywords with the host theme (collections care, intangible heritage, participatory exhibitions, or digital documentation).",
    ],
  },
  {
    id: "conservation-portfolios",
    title: "Documenting Art, Manuscript & Archaeological Conservation Experience",
    category: "Conservation",
    readingTime: "5 min guide",
    summary:
      "Structuring examination notes, material investigations, treatment documentation, and preventive care metrics ethically without violating institutional confidentiality.",
    keyTakeaways: [
      "Clearly distinguish supervised conservation intern assistance from independent remedial treatment.",
      "Mention material groups explicitly (paintings, paper, palm-leaf/paper manuscripts, textiles, metals, ceramics, stone).",
      "Always seek institutional permission before publishing treatment photographs or condition reports.",
    ],
  },
  {
    id: "fellowships-and-sop",
    title: "Writing Statements of Purpose for Heritage Fellowships & Scholarships",
    category: "Fellowships & Research",
    readingTime: "6 min guide",
    summary:
      "Connecting MA/BA dissertation fieldwork, primary sources, and methodological clarity to host research institutes, university museums, and funded international fellowships.",
    keyTakeaways: [
      "Open with a sharp research question tied directly to the host collection or supervisor's remit.",
      "Demonstrate feasibility: archival access, language competence, and ethical community engagement.",
      "Use our Statement of Purpose and Academic CV builders to keep formatting clean and scannable.",
    ],
  },
];

export const OFFICIAL_SECTOR_BODIES: OfficialSectorDirectory[] = [
  {
    name: "International Council of Museums (ICOM)",
    scope: "Global Museum Standards, Committees & Resources",
    url: "https://icom.museum",
    note: "Official global museum network and professional ethics standards.",
  },
  {
    name: "International Institute for Conservation (IIC)",
    scope: "Conservation of Historic and Artistic Works",
    url: "https://www.iiconservation.org",
    note: "International conservation publications, training, and fellowships.",
  },
  {
    name: "ICOMOS",
    scope: "International Council on Monuments and Sites",
    url: "https://www.icomos.org",
    note: "Built heritage, archaeological site stewardship, and conservation charters.",
  },
  {
    name: "International Council on Archives (ICA)",
    scope: "Archives & Records Management Worldwide",
    url: "https://www.ica.org",
    note: "Archival standards, digital preservation networks, and bursaries.",
  },
  {
    name: "UNESCO World Heritage Centre",
    scope: "International Heritage Policy & Fellowships",
    url: "https://whc.unesco.org",
    note: "Global conventions, capacity-building, and heritage conservation briefs.",
  },
];
