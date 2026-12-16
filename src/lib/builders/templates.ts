import type { CvDocumentPayload, LetterDocumentPayload } from "@/types/builder";
import type { BuilderVariant } from "@/types/database";

export type CvVariant = Extract<
  BuilderVariant,
  "academic_cv" | "museum_cv" | "conservation_cv" | "european_cv"
>;

export type LetterVariant = Extract<
  BuilderVariant,
  "cover_letter" | "motivation_letter" | "statement_of_purpose" | "application_email"
>;

export interface CvTemplateMeta {
  variant: CvVariant;
  label: string;
  shortLabel: string;
  audience: string;
  specialFieldLabel: string;
  publicationsFieldLabel: string;
  preset: CvDocumentPayload;
}

export interface LetterTemplateMeta {
  variant: LetterVariant;
  label: string;
  shortLabel: string;
  audience: string;
  recommendedWords: string;
  preset: LetterDocumentPayload;
}

export const CV_TEMPLATES: CvTemplateMeta[] = [
  {
    variant: "academic_cv",
    label: "Academic & Research CV",
    shortLabel: "Academic CV",
    audience: "MA/PhD admissions, university fellowships, research institutes & grants.",
    specialFieldLabel: "Fieldwork & Archival Research",
    publicationsFieldLabel: "Dissertations, Publications & Conference Papers",
    preset: {
      fullName: "Your Full Name",
      headline: "Heritage Researcher · MA Museology / Archaeology",
      email: "you@example.org",
      phone: "+91 00000 00000",
      location: "City, Country",
      linkedinOrWebsite: "https://linkedin.com/in/your-profile",
      summary:
        "Heritage and museology researcher focusing on early historic material culture, collections provenance, and interdisciplinary archaeological interpretation.",
      education: [
        {
          degree: "MA in Museology / Archaeology",
          institution: "University Name, Department of Museum Studies",
          period: "2024 – 2026",
          details: "Thesis title, class rank/grade, and primary research collections.",
        },
      ],
      experience: [
        {
          role: "Research Associate / Graduate Fellow",
          organisation: "Research Institute or Museum",
          period: "2026 – Present",
          details:
            "Catalogued archival assemblages, authored scholarly catalogue entries, and supported symposium programming.",
        },
      ],
      conservationOrFieldwork:
        "Excavation documentation, archival survey, and collections condition assessment across site and museum repositories.",
      publicationsAndExhibitions:
        "Author (2026). 'Research Paper or Dissertation Title.' Journal / University Repository.",
      skills:
        "Primary source analysis, CIDOC CRM / Spectrum documentation, GIS mapping, academic editing, archival photography.",
      languages: "English (C1), Malayalam (Native), German (B1), French (B1)",
      referencesNote: "Academic and institutional references available on request.",
    },
  },
  {
    variant: "museum_cv",
    label: "Museum Professional CV",
    shortLabel: "Museum CV",
    audience: "Curatorial, collections management, registrar, exhibitions & museum learning roles.",
    specialFieldLabel: "Exhibitions, Galleries & Public Programming",
    publicationsFieldLabel: "Catalogues, Interpretation & Institutional Reports",
    preset: {
      fullName: "Your Full Name",
      headline: "Museologist · Exhibitions, Collections & Visitor Engagement",
      email: "you@example.org",
      phone: "+91 00000 00000",
      location: "City, Country",
      linkedinOrWebsite: "https://linkedin.com/in/your-profile",
      summary:
        "Museum practitioner experienced in end-to-end exhibition curation, collections documentation, volunteer coordination, interpretive writing, and budget planning.",
      education: [
        {
          degree: "MA Museology",
          institution: "Centre for Museum Studies",
          period: "2024 – 2026",
          details: "Coursework in museum management, exhibition design, and preventive conservation.",
        },
      ],
      experience: [
        {
          role: "Exhibition Lead / Curatorial Intern",
          organisation: "Host Museum or Cultural Institution",
          period: "2025 – 2026",
          details:
            "Led curatorial narrative, object loans, bilingual gallery labels, installation logistics, and public tours.",
        },
      ],
      conservationOrFieldwork:
        "Annual thematic exhibitions, 20-chapter museum planning DPR, accessibility audits, and community co-curation.",
      publicationsAndExhibitions:
        "Lead Curator — Exhibition Title (2025); Interpretive gallery texts and digital museum guides.",
      skills:
        "Collections management software, exhibition scheduling, fundraising, volunteer coordination, Canva/Adobe Suite, 3D visualisation.",
      languages: "English (C1), Hindi (B1), French (B1)",
      referencesNote: "Curatorial and institutional referees available upon request.",
    },
  },
  {
    variant: "conservation_cv",
    label: "Conservation Practitioner CV",
    shortLabel: "Conservation CV",
    audience: "Paper, manuscript, painting, textile, metal, and archaeological conservation studios.",
    specialFieldLabel: "Material Specialisms & Laboratory Treatment Experience",
    publicationsFieldLabel: "Condition Reports, Material Studies & Documentation",
    preset: {
      fullName: "Your Full Name",
      headline: "Art & Heritage Conservation Practitioner · Tangible Cultural Heritage",
      email: "you@example.org",
      phone: "+91 00000 00000",
      location: "City, Country",
      linkedinOrWebsite: "https://linkedin.com/in/your-profile",
      summary:
        "Conservation practitioner trained in preventive care, condition examination, surface documentation, and supervised treatment of paper, manuscripts, paintings, and archaeological objects.",
      education: [
        {
          degree: "MA Museology / Conservation Training",
          institution: "University / Conservation Foundation",
          period: "2024 – 2026",
          details: "Focus on preventive conservation standards, environmental monitoring, and archival housing.",
        },
      ],
      experience: [
        {
          role: "Project Intern — Art & Manuscript Conservation",
          organisation: "Conservation Studio / Foundation",
          period: "2026 – Present",
          details:
            "Assisted with visual/raking-light examination, digital condition mapping, solvent/tool prep, and archival housing.",
        },
      ],
      conservationOrFieldwork:
        "Materials: paper & palm-leaf manuscripts, easel paintings, textiles, metals, ceramics, and natural history specimens.",
      publicationsAndExhibitions:
        "Digital conservation records, material-technique briefs, and integrated pest/RH monitoring logs.",
      skills:
        "Preventive conservation, archival enclosures, photographic documentation, lab safety, conservation record databases.",
      languages: "English (C1), German (B1)",
      referencesNote: "Chief Conservator and laboratory supervisors available as referees.",
    },
  },
  {
    variant: "european_cv",
    label: "European-Style Heritage CV",
    shortLabel: "European CV",
    audience: "European museums, Erasmus/DAAD scholarships, FSJ Kultur & BFD cultural institutions.",
    specialFieldLabel: "Voluntary Service, Workshops & Cross-Cultural Projects",
    publicationsFieldLabel: "Projects, Outputs & International Conferences",
    preset: {
      fullName: "Your Full Name",
      headline: "Museologist & Cultural Heritage Graduate · International Mobility Ready",
      email: "you@example.org",
      phone: "+49 / +91 00000 00000",
      location: "City, Country (Open to EU Relocation)",
      linkedinOrWebsite: "https://linkedin.com/in/your-profile",
      summary:
        "Internationally oriented museology graduate with experience across museum documentation, exhibition delivery, conservation support, and intercultural visitor outreach.",
      education: [
        {
          degree: "Master of Arts in Museology (EQF Level 7)",
          institution: "Accredited University Centre for Museum Studies",
          period: "06/2024 – 04/2026",
          details: "Focus: museum employability, collections care, and public heritage education.",
        },
      ],
      experience: [
        {
          role: "Museum & Collections Intern",
          organisation: "Archaeology Museum / Heritage Centre",
          period: "01/2025 – 02/2025",
          details:
            "Inventory cataloguing, gallery interpretation text authoring, and multilingual visitor assistance.",
        },
      ],
      conservationOrFieldwork:
        "ICOM conference participation, National Service Scheme volunteering, and cross-border museum workshops.",
      publicationsAndExhibitions:
        "National museum workshop co-organisation and museum education video series.",
      skills:
        "Digital competences (Excel budgeting, collections databases, Adobe Design Suite, collaborative cloud suites); driving / logistics.",
      languages: "Mother tongue: Malayalam | English: C1 | German: B1 | French: B1",
      referencesNote: "Certificates, transcripts, and employer references enclosed upon request.",
    },
  },
];

