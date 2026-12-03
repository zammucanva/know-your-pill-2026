"use client";

import * as React from "react";
import {
  Eye, EyeOff, Focus, Layers, Search, ChevronRight,
} from "lucide-react";
import * as Icons from "lucide-react";
import { systems } from "@/lib/anatomy/systems";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { useCameraStore } from "@/lib/anatomy/store/camera-store";
import { useDissectionStore } from "@/lib/anatomy/store/dissection-store";
import { DissectionPanel } from "@/components/anatomy/panels/dissection-ui";
import { useAtlasData } from "@/lib/hooks/use-atlas-data";
import { buildStructureIndex, searchStructures, type StructureEntry } from "@/lib/anatomy/structure-search";
import type { SystemId } from "@/lib/anatomy/types";
import { cn } from "@/lib/utils";

/**
 * SystemsPanel — left sidebar (KYP 2026 card styling).
 *
 * A search box stays pinned at the top and searches every system. Below it:
 *  1. Systems list — each with show/hide eye toggle + isolate focus button,
 *     followed by "Show all"
 *  2. Structure list — the named concepts (from BodyParts3D) of the selected
 *     system
 * While a search is typed, its results replace both lists. Each list scrolls
 * on its own, so nothing is pushed out of the panel on short screens.
 *
 * `onStructurePicked` runs when a structure is chosen from a list (not when a system is opened or
 * closed), so the phone drawer can close and reveal the model.
 */
