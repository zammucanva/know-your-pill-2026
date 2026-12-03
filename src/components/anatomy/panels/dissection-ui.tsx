"use client";

import * as React from "react";
import {
  Eye, EyeOff, Focus, Ghost, ChevronRight, ChevronDown, X, Scissors, Undo2, Maximize2, FolderOpen,
} from "lucide-react";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { useCameraStore } from "@/lib/anatomy/store/camera-store";
import { LEVEL_STOPS, useDissectionStore } from "@/lib/anatomy/store/dissection-store";
import { pathTo } from "@/lib/anatomy/catalogue/build";
import type { CatalogueNode } from "@/lib/anatomy/catalogue/types";
import { cn } from "@/lib/utils";

const CHIP_BASE =
  "rounded-lg px-2 py-1 text-xs font-medium transition-all duration-[var(--duration-base)] ease-[var(--ease-out-soft)]";
const CHIP_ACTIVE = "bg-[var(--brand)] text-[var(--primary-foreground)] shadow-[var(--shadow-soft)]";
const CHIP_IDLE = "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]";

/** Pick a mesh node in 3D: select its part and fly the camera to where it is drawn. */
function pickNode(node: CatalogueNode) {
  useDissectionStore.getState().selectNode(node.id);
  if (node.kind !== "mesh") return;
  useAnatomyStore.getState().selectStructure(node.partIds[0]);
  useCameraStore.getState().setFocusTarget(node.partIds[0]);
}

/** The catalogue node of the part selected in the viewer, if it belongs to the dissection. */
function useSelectedNode(): CatalogueNode | null {
  const partId = useAnatomyStore((s) => s.selectedStructureId);
  const catalogue = useDissectionStore((s) => s.catalogue);
  if (!partId || !catalogue) return null;
  const id = catalogue.nodeOfPart.get(partId);
  return id ? catalogue.nodes.get(id) ?? null : null;
}

/** Left panel while dissecting: the part-of tree with hide, ghost and isolate on every row. */
export function DissectionPanel({ onStructurePicked }: { onStructurePicked?: () => void }) {
  const catalogue = useDissectionStore((s) => s.catalogue);
  const rootId = useDissectionStore((s) => s.rootId);
  const exit = useDissectionStore((s) => s.exit);
  const showAll = useDissectionStore((s) => s.showAll);
  const selected = useSelectedNode();
  if (!catalogue || !rootId) return null;
  const root = catalogue.nodes.get(rootId)!;

  return (
    <aside className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-soft)]">
      <div className="shrink-0 border-b border-[var(--border)] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="kyp-label flex items-center gap-1.5">
            <Scissors size={12} aria-hidden /> Dissecting
          </h2>
          <button
            type="button"
            onClick={exit}
            className="flex items-center gap-1 rounded-md px-1.5 py-1 text-xs text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
          >
            <X size={12} aria-hidden /> Exit
          </button>
        </div>
        <p className="mt-1 font-serif text-lg font-semibold text-[var(--foreground)]">{root.name}</p>
        <button
          type="button"
          onClick={showAll}
          className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
        >
          Show everything again
        </button>
      </div>
      <div className="kyp-scroll min-h-0 flex-1 overflow-y-auto p-2">
        <ul role="tree" aria-label={`${root.name} structures`}>
          {root.childIds.map((id) => (
            <TreeRow key={id} node={catalogue.nodes.get(id)!} depth={0} selectedId={selected?.id ?? null} onPicked={onStructurePicked} />
          ))}
        </ul>
      </div>
      <p className="shrink-0 border-t border-[var(--border)] px-3.5 py-2 text-[10px] leading-snug text-[var(--muted-foreground)]">
        Structures shown are the ones with 3D geometry in the model. Names and groupings are educational and have not been checked by a medical reviewer.
      </p>
    </aside>
  );
}

