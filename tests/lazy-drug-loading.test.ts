/**
 * /compare and /interactions load only the chosen medications.
 * Pins the assumptions src/lib/kyp/use-drugs.ts relies on.
 */
import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "fs";
import { join } from "path";
import { drugs } from "../src/lib/kyp/data/drugs/index";
import { drugTaxonomyClasses } from "../src/lib/kyp/data/drug-taxonomy";
import { DRUG_CATALOG, DRUG_SLUGS } from "../src/lib/kyp/data/drug-catalog-generated";
import { loadDrug } from "../src/lib/kyp/use-drugs";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("drug picker catalog", () => {
  test("matches the live registry taxonomy (regenerate with gen-client-data)", () => {
    expect(DRUG_CATALOG).toEqual(
      drugTaxonomyClasses.map((c) => ({
        id: c.id,
        label: c.label,
        fullName: c.fullName,
        medications: c.medications.map((m) => ({ slug: m.slug, genericName: m.genericName })),
      }))
    );
    expect([...DRUG_SLUGS].sort()).toEqual(drugs.map((d) => d.slug).sort());
  });
});

describe("on-demand loading", () => {
  test("every medication has its own <slug>.ts file that imports only types", () => {
    for (const d of drugs) {
      const file = `src/lib/kyp/data/drugs/${d.slug}.ts`;
      expect(existsSync(join(process.cwd(), file))).toBe(true);
      const imports = [...read(file).matchAll(/^import .*from ["']([^"']+)["']/gm)].map((m) => m[1]);
      expect(imports).toEqual(["../types"]);
    }
  });

  test("loadDrug returns the same record the registry holds, for every drug", async () => {
    for (const d of drugs) {
      expect(await loadDrug(d.slug)).toBe(d);
    }
  });

  test("loadDrug refuses anything that is not a catalog slug", async () => {
    for (const bad of ["index", "../types", "nope", ""]) {
      await expect(loadDrug(bad)).rejects.toThrow("Unknown medication");
    }
  });

  test("the two pages no longer import the registry", () => {
    for (const page of ["src/app/compare/page.tsx", "src/app/interactions/page.tsx"]) {
      const src = read(page);
      expect(src).not.toMatch(/from "@\/lib\/kyp\/data(\/drugs\/index|\/drug-taxonomy)?"/);
      expect(src).toContain("useDrugs(selected)");
    }
  });
});
