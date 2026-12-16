import type { BuilderKind, BuilderVariant } from "./database";

export interface BuilderTemplateDefinition {
  id: string;
  slug: string;
  name: string;
  kind: BuilderKind;
  variant: BuilderVariant;
  description: string;
  isPremium: boolean;
  sections: string[];
}

export interface CvDocumentPayload {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedinOrWebsite: string;
  summary: string;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
    details: string;
  }>;
  experience: Array<{
    role: string;
    organisation: string;
    period: string;
    details: string;
  }>;
  conservationOrFieldwork: string;
  publicationsAndExhibitions: string;
  skills: string;
  languages: string;
  referencesNote: string;
}

export interface LetterDocumentPayload {
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  senderLocation: string;
  dateText: string;
  recipientNameOrCommittee: string;
  institutionName: string;
  institutionAddress: string;
  subjectLine: string;
  salutation: string;
  openingParagraph: string;
  motivationAndFitParagraph: string;
  experienceAndResearchParagraph: string;
  closingParagraph: string;
  signOff: string;
}
