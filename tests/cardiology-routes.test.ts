import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { CARDIO_MODULES } from "@/lib/kyp/cardiology";

const hub = readFileSync("src/app/cardiology/page.tsx", "utf8");
const moduleRoute = readFileSync("src/app/cardiology/[module]/page.tsx", "utf8");

describe("cardiology shell routes", () => {
  test("module slugs are URL-safe and unique, so every module has one page", () => {
    for (const m of CARDIO_MODULES) expect(m.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(new Set(CARDIO_MODULES.map((m) => m.slug)).size).toBe(CARDIO_MODULES.length);
  });

  test("both pages are noindex and say content is in development", () => {
    for (const src of [hub, moduleRoute]) {
      expect(src).toContain("index: false");
      expect(src).toMatch(/In development/);
    }
  });

  test("module route is statically generated and rejects unknown slugs", () => {
    expect(moduleRoute).toContain("generateStaticParams");
    expect(moduleRoute).toContain("dynamicParams = false");
    expect(moduleRoute).toContain("notFound()");
  });

  test("pages make no clinical claims: no module description text is authored", () => {
    expect(hub).not.toMatch(/treat|dose|mg\b/i);
  });
});