function TreeRow({
  node, depth, selectedId, onPicked,
}: {
  node: CatalogueNode;
  depth: number;
  selectedId: string | null;
  onPicked?: () => void;
}) {
  const catalogue = useDissectionStore((s) => s.catalogue)!;
  const open = useDissectionStore((s) => s.openRows.has(node.id));
  const toggleRow = useDissectionStore((s) => s.toggleRow);
  const hidden = useDissectionStore((s) => s.hiddenNodeIds.has(node.id));
  const ghosted = useDissectionStore((s) => s.ghostNodeIds.has(node.id));
  const isolated = useDissectionStore((s) => s.isolatedNodeId === node.id);
  const toggleHidden = useDissectionStore((s) => s.toggleHidden);
  const toggleGhost = useDissectionStore((s) => s.toggleGhost);
  const isolate = useDissectionStore((s) => s.isolate);
  const hasChildren = node.childIds.length > 0;
  const isSelected = selectedId === node.id;
  const iconBtn =
    "rounded p-1 text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]";

  return (
    <li role="treeitem" aria-expanded={hasChildren ? open : undefined} aria-selected={isSelected}>
      <div
        className={cn(
          "group flex items-center gap-0.5 rounded-lg py-0.5 pr-1 text-sm",
          isSelected ? "bg-[var(--brand-soft)] text-[var(--brand-ink)]" : "hover:bg-[var(--secondary)]",
          (hidden || ghosted) && "opacity-60"
        )}
        style={{ paddingLeft: depth * 12 + 4 }}
      >
        {hasChildren ? (
          <button
            type="button"
            onClick={() => toggleRow(node.id)}
            aria-label={`${open ? "Collapse" : "Expand"} ${node.name}`}
            className={iconBtn}
          >
            {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
        ) : (
          <span className="w-6" aria-hidden />
        )}
        <button
          type="button"
          onClick={() => {
            if (node.kind === "mesh") {
              pickNode(node);
              onPicked?.();
            } else {
              useDissectionStore.getState().selectNode(node.id);
              if (hasChildren) toggleRow(node.id);
            }
          }}
          className="min-w-0 flex-1 truncate text-left"
          title={node.latinName ? `${node.name} (${node.latinName})` : node.name}
        >
          {node.name}
          {node.kind === "group" && (
            <span className="ml-1 text-[10px] text-[var(--muted-foreground)]">{node.childIds.length}</span>
          )}
        </button>
        <button type="button" onClick={() => toggleHidden(node.id)} aria-pressed={hidden} aria-label={`${hidden ? "Show" : "Hide"} ${node.name}`} title={hidden ? "Show" : "Hide"} className={iconBtn}>
          {hidden ? <EyeOff size={12} /> : <Eye size={12} />}
        </button>
        <button type="button" onClick={() => toggleGhost(node.id)} aria-pressed={ghosted} aria-label={`Ghost ${node.name}`} title="Ghost (see-through)" className={cn(iconBtn, ghosted && "text-[var(--brand)]")}>
          <Ghost size={12} />
        </button>
        <button type="button" onClick={() => isolate(node.id)} aria-pressed={isolated} aria-label={`Isolate ${node.name}`} title="Isolate" className={cn(iconBtn, isolated && "text-[var(--brand)]")}>
          <Focus size={12} />
        </button>
      </div>
      {hasChildren && open && (
        <ul role="group">
          {node.childIds.map((id) => (
            <TreeRow key={id} node={catalogue.nodes.get(id)!} depth={depth + 1} selectedId={selectedId} onPicked={onPicked} />
          ))}
        </ul>
      )}
    </li>
  );
}

const stopsFor = (partsLabel: string): { label: string; level: number }[] => [
  { label: "Assembled", level: LEVEL_STOPS.assembled },
  { label: partsLabel, level: LEVEL_STOPS.bones },
  { label: "Components", level: LEVEL_STOPS.components },
];

/** Bottom bar while dissecting, in place of the explode controls. */
export function DissectionControls() {
  const level = useDissectionStore((s) => s.level);
  const setLevel = useDissectionStore((s) => s.setLevel);
  const reassemble = useDissectionStore((s) => s.reassemble);
  const reassembleAll = useDissectionStore((s) => s.reassembleAll);
  const toggleExpanded = useDissectionStore((s) => s.toggleExpanded);
  const frame = useDissectionStore((s) => s.frame);
  const exit = useDissectionStore((s) => s.exit);
  const plan = useDissectionStore((s) => s.plan);
  const spec = useDissectionStore((s) => s.spec);
  const noun = spec?.noun ?? "structure";
  const STOPS = stopsFor(spec?.partsLabel ?? "Parts");
  const expanded = useDissectionStore((s) => s.expandedNodeIds);
  const node = useSelectedNode();
  const placed = node ? plan?.byNode.get(node.id) : undefined;
  // A resident (a tooth, an ossicle) is opened through the bone that holds it.
  const boneId = placed ? placed.holder ?? node!.id : null;
  const hasResidents = !!boneId && [...(plan?.byNode.values() ?? [])].some((p) => p.holder === boneId);
  const stopFor = STOPS.reduce((best, s) => (Math.abs(s.level - level) < Math.abs(best.level - level) ? s : best));
  const action =
    "flex min-h-9 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-0";

  return (
    <div className="flex shrink-0 justify-center px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1 sm:px-3">
      <div className="glass-panel flex w-full max-w-2xl flex-col gap-1.5 rounded-xl px-2 py-1.5 sm:px-3 sm:py-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <div className="flex w-full items-center gap-1 sm:w-auto">
            {STOPS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setLevel(s.level)}
                aria-pressed={stopFor.label === s.label}
                className={cn(CHIP_BASE, "flex min-h-10 flex-1 items-center justify-center sm:min-h-0 sm:flex-none", stopFor.label === s.label ? CHIP_ACTIVE : CHIP_IDLE)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="flex w-full items-center gap-2 py-2 sm:w-auto sm:flex-1 sm:py-0">
            <input
              type="range" min={0} max={1} step={0.01} value={level}
              onChange={(e) => setLevel(parseFloat(e.target.value))}
              aria-label="Dissection level"
              className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--secondary)] accent-[var(--brand)] sm:h-1"
            />
            <span className="w-10 text-right text-xs tabular-nums text-[var(--muted-foreground)]">{Math.round(level * 100)}%</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" className={action} disabled={!node || !placed} onClick={() => node && reassemble(node.id)} title="Put the selected structure back in place">
            <Undo2 size={12} aria-hidden /> Reassemble selected
          </button>
          <button type="button" className={action} disabled={!hasResidents} onClick={() => boneId && toggleExpanded(boneId)} aria-pressed={!!boneId && expanded.has(boneId)} title="Open the structures held by the selected part (teeth, leaflets, papillary muscles, ...)">
            <FolderOpen size={12} aria-hidden /> {boneId && expanded.has(boneId) ? "Close contents" : "Open contents"}
          </button>
          <button type="button" className={action} onClick={reassembleAll} title="Put every part back in place">
            <Undo2 size={12} aria-hidden /> Reassemble {noun}
          </button>
          <button type="button" className={action} onClick={frame} title="Frame the whole dissection">
            <Maximize2 size={12} aria-hidden /> Frame
          </button>
          <button type="button" className={cn(action, "ml-auto")} onClick={exit} title="Back to the complete body">
            <X size={12} aria-hidden /> Exit
          </button>
        </div>
      </div>
    </div>
  );
}