export function SystemsPanel({ onStructurePicked }: { onStructurePicked?: () => void } = {}) {
  const selectedSystemId = useAnatomyStore((s) => s.selectedSystemId);
  const selectSystem = useAnatomyStore((s) => s.selectSystem);
  const selectStructure = useAnatomyStore((s) => s.selectStructure);
  const systemVisibility = useAnatomyStore((s) => s.systemVisibility);
  const setSystemVisible = useAnatomyStore((s) => s.setSystemVisible);
  const toggleSystem = useAnatomyStore((s) => s.toggleSystem);
  const isolateSystem = useAnatomyStore((s) => s.isolateSystem);
  const showAllSystems = useAnatomyStore((s) => s.showAllSystems);
  const isolatedSystemId = useAnatomyStore((s) => s.isolatedSystemId);
  const setFocusTarget = useCameraStore((s) => s.setFocusTarget);
  const { atlas } = useAtlasData();
  const [query, setQuery] = React.useState("");

  const index = React.useMemo(() => (atlas ? buildStructureIndex(atlas) : []), [atlas]);
  const results = React.useMemo(() => searchStructures(index, query), [index, query]);
  const systemEntries = React.useMemo(
    () => index.filter((e) => e.systemId === selectedSystemId),
    [index, selectedSystemId]
  );
  const searching = query.trim().length > 0;
  const dissecting = useDissectionStore((s) => s.active);
  const dissectionEntries = useDissectionStore((s) => s.entries);
  const enterDissection = useDissectionStore((s) => s.enter);

  // A search result may sit in a hidden system, so show that system and fly to it.
  const openResult = (entry: StructureEntry) => {
    const system = entry.systemId as SystemId;
    if (!systemVisibility[system]) setSystemVisible(system, true);
    selectStructure(entry.partId);
    setFocusTarget(entry.partId);
    onStructurePicked?.();
  };
  // A list pick selects and flies to the structure; picking the selected one again clears it.
  const pickFromSystem = (entry: StructureEntry, isSelected: boolean) => {
    if (isSelected) {
      selectStructure(null);
      return;
    }
    selectStructure(entry.partId);
    setFocusTarget(entry.partId);
    onStructurePicked?.();
  };

  // While the skull is dissected this panel shows its part-of tree instead.
  if (dissecting) return <DissectionPanel onStructurePicked={onStructurePicked} />;

  return (
    <aside className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-soft)]">
      <div className="shrink-0 border-b border-[var(--border)] px-3.5 py-3">
        <div className="relative">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the whole body…"
            aria-label="Search all structures"
            className="w-full rounded-lg border border-[var(--input)] bg-[var(--surface)] py-1.5 pl-8 pr-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-all focus:border-[var(--brand)] focus:outline-none focus:ring-2 focus:ring-[var(--brand)]/20"
          />
        </div>
      </div>

      {searching ? (
        <StructureList
          key={`search:${query}`}
          title="Results"
          entries={results}
          onSelect={openResult}
          showSystem
          emptyText={atlas ? `No structures match "${query.trim()}".` : "Loading the structure list…"}
        />
      ) : (
        <>
          {/* Section: Systems. Takes at most half the panel once a system is open. */}
          <div
            className={cn(
              "kyp-scroll min-h-0 overflow-y-auto border-b border-[var(--border)] p-3.5",
              selectedSystemId ? "max-h-[50%] shrink-0" : "flex-1"
            )}
          >
            <div className="mb-2.5 flex items-center justify-between">
              <h2 className="kyp-label flex items-center gap-1.5">
                <Layers size={12} />
                Systems
              </h2>
              <span className="kyp-pill" aria-label={`${systems.length} systems`}>
                {systems.length}
              </span>
            </div>
            <ul className="space-y-0.5">
              {systems.map((system) => {
                const visible = systemVisibility[system.id];
                const isSelected = selectedSystemId === system.id;
                const isIsolated = isolatedSystemId === system.id;
                const Icon = (Icons as any)[system.icon] ?? Icons.Box;
                const partCount = atlas?.parts.filter((p) => p.system === system.id).length ?? 0;
                return (
                  <li key={system.id}>
                    <div
                      className={cn(
                        "group flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm transition-all duration-[var(--duration-base)] ease-[var(--ease-out-soft)]",
                        isSelected && "bg-[var(--accent)]"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSystem(system.id)}
                        aria-label={visible ? `Hide ${system.name} system` : `Show ${system.name} system`}
                        aria-pressed={visible}
                        className="rounded-md p-1 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                        title={visible ? "Visible, click to hide" : "Hidden, click to show"}
                      >
                        {visible ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>

                      <button
                        type="button"
                        onClick={() => selectSystem(isSelected ? null : (system.id as SystemId))}
                        aria-expanded={isSelected}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left"
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: system.color }}
                          aria-hidden
                        />
                        <Icon size={14} className="shrink-0 text-[var(--muted-foreground)]" />
                        <span className={cn(
                          "truncate text-[var(--foreground)]",
                          isSelected && "font-medium",
                          !visible && "opacity-50"
                        )}>
                          {system.name}
                        </span>
                        {partCount > 0 && (
                          <span className="ml-auto rounded-full bg-[var(--secondary)] px-1.5 py-0.5 text-[10px] tabular-nums text-[var(--muted-foreground)]">
                            {partCount}
                          </span>
                        )}
                      </button>

                      {visible && (
                        <button
                          type="button"
                          onClick={() => isolateSystem(isIsolated ? null : system.id)}
                          aria-label={`Isolate ${system.name} system`}
                          aria-pressed={isIsolated}
                          title={isIsolated ? "Isolated, click to restore" : "Isolate this system"}
                          className={cn(
                            "rounded-md p-1 transition-all duration-[var(--duration-base)]",
                            isIsolated
                              ? "bg-[var(--brand)] text-[var(--primary-foreground)] shadow-[var(--shadow-soft)]"
                              : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                          )}
                        >
                          <Focus size={12} />
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={showAllSystems}
                className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-xs font-medium text-[var(--muted-foreground)] transition-all duration-[var(--duration-base)] ease-[var(--ease-out-soft)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
              >
                Show all
              </button>
            </div>
            {[...dissectionEntries.values()].map(({ spec }) => (
              <button
                key={spec.id}
                type="button"
                onClick={() => {
                  enterDissection(spec.rootId);
                  onStructurePicked?.();
                }}
                className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--brand)] px-2 py-2 text-xs font-semibold text-[var(--primary-foreground)] shadow-[var(--shadow-soft)] transition-all hover:shadow-[var(--shadow-glow)]"
              >
                Dissect the {spec.noun}
              </button>
            ))}
          </div>

          {/* Section: Structures of the selected system */}
          {selectedSystemId ? (
            <StructureList
              key={selectedSystemId}
              title={systems.find((s) => s.id === selectedSystemId)?.name ?? "Structures"}
              entries={systemEntries}
              onSelect={pickFromSystem}
              emptyText="Loading the structure list…"
            />
          ) : (
            <p className="shrink-0 px-3.5 py-3 text-center text-xs text-[var(--muted-foreground)]">
              Select a system to browse its structures.
            </p>
          )}
        </>
      )}
    </aside>
  );
}

/**
 * Structures are rendered incrementally to keep large systems (e.g. arterial
 * with 639 concepts) responsive: this many items render initially and each
 * "Show more" click appends another batch.
 */
const PAGE_SIZE = 150;

/**
 * StructureList — a scrolling list of structures: either the selected system's
 * or the search results. The caller keys it by system or query, which resets
 * the pagination.
 */
function StructureList({
  title, entries, onSelect, emptyText, showSystem = false,
}: {
  title: string;
  entries: StructureEntry[];
  onSelect: (entry: StructureEntry, isSelected: boolean) => void;
  emptyText: string;
  showSystem?: boolean;
}) {
  const selectedStructureId = useAnatomyStore((s) => s.selectedStructureId);
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);

  // Render only the first `visibleCount` items; the rest arrive via "Show more".
  const visible = entries.slice(0, visibleCount);
  const remaining = entries.length - visible.length;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center justify-between gap-2 px-3.5 pb-1 pt-3">
        <h2 className="kyp-label truncate">{title}</h2>
        <span className="kyp-pill" aria-live="polite">{entries.length}</span>
      </div>
      <div className="kyp-scroll min-h-0 flex-1 overflow-y-auto p-2">
        <ul className="space-y-0.5">
          {visible.map((entry) => {
            const isSelected = selectedStructureId === entry.partId;
            return (
              <li key={entry.conceptId}>
                <button
                  type="button"
                  onClick={() => onSelect(entry, isSelected)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex w-full items-center gap-1 rounded-lg px-2 py-1 text-left text-sm transition-all duration-[var(--duration-base)] ease-[var(--ease-out-soft)]",
                    isSelected
                      ? "bg-[var(--brand-soft)] font-medium text-[var(--brand-ink)]"
                      : "text-[var(--foreground)] hover:bg-[var(--secondary)]"
                  )}
                  title={entry.name}
                >
                  <ChevronRight size={10} className="shrink-0 text-[var(--muted-foreground)]" />
                  <span className="min-w-0">
                    <span className="block truncate">{entry.name}</span>
                    {showSystem && (
                      <span className="block truncate text-[10px] font-normal text-[var(--muted-foreground)]">
                        {systems.find((s) => s.id === entry.systemId)?.name}
                      </span>
                    )}
                  </span>
                  {entry.pieces > 1 && (
                    <span className="ml-auto text-[10px] tabular-nums text-[var(--muted-foreground)]">
                      {entry.pieces}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        {entries.length === 0 && (
          <p className="py-4 text-center text-xs text-[var(--muted-foreground)]">{emptyText}</p>
        )}
      </div>
      {remaining > 0 && (
        <div className="shrink-0 border-t border-[var(--border)] p-2">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-xs font-medium text-[var(--muted-foreground)] transition-all duration-[var(--duration-base)] ease-[var(--ease-out-soft)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
          >
            Show more · {remaining} remaining
          </button>
        </div>
      )}
    </div>
  );
}