export const LETTER_TEMPLATES: LetterTemplateMeta[] = [
  {
    variant: "cover_letter",
    label: "Formal Cover Letter",
    shortLabel: "Cover Letter",
    audience: "Permanent or contract museum, archive, and conservation roles.",
    recommendedWords: "350 – 500 words (1 page)",
    preset: {
      senderName: "Your Full Name",
      senderEmail: "you@example.org",
      senderPhone: "+91 00000 00000",
      senderLocation: "City, Country",
      dateText: "15 December 2026",
      recipientNameOrCommittee: "Curatorial Selection Committee",
      institutionName: "Host Museum or Institution",
      institutionAddress: "Department / Street, City, Country",
      subjectLine: "Application for Assistant Curator / Collections Officer",
      salutation: "Dear Selection Committee,",
      openingParagraph:
        "I am writing to apply for the [Role Title] position at [Host Institution]. Holding an MA in Museology alongside hands-on experience in collections documentation, exhibition delivery, and preventive conservation, I am eager to contribute to your institution's curatorial and public access goals.",
      motivationAndFitParagraph:
        "During my museum and conservation internships, I catalogued archaeological and historical objects, drafted accessible gallery interpretation, and maintained digital conservation condition records under specialist supervision. Leading thematic exhibitions from concept to five-day installation taught me how to coordinate volunteers, budgets, and educational programming simultaneously.",
      experienceAndResearchParagraph:
        "What draws me specifically to [Host Institution] is your commitment to [collection focus / community programme]. My background bridging primary historical research with digital heritage storytelling equips me to support both behind-the-scenes collections stewardship and public engagement.",
      closingParagraph:
        "Thank you for considering my application. My curriculum vitae is enclosed, and I would welcome the opportunity to discuss how my museological training and practical fieldwork align with your team.",
      signOff: "Sincerely,",
    },
  },
  {
    variant: "motivation_letter",
    label: "Motivation Letter (Fellowships, FSJ & BFD)",
    shortLabel: "Motivation Letter",
    audience: "International fellowships, scholarships, FSJ Kultur, and BFD cultural placements.",
    recommendedWords: "450 – 650 words",
    preset: {
      senderName: "Your Full Name",
      senderEmail: "you@example.org",
      senderPhone: "+91 00000 00000",
      senderLocation: "City, Country",
      dateText: "15 December 2026",
      recipientNameOrCommittee: "FSJ Kultur / Fellowship Admissions Team",
      institutionName: "Host Cultural Institution / Foundation",
      institutionAddress: "City, Germany / Country",
      subjectLine: "Motivation Letter — Cultural Heritage Fellowship / FSJ Kultur",
      salutation: "Dear Selection Team,",
      openingParagraph:
        "Museums and cultural archives thrive when careful preservation meets open civic dialogue. I am applying for the [Fellowship / FSJ Kultur / BFD] placement at [Host Institution] to deepen my practical experience in European museum education, visitor outreach, and preventive collections care.",
      motivationAndFitParagraph:
        "My academic journey in History and Museology has consistently paired theoretical study with community engagement. From leading volunteer museum planning initiatives to assisting in art conservation and exhibition installation, I have seen firsthand how cultural spaces bring diverse generations together.",
      experienceAndResearchParagraph:
        "Participating in this programme at [Host Institution] represents a vital bridge between my foundational training and long-term public heritage work. With active preparation in [German/English/target language] and collaborative experience across multicultural environments, I am ready to contribute reliably to daily gallery, archive, and workshop operations.",
      closingParagraph:
        "I am grateful for your time and consideration and look forward to the possibility of contributing energy, care, and curiosity to your cultural team.",
      signOff: "With kind regards,",
    },
  },
  {
    variant: "statement_of_purpose",
    label: "Academic Statement of Purpose",
    shortLabel: "Statement of Purpose",
    audience: "MA/MSc/PhD applications, postdoctoral fellowships & heritage research grants.",
    recommendedWords: "650 – 950 words",
    preset: {
      senderName: "Your Full Name",
      senderEmail: "you@example.org",
      senderPhone: "+91 00000 00000",
      senderLocation: "City, Country",
      dateText: "15 December 2026",
      recipientNameOrCommittee: "Graduate Admissions & Research Committee",
      institutionName: "University / Research Institute",
      institutionAddress: "Department of Museum & Heritage Studies",
      subjectLine: "Statement of Purpose — Heritage & Museum Studies",
      salutation: "Dear Admissions Committee,",
      openingParagraph:
        "My proposed research investigates how museum collections management, sustainable conservation frameworks, and community-centred interpretation shape professional heritage pathways. Building directly on my MA thesis on contemporary heritage employability and my fieldwork in early historic material culture, I seek to pursue [Programme / Fellowship] at [University].",
      motivationAndFitParagraph:
        "Across my BA in History and MA in Museology, I tested academic theory against institutional realities—documenting archaeological assemblages at Deccan College, assisting conservation examination, and authoring a 20-chapter museum development proposal. These experiences revealed critical gaps between preservation policy and practical curatorial training.",
      experienceAndResearchParagraph:
        "At [University / Institute], I hope to examine [specific research methodology, archival corpus, or green archaeology framework] under the guidance of faculty working in [faculty area]. Access to your teaching collections and interdisciplinary conservation laboratories makes [University] the ideal environment for this inquiry.",
      closingParagraph:
        "Upon completing the programme, I aim to contribute to international museum networks through evidence-based curatorial research, equitable collection access, and conservation stewardship.",
      signOff: "Respectfully submitted,",
    },
  },
  {
    variant: "application_email",
    label: "Direct Application Email",
    shortLabel: "Application Email",
    audience: "Email submissions, speculative curatorial inquiries & museum internships.",
    recommendedWords: "140 – 240 words",
    preset: {
      senderName: "Your Full Name",
      senderEmail: "you@example.org",
      senderPhone: "+91 00000 00000",
      senderLocation: "City, Country",
      dateText: "15 December 2026",
      recipientNameOrCommittee: "Dr. [Surname] / Curatorial Recruitment Team",
      institutionName: "Host Museum or Conservation Studio",
      institutionAddress: "careers@institution.org",
      subjectLine: "Application: Museum / Conservation Role — Your Full Name",
      salutation: "Dear [Name / Recruitment Team],",
      openingParagraph:
        "Please find attached my CV and cover letter in application for the [Role Title] opportunity advertised by [Host Institution].",
      motivationAndFitParagraph:
        "I hold an MA in Museology with practical experience in collections documentation, exhibition coordination, and conservation support across museums and heritage research institutes.",
      experienceAndResearchParagraph:
        "Attached: [YourName_CV.pdf] and [YourName_MotivationLetter.pdf]. Thank you for your time and consideration.",
      closingParagraph:
        "I would welcome the chance to speak with you at your convenience.",
      signOff: "Kind regards,",
    },
  },
];

