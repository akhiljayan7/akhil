export interface CareerCategoryPreview {
  slug: string;
  name: string;
  description: string;
  focusAreas: string[];
}

export const HERITAGE_CAREER_CATEGORIES: CareerCategoryPreview[] = [
  {
    slug: "museums",
    name: "Museums",
    description:
      "Curatorial fellowships, collections management, registrarial roles, exhibitions, and museum learning.",
    focusAreas: ["Curatorial", "Collections & Registrar", "Exhibitions"],
  },
  {
    slug: "archaeology",
    name: "Archaeology",
    description:
      "Field excavations, post-excavation documentation, archaeometry, GIS, and early historic research.",
    focusAreas: ["Fieldwork", "Post-Excavation", "Green Archaeology"],
  },
  {
    slug: "conservation",
    name: "Conservation",
    description:
      "Preventive and remedial care across manuscripts, paper, paintings, textiles, metals, ceramics, and sites.",
    focusAreas: ["Paper & Manuscripts", "Preventive Care", "Conservation Labs"],
  },
  {
    slug: "cultural-heritage",
    name: "Cultural Heritage",
    description:
      "Heritage policy, site interpretation, UNESCO/ICOMOS frameworks, and community-led heritage projects.",
    focusAreas: ["Interpretation", "Heritage Policy", "Community Outreach"],
  },
  {
    slug: "archives",
    name: "Archives",
    description:
      "Archival appraisal, cataloguing, palaeography, institutional records, and digital preservation.",
    focusAreas: ["Appraisal", "Digital Preservation", "Records Management"],
  },
  {
    slug: "libraries",
    name: "Libraries",
    description:
      "Rare books, manuscript repositories, metadata standards, and research library fellowships.",
    focusAreas: ["Special Collections", "Metadata", "Rare Books"],
  },
  {
    slug: "creative-industries",
    name: "Creative Industries",
    description:
      "Exhibition design, 3D museum visualisation, heritage storytelling, and museum publishing.",
    focusAreas: ["Exhibition Design", "3D & Digital Media", "Editorial"],
  },
  {
    slug: "heritage-research",
    name: "Heritage Research",
    description:
      "MA/PhD scholarships, doctoral stipends, provenance research, and international academic fellowships.",
    focusAreas: ["Scholarships", "Fellowships", "Provenance Research"],
  },
];

export const OPPORTUNITY_TYPE_LABELS = [
  "Jobs & Curatorial Posts",
  "Internships",
  "Fellowships",
  "Scholarships",
  "Volunteering",
  "FSJ & BFD Opportunities",
] as const;
