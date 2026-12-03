import { BarChart3, LineChart } from "lucide-react";

import type { RunRecord } from "@/lib/kyp/progress/progress-store";
import type { TopicAccuracy } from "@/lib/kyp/analytics/topic-stats";
import { MIN_TOPIC_SAMPLE } from "@/lib/kyp/analytics/topic-stats";

/**
 * ProgressCharts: two simple pictures drawn from the learner's own
 * device-local practice history (nothing is sent anywhere).
 *
 *   1. Score per run: one point per finished quiz or test, oldest on
 *      the left. A line is only drawn from two runs onward.
 *   2. Accuracy by class: one bar per class, only for classes with at
 *      least MIN_TOPIC_SAMPLE answers (same minimum-sample rule as the
 *      tables on the page, so no noisy number is ever drawn).
 *
 * Pure SVG / CSS, no chart library. Server-safe (no hooks); it is
 * rendered by the client analytics page. Both charts also have a
 * text summary for screen readers, and the exact numbers stay in the
 * tables below them on the page.
 */

const W = 560;
const H = 180;
const PAD = { left: 36, right: 12, top: 12, bottom: 24 };

function shortDate(at: number): string {
  return new Date(at).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export function ScoreOverTimeChart({ runs }: { runs: RunRecord[] }) {
  // Store keeps newest first; draw oldest → newest.
  const ordered = runs
    .filter((r) => r.total > 0)
    .slice()
    .reverse();

  if (ordered.length === 0) return null;

  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i: number) =>
    PAD.left + (ordered.length === 1 ? innerW / 2 : (i / (ordered.length - 1)) * innerW);
  const y = (pct: number) => PAD.top + innerH - (pct / 100) * innerH;
  const points = ordered.map((r, i) => ({
    cx: x(i),
    cy: y(Math.round((r.correct / r.total) * 100)),
    pct: Math.round((r.correct / r.total) * 100),
    run: r,
  }));
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.cx},${p.cy}`).join(" ");

  const first = points[0];
  const last = points[points.length - 1];
  const summary =
    points.length === 1
      ? `One finished run so far: ${first.pct}% correct.`
      : `${points.length} finished runs, from ${first.pct}% on ${shortDate(first.run.at)} to ${last.pct}% on ${shortDate(last.run.at)}.`;

  return (
    <div>
      <p className="flex items-center gap-2 text-overline text-muted-foreground mb-4">
        <LineChart className="h-3.5 w-3.5" aria-hidden />
        Score per run
      </p>
      <div className="rounded-xl border border-border/60 bg-card/40 p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Score per run chart. ${summary}`}
          className="h-auto w-full"
        >
          {[0, 50, 100].map((g) => (
            <g key={g}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={y(g)}
                y2={y(g)}
                className="stroke-border"
                strokeWidth={1}
                strokeDasharray={g === 0 ? undefined : "3 4"}
              />
              <text
                x={PAD.left - 6}
                y={y(g) + 3}
                textAnchor="end"
                className="fill-muted-foreground"
                fontSize={10}
              >
                {g}%
              </text>
            </g>
          ))}
          {points.length > 1 && (
            <path
              d={path}
              fill="none"
              className="stroke-brand"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}
          {points.map((p, i) => (
            <circle key={`${p.run.at}-${i}`} cx={p.cx} cy={p.cy} r={4} className="fill-brand">
              <title>{`${shortDate(p.run.at)}: ${p.run.correct}/${p.run.total} correct (${p.pct}%)`}</title>
            </circle>
          ))}
          <text x={PAD.left} y={H - 6} className="fill-muted-foreground" fontSize={10}>
            {shortDate(first.run.at)}
          </text>
          {points.length > 1 && (
            <text
              x={W - PAD.right}
              y={H - 6}
              textAnchor="end"
              className="fill-muted-foreground"
              fontSize={10}
            >
              {shortDate(last.run.at)}
            </text>
          )}
        </svg>
      </div>
      <p className="mt-2 text-xs text-muted-foreground/70">
        {summary} Each dot is one finished quiz or test; hover a dot for its
        score. A line appears once you have two runs.
      </p>
    </div>
  );
}

export function ClassAccuracyBars({ classes }: { classes: TopicAccuracy[] }) {
  const shown = classes.filter((c) => c.enoughData);
  if (shown.length === 0) return null;
  const sorted = shown.slice().sort((a, b) => b.accuracy - a.accuracy);

  return (
    <div>
      <p className="flex items-center gap-2 text-overline text-muted-foreground mb-4">
        <BarChart3 className="h-3.5 w-3.5" aria-hidden />
        Accuracy by class, at a glance
      </p>
      <ul
        className="space-y-2 rounded-xl border border-border/60 bg-card/40 p-3 sm:p-4"
        aria-label="Accuracy by class bars"
      >
        {sorted.map((c) => (
          <li key={c.key} className="flex items-center gap-3 text-sm">
            <span className="w-32 shrink-0 truncate text-foreground sm:w-44" title={c.label}>
              {c.label}
            </span>
            <div
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted/60"
              role="img"
              aria-label={`${c.label}: ${c.accuracy}% correct over ${c.answered} answers`}
            >
              <div
                className="h-full rounded-full bg-brand/70"
                style={{ width: `${Math.max(2, c.accuracy)}%` }}
              />
            </div>
            <span className="w-10 shrink-0 text-right tabular-nums text-foreground/80">
              {c.accuracy}%
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground/70">
        Only classes with {MIN_TOPIC_SAMPLE}+ answers are drawn; the table
        below lists every class.
      </p>
    </div>
  );
}
