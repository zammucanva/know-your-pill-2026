"use client";

import {
  RotateCcw, Maximize2, ArrowLeftRight,
} from "lucide-react";
import { useCameraStore, type ViewPreset, type ExplodePreset } from "@/lib/anatomy/store/camera-store";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { cn } from "@/lib/utils";

const VIEW_PRESETS: { id: ViewPreset; label: string }[] = [
  { id: "anterior", label: "Anterior" },
  { id: "posterior", label: "Posterior" },
  { id: "left", label: "Left" },
  { id: "right", label: "Right" },
  { id: "superior", label: "Superior" },
  { id: "inferior", label: "Inferior" },
];

const EXPLODE_PRESETS: { id: ExplodePreset; label: string }[] = [
  { id: "normal", label: "Normal" },
  { id: "systems", label: "Systems" },
  { id: "internal", label: "Internal" },
  { id: "full", label: "Full" },
];

const CHIP_BASE =
  "rounded-lg px-2 py-1 text-xs font-medium transition-all duration-[var(--duration-base)] ease-[var(--ease-out-soft)]";
const CHIP_ACTIVE =
  "bg-[var(--brand)] text-[var(--primary-foreground)] shadow-[var(--shadow-soft)]";
const CHIP_IDLE =
  "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]";

export function ViewportToolbar() {
  const viewPreset = useCameraStore((s) => s.viewPreset);
  const setViewPreset = useCameraStore((s) => s.setViewPreset);
  const reset = useCameraStore((s) => s.reset);
  const selectedStructureId = useAnatomyStore((s) => s.selectedStructureId);
  const setFocusTarget = useCameraStore((s) => s.setFocusTarget);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-start p-2 sm:p-3">
      <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2">
        <div className="glass-panel flex max-w-full flex-wrap items-center gap-1 rounded-xl p-1">
          {VIEW_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setViewPreset(preset.id)}
              aria-pressed={viewPreset === preset.id}
              title={preset.label + " view"}
              className={cn(
                CHIP_BASE,
                viewPreset === preset.id ? CHIP_ACTIVE : CHIP_IDLE
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="glass-panel flex items-center gap-1 rounded-xl p-1">
          {selectedStructureId && (
            <button
              type="button"
              onClick={() => setFocusTarget(selectedStructureId)}
              aria-label="Focus on selected structure"
              title="Focus on selected structure"
              className="rounded-lg p-1.5 text-[var(--muted-foreground)] transition-all duration-[var(--duration-base)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
            >
              <Maximize2 size={14} />
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            aria-label="Reset camera"
            title="Reset camera"
            className="rounded-lg p-1.5 text-[var(--muted-foreground)] transition-all duration-[var(--duration-base)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * ExplodeControls: the explode presets and slider.
 *
 * It sits below the viewport in normal flow rather than floating over it, so it can never cover the
 * model's feet or legs, whatever the width or height. The viewport above simply gets a little shorter.
 * On phones the presets fill the row and the slider gets its own full-width row, with 40px+ touch
 * targets, and the strip clears the home indicator through the safe-area inset.
 */
export function ExplodeControls() {
  const explodeLevel = useCameraStore((s) => s.explodeLevel);
  const setExplodeLevel = useCameraStore((s) => s.setExplodeLevel);
  const explodePreset = useCameraStore((s) => s.explodePreset);
  const setExplodePreset = useCameraStore((s) => s.setExplodePreset);

  return (
    <div className="flex shrink-0 justify-center px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1 sm:px-3">
      <div className="glass-panel flex w-full max-w-xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-xl px-2 py-1.5 sm:w-auto sm:px-3 sm:py-2">
        <ArrowLeftRight size={14} className="hidden text-[var(--muted-foreground)] sm:block" aria-hidden />
        <div className="flex w-full items-center gap-1 sm:w-auto">
          {EXPLODE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setExplodePreset(preset.id)}
              aria-pressed={explodePreset === preset.id}
              title={preset.label + " explode"}
              className={cn(
                CHIP_BASE,
                "flex min-h-10 flex-1 items-center justify-center sm:min-h-0 sm:flex-none",
                explodePreset === preset.id ? CHIP_ACTIVE : CHIP_IDLE
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="flex w-full items-center gap-2 py-2 sm:w-auto sm:py-0">
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={explodeLevel}
            onChange={(e) => setExplodeLevel(parseFloat(e.target.value))}
            aria-label="Explode level"
            className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--secondary)] accent-[var(--brand)] sm:h-1 sm:w-32 sm:flex-none"
          />
          <span className="w-10 text-right text-xs tabular-nums text-[var(--muted-foreground)]">
            {Math.round(explodeLevel * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