export function formatCvAsPlainText(variant: CvVariant, data: CvDocumentPayload): string {
  const meta = CV_TEMPLATES.find((t) => t.variant === variant) ?? CV_TEMPLATES[0]!;
  const lines: string[] = [
    data.fullName.toUpperCase(),
    data.headline,
    `${data.location} | ${data.email} | ${data.phone}${data.linkedinOrWebsite ? ` | ${data.linkedinOrWebsite}` : ""}`,
    "",
    "PROFILE",
    data.summary,
    "",
    "EDUCATION",
    ...data.education.flatMap((edu) => [
      `${edu.degree} — ${edu.institution} (${edu.period})`,
      ...(edu.details ? [`  ${edu.details}`] : []),
    ]),
    "",
    "EXPERIENCE",
    ...data.experience.flatMap((exp) => [
      `${exp.role} — ${exp.organisation} (${exp.period})`,
      ...(exp.details ? [`  ${exp.details}`] : []),
    ]),
    "",
    meta.specialFieldLabel.toUpperCase(),
    data.conservationOrFieldwork,
    "",
    meta.publicationsFieldLabel.toUpperCase(),
    data.publicationsAndExhibitions,
    "",
    "SKILLS & TOOLS",
    data.skills,
    "",
    "LANGUAGES",
    data.languages,
    "",
    "REFERENCES",
    data.referencesNote,
  ];
  return lines.join("\n");
}

export function formatLetterAsPlainText(
  variant: LetterVariant,
  data: LetterDocumentPayload
): string {
  if (variant === "application_email") {
    return [
      `To: ${data.institutionAddress || data.institutionName}`,
      `Subject: ${data.subjectLine}`,
      "",
      data.salutation,
      "",
      data.openingParagraph,
      "",
      data.motivationAndFitParagraph,
      "",
      data.experienceAndResearchParagraph,
      "",
      data.closingParagraph,
      "",
      data.signOff,
      data.senderName,
      `${data.senderEmail} | ${data.senderPhone} | ${data.senderLocation}`,
    ].join("\n");
  }

  return [
    data.senderName,
    `${data.senderLocation} | ${data.senderEmail} | ${data.senderPhone}`,
    "",
    data.dateText,
    "",
    data.recipientNameOrCommittee,
    data.institutionName,
    data.institutionAddress,
    "",
    `Re: ${data.subjectLine}`,
    "",
    data.salutation,
    "",
    data.openingParagraph,
    "",
    data.motivationAndFitParagraph,
    "",
    data.experienceAndResearchParagraph,
    "",
    data.closingParagraph,
    "",
    data.signOff,
    data.senderName,
  ].join("\n");
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
