export interface HeritageJobBoard {
  id: string;
  name: string;
  organisation: string;
  region: "International" | "India" | "Europe & UK";
  sector: "Museums" | "Conservation" | "Archaeology" | "Archives & UN";
  description: string;
  url: string;
}

export const HERITAGE_JOB_BOARDS: HeritageJobBoard[] = [
  {
    id: "icom-jobs",
    name: "ICOM Museum Jobs & Opportunities",
    organisation: "International Council of Museums (ICOM)",
    region: "International",
    sector: "Museums",
    description:
      "Official ICOM network calls for museum directors, curators, registrars, educators, and fellowships.",
    url: "https://icom.museum/en/about-us/jobs/",
  },
  {
    id: "iic-jobs",
    name: "IIC Conservation Careers & Notices",
    organisation: "International Institute for Conservation",
    region: "International",
    sector: "Conservation",
    description:
      "Global postings for paintings, paper, manuscript, textile, and objects conservators and fellows.",
    url: "https://www.iiconservation.org/jobs",
  },
  {
    id: "iccrom-opportunities",
    name: "ICCROM Fellowships, Internships & Vacancies",
    organisation: "ICCROM (Rome)",
    region: "International",
    sector: "Conservation",
    description:
      "International cultural heritage preservation fellowships, training courses, and institutional vacancies.",
    url: "https://www.iccrom.org/about/careers",
  },
  {
    id: "unesco-careers",
    name: "UNESCO Culture & World Heritage Careers",
    organisation: "UNESCO",
    region: "International",
    sector: "Archives & UN",
    description:
      "World Heritage Centre programme specialists, project officers, consultants, and youth fellowships.",
    url: "https://careers.unesco.org",
  },
  {
    id: "icomos-calls",
    name: "ICOMOS Heritage & Site Stewardship Calls",
    organisation: "International Council on Monuments and Sites",
    region: "International",
    sector: "Archaeology",
    description:
      "Built heritage, conservation architecture, and international scientific committee opportunities.",
    url: "https://www.icomos.org/en",
  },
  {
    id: "museums-association-uk",
    name: "Museums Association — Find a Job",
    organisation: "Museums Association (UK)",
    region: "Europe & UK",
    sector: "Museums",
    description:
      "Curatorial, collections management, learning, and senior leadership openings across UK museums.",
    url: "https://www.museumsassociation.org/find-a-job/",
  },
  {
    id: "europeana-pro",
    name: "Europeana Pro Sector Vacancies",
    organisation: "Europeana Foundation",
    region: "Europe & UK",
    sector: "Archives & UN",
    description:
      "Digital cultural heritage, metadata curation, digitisation, and open-collections roles in Europe.",
    url: "https://pro.europeana.eu/about-us/jobs",
  },
  {
    id: "asi-india",
    name: "Archaeological Survey of India (Notices)",
    organisation: "Ministry of Culture, Government of India",
    region: "India",
    sector: "Archaeology",
    description:
      "Official notices, conservation assistants, epigraphy, and archaeological site announcements in India.",
    url: "https://asi.nic.in",
  },
  {
    id: "national-museum-india",
    name: "National Museum New Delhi (Vacancies & Fellowships)",
    organisation: "National Museum, India",
    region: "India",
    sector: "Museums",
    description:
      "Official recruitment circulars, curatorial associates, and internship notifications.",
    url: "https://www.nationalmuseumindia.gov.in",
  },
  {
    id: "intach-india",
    name: "INTACH Conservation & Heritage Division",
    organisation: "Indian National Trust for Art and Cultural Heritage",
    region: "India",
    sector: "Conservation",
    description:
      "Architectural heritage, art conservation lab, and material heritage documentation roles across India.",
    url: "https://www.intach.org",
  },
  {
    id: "h-net-jobs",
    name: "H-Net Heritage, Museum & History Job Guide",
    organisation: "H-Net Commons",
    region: "International",
    sector: "Archaeology",
    description:
      "Academic fellowships, postdocs, public history, museum studies faculty, and archival appointments.",
    url: "https://www.h-net.org/jobs/",
  },
  {
    id: "ica-archives",
    name: "ICA International Archives & Records Opportunities",
    organisation: "International Council on Archives",
    region: "International",
    sector: "Archives & UN",
    description:
      "Archival fellowships, preservation bursaries, and international records management calls.",
    url: "https://www.ica.org",
  },
];
