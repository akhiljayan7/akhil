export type VerificationStatus = "verified" | "placeholder_needs_confirmation";

export interface EducationItem {
  id: string;
  degree: string;
  period: string;
  institution: string;
  location: string;
  gradeOrRank: string;
  thesisTitle: string;
  highlights: string[];
  verificationStatus: VerificationStatus;
}

export interface ExperienceItem {
  id: string;
  role: string;
  period: string;
  organisation: string;
  location: string;
  sector: "heritage_conservation" | "museum_archaeology" | "technical_commercial";
  highlights: string[];
  verificationStatus: VerificationStatus;
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  organisation: string;
  location: string;
  category: "museum_project" | "exhibition" | "workshop" | "digital_outreach";
  summary: string;
  highlights: string[];
  verificationStatus: VerificationStatus;
}

export interface PublicationPlaceholderItem {
  id: string;
  title: string;
  kind: "journal_article" | "catalogue" | "conference_paper" | "report_dissertation";
  venueOrContext: string;
  yearOrStatus: string;
  note: string;
  verificationStatus: VerificationStatus;
}

export interface PhotographyPlaceholderItem {
  id: string;
  title: string;
  location: string;
  subject: string;
  imageSrc: string | null;
  verificationStatus: VerificationStatus;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface MembershipItem {
  id: string;
  title: string;
  period: string;
  organisation: string;
  location?: string;
  summary: string;
  verificationStatus: VerificationStatus;
}

export interface VerifiedPortfolioProfile {
  fullName: string;
  shortName: string;
  headline: string;
  location: string;
  portraitImage: string;
  contact: {
    email: string;
    phone: string;
    linkedinUrl: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  biography: string[];
  downloadableCv: {
    pdfPublicPath: string | null;
    placeholderNote: string;
    verificationStatus: VerificationStatus;
  };
  education: EducationItem[];
  experience: ExperienceItem[];
  assfManuscriptPlaceholder: {
    verifiedRoleSummary: string;
    confirmationNote: string;
    verificationStatus: VerificationStatus;
  };
  projects: ProjectItem[];
  publications: PublicationPlaceholderItem[];
  photography: PhotographyPlaceholderItem[];
  skills: SkillGroup[];
  achievements: string[];
  memberships: MembershipItem[];
  languages: { language: string; level: string }[];
}