/** Details of the selected structure, in the inspector while dissecting. */
export function DissectionInfo() {
  const catalogue = useDissectionStore((s) => s.catalogue);
  const noun = useDissectionStore((s) => s.spec?.noun ?? "structure");
  const node = useSelectedNode();
  if (!catalogue || !node) return null;
  const path = pathTo(catalogue, node.id);
  const children = node.childIds.map((id) => catalogue.nodes.get(id)!).filter(Boolean);
  const holder = node.residesIn ? catalogue.nodes.get(node.residesIn) : null;
  const row = "flex justify-between gap-3 text-xs";
  return (
    <section className="mb-5" aria-label="Dissection details">
      <h3 className="kyp-label mb-2">Place in the {noun}</h3>
      <p className="mb-2 text-xs text-[var(--muted-foreground)]">{path.map((n) => n.name).join(" › ")}</p>
      <dl className="space-y-1">
        {node.latinName && (
          <div className={row}><dt className="text-[var(--muted-foreground)]">Latin</dt><dd className="italic">{node.latinName}</dd></div>
        )}
        {node.side && <div className={row}><dt className="text-[var(--muted-foreground)]">Side</dt><dd className="capitalize">{node.side}</dd></div>}
        {node.classification && <div className={row}><dt className="text-[var(--muted-foreground)]">Type</dt><dd className="text-right">{node.classification}</dd></div>}
        {holder && <div className={row}><dt className="text-[var(--muted-foreground)]">Sits in</dt><dd className="text-right">{holder.name}</dd></div>}
      </dl>
      {children.length > 0 && (
        <div className="mt-2">
          <p className="mb-1 text-[11px] font-medium text-[var(--muted-foreground)]">Contains</p>
          <ul className="space-y-1">
            {children.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => pickNode(c)} className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-left text-xs hover:border-[var(--brand)]/40">
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-2 text-[10px] italic leading-snug text-[var(--muted-foreground)]">
        Names, Latin terms and groupings are educational and have not been checked by a medical reviewer.
      </p>
    </section>
  );
}
