import Link from "next/link";

import {
  CARDIAC_LINK_FIELD_LABELS,
  ECG_MODULE_ID,
  deriveCardiacDrugLinks,
  getCardioModule,
} from "@/lib/kyp/cardiology";
import { CARDIO_MODULES } from "@/lib/kyp/cardiology";
import type { Drug } from "@/lib/kyp/data/types";

/**
 * Drug page to cardiology. Derived from this one record only. Renders nothing
 * unless the record itself mentions a cardiac rhythm or ECG point.
 */
export function DrugCardiology({ drug }: { drug: Drug }) {
  const links = deriveCardiacDrugLinks([drug]);
  if (links.length === 0) return null;

  const moduleIds = [...new Set(links.map((l) => l.moduleId))].sort();
  const mods = moduleIds
    .map((id) => CARDIO_MODULES.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m && getCardioModule(m.slug)));
  const fields = [...new Set(links.map((l) => l.field))];

  return (
    <section aria-labelledby="drug-cardiology" className="mx-auto w-full max-w-3xl px-4 py-8">
      <h2 id="drug-cardiology" className="text-lg font-semibold text-foreground">
        Related in cardiology
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        This record mentions a cardiac rhythm or ECG point ({fields.map((f) => CARDIAC_LINK_FIELD_LABELS[f].toLowerCase()).join(", ")}).
        Cardiology topics are in development and not yet medically reviewed.
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {mods.map((m) => (
          <li key={m.id}>
            <Link
              href={`/cardiology/${m.slug}`}
              className="inline-flex rounded-full border border-border px-3 py-1 text-xs text-foreground transition-colors hover:border-brand/40"
            >
              {m.title}
            </Link>
          </li>
        ))}
        {moduleIds.includes(ECG_MODULE_ID) && (
          <li>
            <Link
              href="/ecg-lab"
              className="inline-flex rounded-full border border-border px-3 py-1 text-xs text-foreground transition-colors hover:border-brand/40"
            >
              ECG Lab
            </Link>
          </li>
        )}
      </ul>
    </section>
  );
}
