import type { BP3DAtlas } from "@/lib/hooks/use-anatomy-model";
import { getDissections } from "./dissection/specs";
import { useDissectionStore } from "./store/dissection-store";

/**
 * `?focus=heart` (or skull, brain) on the anatomy page opens straight into that structure's dissection.
 *
 * It runs as soon as the manifest arrives and before any geometry is requested, so the page downloads only
 * the files that structure is made of (about 2.6 MB for the heart instead of the whole body). Returns the
 * dissection's id when one was opened.
 */
export function applyFocusLink(atlas: BP3DAtlas): string | null {
  if (typeof window === "undefined") return null;
  const id = new URLSearchParams(window.location.search).get("focus");
  if (!id) return null;
  const entries = getDissections(atlas);
  const entry = entries.find((e) => e.spec.id === id);
  if (!entry) return null;
  const store = useDissectionStore.getState();
  store.setEntries(entries);
  store.enter(entry.spec.rootId);
  return useDissectionStore.getState().active ? entry.spec.id : null;
}
