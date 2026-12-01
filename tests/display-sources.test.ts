import { describe, expect, test } from "bun:test";
import { isWebsiteReference, withoutWebsiteNames } from "../src/lib/kyp/display-sources";

describe("what visitors see about sources", () => {
  test("website names and addresses are taken out of source wording", () => {
    for (const text of [
      "US drug-information page for patients (MedlinePlus; not a product label)",
      "Mesoridazine: MedlinePlus Drug Information",
      "DailyMed set id abc-123 (prescribing information)",
      "UK NHS medicines listings show the pack as discontinued",
      "see https://example.org/page for details",
    ])
      expect(withoutWebsiteNames(text)).not.toMatch(/MedlinePlus|DailyMed|NHS|https?:/);
  });

  test("the meaning that keeps readers safe is kept", () => {
    expect(withoutWebsiteNames("US drug-information page for patients (MedlinePlus), not a product label")).toBe(
      "US drug-information page for patients, not a product label"
    );
    expect(withoutWebsiteNames("DailyMed set id abc-123")).toBe("US label reference abc-123");
  });

  test("websites are dropped from reference lists; books, guidelines and helplines stay", () => {
    expect(isWebsiteReference("patientResources", "NIMH: Mental Health Medications")).toBe(true);
    expect(isWebsiteReference("guidelines", "Rethink's documents (www.rethink.org)")).toBe(true);
    expect(isWebsiteReference("patientResources", "Tele-MANAS (National Mental Health Helpline, India): 14416")).toBe(false);
    expect(isWebsiteReference("textbooks", "Katzung Basic & Clinical Pharmacology, 16th edition")).toBe(false);
    expect(isWebsiteReference("guidelines", "NICE Clinical Guideline CG173")).toBe(false);
    expect(isWebsiteReference("reviews", "FDA Medication Guide: Trazodone")).toBe(false);
  });
});
