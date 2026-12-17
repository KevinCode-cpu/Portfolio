import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { resumeOptions } from "@/data/portfolio";

const resumesDir = resolve(__dirname, "../../public/resumes");

describe("Resume options", () => {
  it("offers exactly the SDE and AIML resumes", () => {
    expect(resumeOptions.map((option) => option.file)).toEqual([
      "Satyam_Verma_SDE_Resume.pdf",
      "Satyam_Verma_AIML_Resume.pdf",
    ]);
  });

  it("links every option to a resume asset that actually exists", () => {
    for (const option of resumeOptions) {
      expect(option.url).toBe(`/resumes/${option.file}`);
      const pdf = readFileSync(resolve(resumesDir, option.file));
      expect(pdf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    }
  });

  it("keeps the AI-SDE resume out of the portfolio", () => {
    expect(resumeOptions.some((option) => option.file.includes("AI_SDE"))).toBe(false);
    expect(readdirSync(resumesDir).some((file) => file.includes("AI_SDE"))).toBe(false);
  });
});
