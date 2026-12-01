"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { tokenizeMedicineNames } from "@/lib/kyp/entities/tokenize";

/**
 * Running text with medicine names linked to their one medicine page.
 * On a medicine page, that medicine is never linked to itself.
 *
 * Do not use it inside a link, button or heading, or on quiz options before an
 * answer is shown.
 */
export function EntityText({ text }: { text: string }) {
  const selfSlug = /\/drugs\/(?!class\/)([^/]+)/.exec(usePathname() ?? "")?.[1];
  // One element, so a flex parent (a chip, a row) still sees one run of text.
  return (
    <span>
      {tokenizeMedicineNames(text, { selfSlug }).map((segment, i) =>
        typeof segment === "string" ? (
          <React.Fragment key={i}>{segment}</React.Fragment>
        ) : (
          <Link
            key={i}
            href={`/drugs/${segment.slug}`}
            prefetch={false}
            data-entity="medicine"
            className="underline decoration-brand/40 decoration-1 underline-offset-2 hover:decoration-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {segment.text}
          </Link>
        )
      )}
    </span>
  );
}
