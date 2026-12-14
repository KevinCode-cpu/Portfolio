import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { resumeOptions } from "@/data/portfolio";

const assetsDir = resolve(__dirname, "../assets");

describe("Resume options", () => {
  it("offers exactly the SDE and AIML resumes", () => {
    expect(resumeOptions.map((option) => option.file)).toEqual([
      "Satyam_Verma_SDE_Resume.pdf",
      "Satyam_Verma_AIML_Resume.pdf",
    ]);
  });

  it("links every option to a resume asset that actually exists", () => {
    for (const option of resumeOptions) {
      const [, , , assetId, filename] = option.url.split("/");
      expect(filename).toBe(option.file);
      const pointer = resolve(assetsDir, `resume-${option.tag}.asset.json`);
      expect(existsSync(pointer)).toBe(true);
      expect(JSON.parse(readFileSync(pointer, "utf8")).asset_id).toBe(assetId);
    }
  });

  it("keeps the AI-SDE resume out of the portfolio", () => {
    expect(resumeOptions.some((option) => option.file.includes("AI_SDE"))).toBe(false);
    expect(existsSync(resolve(assetsDir, "resume-AI_SDE.asset.json"))).toBe(false);
  });
});
