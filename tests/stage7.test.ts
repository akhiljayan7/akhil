import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as getBuilderDocsApi, POST as postBuilderDocsApi } from "@/app/api/builders/documents/route";
import {
  countWords,
  CV_TEMPLATES,
  formatCvAsPlainText,
  formatLetterAsPlainText,
  LETTER_TEMPLATES,
} from "@/lib/builders/templates";

describe("Stage 7 CV & Application Letter Builders", () => {
  it("provides all 4 required CV variants and all 4 required Letter variants", () => {
    expect(CV_TEMPLATES.map((t) => t.variant)).toEqual([
      "academic_cv",
      "museum_cv",
      "conservation_cv",
      "european_cv",
    ]);
    expect(LETTER_TEMPLATES.map((t) => t.variant)).toEqual([
      "cover_letter",
      "motivation_letter",
      "statement_of_purpose",
      "application_email",
    ]);
  });

  it("formats each CV variant into clean plain text with variant headings", () => {
    for (const tpl of CV_TEMPLATES) {
      const output = formatCvAsPlainText(tpl.variant, {
        ...tpl.preset,
        fullName: "Test Candidate",
      });
      expect(output).toContain("TEST CANDIDATE");
      expect(output).toContain(tpl.specialFieldLabel.toUpperCase());
      expect(output).toContain(tpl.publicationsFieldLabel.toUpperCase());
      expect(output).toContain("LANGUAGES");
    }
  });

  it("formats application email vs formal letters properly and counts words accurately", () => {
    const emailTpl = LETTER_TEMPLATES.find((t) => t.variant === "application_email")!;
    const emailTxt = formatLetterAsPlainText("application_email", emailTpl.preset);
    expect(emailTxt).toContain("To: ");
    expect(emailTxt).toContain("Subject: ");

    const sopTpl = LETTER_TEMPLATES.find((t) => t.variant === "statement_of_purpose")!;
    const sopTxt = formatLetterAsPlainText("statement_of_purpose", sopTpl.preset);
    expect(sopTxt).toContain("Re: ");
    expect(countWords(sopTxt)).toBeGreaterThan(80);
  });

  it("fails closed on /api/builders/documents when unauthenticated or unconfigured", async () => {
    const getRes = await getBuilderDocsApi();
    expect([401, 503]).toContain(getRes.status);

    const postRes = await postBuilderDocsApi(
      new Request("https://akhiltj.in/api/builders/documents", {
        method: "POST",
        body: "{}",
      })
    );
    expect([401, 503]).toContain(postRes.status);
  });
});
