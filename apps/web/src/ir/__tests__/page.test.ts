import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import type { IRFile } from "../types";

const publicDir = path.resolve(process.cwd(), "public");

describe("IR disclosures and results.json", () => {
  it("links every results.json PDF to an existing file in public/investor-documents", () => {
    const resultsPath = path.join(publicDir, "data/ir/results.json");
    const results = JSON.parse(
      fs.readFileSync(resultsPath, "utf8"),
    ) as IRFile[];

    expect(results.length).toBeGreaterThanOrEqual(3);

    for (const item of results) {
      const [fileHref] = item.href.split("#");
      const absPath = path.join(publicDir, fileHref.replace(/^\//, ""));
      expect(fs.existsSync(absPath), `Missing PDF: ${fileHref}`).toBe(true);
    }
  });

  it("explicitly labels the Q1 FY2026-27 disclosure bundle pages", () => {
    const resultsPath = path.join(publicDir, "data/ir/results.json");
    const results = JSON.parse(
      fs.readFileSync(resultsPath, "utf8"),
    ) as IRFile[];

    const q1 = results.find((item) => item.period === "quarter");
    expect(q1).toBeDefined();
    expect(q1?.href).toBe(
      "/investor-documents/ktl-22nd-23rd-agm-notice.pdf#page=2",
    );
    expect(q1?.note).toMatch(/pages 2–5/i);
    expect(q1?.ctaLabel).toMatch(/pages 2–5/i);
  });
});
