import Link from "next/link";

import {
  CARDIAC_LINK_FIELD_LABELS,
  ARRHYTHMIA_MODULE_ID,
  ECG_MODULE_ID,
  deriveCardiacDrugLinks,
  drugsForModule,
} from "@/lib/kyp/cardiology";
import { drugs } from "@/lib/kyp/data/drugs/index";

const links = deriveCardiacDrugLinks(drugs);
const NAMES = new Map(drugs.map((d) => [d.slug, d.genericName]));

/**
 * Medicines whose own records mention this module's topic. Shown only for the
 * two modules that have such links, and only when links exist.
 */
export function ModuleMedicines({ moduleId }: { moduleId: string }) {
  if (moduleId !== ARRHYTHMIA_MODULE_ID && moduleId !== ECG_MODULE_ID) return null;
  const rows = drugsForModule(links, moduleId);
  if (rows.length === 0) return null;
  const topic = moduleId === ECG_MODULE_ID ? "an ECG point" : "a cardiac rhythm point";

  return (
    <section aria-labelledby="module-medicines" className="mt-10">
      <h2 id="module-medicines" className="text-lg font-semibold text-foreground">
        Medicines that mention this
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        {rows.length} medicine records mention {topic}. The link shows where each record
        says so; read the record for the detail. These links come from the
        records themselves and have not been medically reviewed as a set.
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <li key={r.drugSlug}>
            <Link
              href={`/drugs/${r.drugSlug}`}
              className="block rounded-lg border border-border bg-card px-4 py-2.5 transition-colors hover:border-brand/40"
            >
              <span className="text-sm font-medium text-foreground">
                {NAMES.get(r.drugSlug) ?? r.drugSlug}
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground">
                {r.fields.map((f) => CARDIAC_LINK_FIELD_LABELS[f]).join(" · ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {moduleId === ECG_MODULE_ID && (
        <p className="mt-4 text-sm">
          <Link href="/ecg-lab" className="text-brand hover:underline">
            Practise on the ECG Lab →
          </Link>
        </p>
      )}
    </section>
  );
}
