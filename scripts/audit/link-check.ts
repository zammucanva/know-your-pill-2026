/**
 * Link verification for the static export in out/.
 *
 *   bun run build:export-clean
 *   bun scripts/audit/link-check.ts              internal links + assets
 *   bun scripts/audit/link-check.ts --external   also request every external URL
 *   bun scripts/audit/link-check.ts --check      exit 1 if an internal link is broken
 *
 * Writes reports/ecosystem/link-registry.json and link-report.md.
 * Read-only: it never edits or removes a link.
 */
import { readdirSync, statSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join, relative } from "path";
import { drugs } from "../../src/lib/kyp/data/drugs/index";
import { diseases } from "../../src/lib/kyp/data/diseases/index";
import { substancePages } from "../../src/lib/kyp/data/substances";
import { searchIndexGenerated } from "../../src/lib/kyp/data/search-index-generated";
import { psychiatryCourses } from "../../src/lib/kyp/data/psychiatry-courses";

const ROOT = join(import.meta.dir, "..", "..");
const OUT = join(ROOT, "out");
const BASE = "/know-your-pill-2026";
const external = process.argv.includes("--external");
const check = process.argv.includes("--check");
const today = new Date().toISOString().slice(0, 10);

if (!existsSync(join(OUT, "index.html"))) {
  console.error("out/ is missing. Run: bun run build:export-clean");
  process.exit(2);
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const htmlFiles = walk(OUT).filter((f) => f.endsWith(".html"));
const routeOf = (file: string) => {
  const r = "/" + relative(OUT, file).replace(/\\/g, "/").replace(/index\.html$/, "").replace(/\.html$/, "");
  return r.length > 1 ? r.replace(/\/$/, "") : "/";
};

interface Page {
  route: string;
  hasMain: boolean;
  ids: Set<string>;
  links: { href: string; text: string }[];
  assets: string[];
  /** Visible text outside any <a>, for unlinked-mention counting. */
  unlinkedText: string;
}

const pages = new Map<string, Page>();
for (const file of htmlFiles) {
  const route = routeOf(file);
  if (route === "/404" || route === "/_not-found") continue;
  const html = readFileSync(file, "utf8").replace(/<script\b[\s\S]*?<\/script>/g, " ").replace(/<style\b[\s\S]*?<\/style>/g, " ");
  const body = html.slice(Math.max(0, html.indexOf("<body")));
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1])));
  const links = [...body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].flatMap((m) => {
    const href = /\shref="([^"]*)"/.exec(m[1])?.[1];
    if (href === undefined) return [];
    const text = decode(m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()).slice(0, 120);
    return [{ href: decode(href), text }];
  });
  const assets = [...body.matchAll(/<(?:img|source|video|audio)\b[^>]*?\ssrc="([^"]+)"/g)].map((m) => decode(m[1]));
  const main = /<main\b[\s\S]*<\/main>/.exec(body)?.[0] ?? body;
  const unlinkedText = decode(main.replace(/<a\b[\s\S]*?<\/a>/g, " ").replace(/<(nav|footer|header)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " "));
  pages.set(route, { route, hasMain: body.includes("<main"), ids, links, assets, unlinkedText });
}

const stripBase = (p: string) => (p === BASE ? "/" : p.startsWith(BASE + "/") ? p.slice(BASE.length) : p);
const fileExists = (path: string) => {
  const p = join(OUT, decodeURIComponent(path));
  return existsSync(p) && statSync(p).isFile();
};

type Status = "ok" | "missing-route" | "missing-anchor";
/** Resolve a site-relative href seen on `from`. */
function resolve(from: string, href: string): { to: string; status: Status } {
  const url = new URL(href, `https://kyp.local${from === "/" ? "/" : from + "/"}`);
  const path = stripBase(url.pathname).replace(/\/+$/, "") || "/";
  const hash = decodeURIComponent(url.hash.slice(1));
  const to = path + (hash ? `#${hash}` : "");
  const page = pages.get(path);
  if (!page) return { to, status: fileExists(path) ? "ok" : "missing-route" };
  // The skip link's script focuses <main>, so it works without a matching id.
  // Synapse Studio reads the hash itself, and the dashboard renders its
  // sections after sign-in (Studio behaviour checked in a browser 2026-12-01).
  const handled =
    hash === "top" ||
    (hash === "main-content" && page.hasMain) ||
    (path === "/synapse-studio" && drugs.some((d) => d.slug === hash || hash === "naloxone")) ||
    (path === "/dashboard" && (hash === "saved" || hash === "recently-visited"));
  if (hash && !handled && !page.ids.has(hash)) return { to, status: "missing-anchor" };
  return { to, status: "ok" };
}

// ── Internal links ──────────────────────────────────────────────────────
const internal = new Map<string, { to: string; status: Status; type: string; origin: Set<string>; sources: Set<string> }>();
const externalLinks = new Map<string, { url: string; texts: Set<string>; sources: Set<string>; kind: Set<string> }>();
const linkType = (to: string) =>
  to.startsWith("/drugs/class/") ? "drug-class" :
  /^\/drugs\/[^#]/.test(to) ? "drug-profile" :
  to.startsWith("/diseases/") ? "disease" :
  to.startsWith("/substances/") ? "substance" :
  to.startsWith("/psychiatry/") ? "psychiatry" :
  to.includes("#") ? "section-anchor" : "page";

function addInternal(source: string, href: string, origin: string) {
  if (/^(tel:|mailto:|https?:)/.test(href)) return;
  const { to, status } = resolve(source, href);
  const e = internal.get(to) ?? { to, status, type: linkType(to), origin: new Set(), sources: new Set() };
  e.origin.add(origin);
  e.sources.add(source);
  internal.set(to, e);
}
function addExternal(source: string, url: string, text: string, kind: string) {
  const e = externalLinks.get(url) ?? { url, texts: new Set(), sources: new Set(), kind: new Set() };
  if (text) e.texts.add(text);
  e.sources.add(source);
  e.kind.add(kind);
  externalLinks.set(url, e);
}

let anchorCount = 0;
for (const page of pages.values()) {
  for (const { href, text } of page.links) {
    anchorCount++;
    if (/^(mailto:|tel:)/.test(href)) continue;
    if (/^https?:\/\//.test(href)) addExternal(page.route, href, text, "rendered-link");
    else if (href) addInternal(page.route, href, "rendered-link");
  }
}

// Links that only exist after client rendering: take them from the data.
for (const item of searchIndexGenerated) addInternal("/", item.href, "search-index");
for (const c of psychiatryCourses)
  for (const n of c.knowledgeGraph) addInternal(`/psychiatry/${c.slug}`, n.href, "course-knowledge-graph");
for (const d of [...drugs, ...diseases])
  for (const n of d.knowledgeGraph ?? [])
    addInternal(`/${"genericName" in d ? "drugs" : "diseases"}/${d.slug}`, n.href, "record-knowledge-graph");

for (const d of drugs)
  for (const r of Object.values(d.references).flat())
    if (r.url && /^https?:/.test(r.url)) addExternal(`/drugs/${d.slug}`, r.url, r.source, "drug-reference");

// ── Wrong-entity check: link text is exactly a medicine name ────────────
const drugByName = new Map(drugs.map((d) => [d.genericName.toLowerCase(), d.slug]));
const wrongEntity: { source: string; text: string; href: string; expected: string }[] = [];
for (const page of pages.values())
  for (const { href, text } of page.links) {
    const slug = drugByName.get(text.toLowerCase());
    if (!slug) continue;
    const { to } = resolve(page.route, href);
    if (to !== `/drugs/${slug}` && !to.startsWith(`/drugs/${slug}#`) && !to.startsWith("#") && !to.startsWith(page.route + "#"))
      wrongEntity.push({ source: page.route, text, href: to, expected: `/drugs/${slug}` });
  }

// ── Links nested inside links or buttons (invalid HTML) ─────────────────
const nested: { source: string; count: number }[] = [];
for (const file of htmlFiles) {
  const body = readFileSync(file, "utf8").replace(/<script\b[\s\S]*?<\/script>/g, " ");
  let depth = 0;
  let count = 0;
  for (const m of body.matchAll(/<(\/?)(a|button)(?=[\s>])/g)) {
    if (m[1]) depth = Math.max(0, depth - 1);
    else {
      if (depth > 0 && m[2] === "a") count++;
      depth++;
    }
  }
  if (count) nested.push({ source: routeOf(file), count });
}

// ── Assets ──────────────────────────────────────────────────────────────
const brokenAssets: { source: string; src: string }[] = [];
for (const page of pages.values())
  for (const src of page.assets) {
    if (/^(data:|https?:|blob:)/.test(src)) continue;
    let path = stripBase(new URL(src, "https://kyp.local/").pathname);
    if (path.startsWith("/_next/image")) continue;
    if (!fileExists(path)) brokenAssets.push({ source: page.route, src: path });
  }

// ── Medicine mentions that are not links ────────────────────────────────
const names = drugs.map((d) => d.genericName).sort((a, b) => b.length - a.length);
const mentionRe = new RegExp(
  `(?<![\\p{L}\\p{N}-])(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}]|-\\p{L})`,
  "giu"
);
const area = (route: string) => "/" + (route.split("/")[1] ?? "");
const mentions: Record<string, { pages: number; linked: number; unlinked: number }> = {};
for (const page of pages.values()) {
  const a = (mentions[area(page.route)] ??= { pages: 0, linked: 0, unlinked: 0 });
  a.pages++;
  // A page naming its own medicine is not a missing link.
  const self = page.route.startsWith("/drugs/") ? drugs.find((d) => `/drugs/${d.slug}` === page.route)?.genericName.toLowerCase() : undefined;
  a.unlinked += [...page.unlinkedText.matchAll(mentionRe)].filter((m) => m[1].toLowerCase() !== self).length;
  a.linked += page.links.filter((l) => drugByName.has(l.text.toLowerCase())).length;
}

// ── Orphans: built routes nothing links to ──────────────────────────────
const linkedRoutes = new Set([...internal.values()].filter((e) => e.origin.has("rendered-link")).map((e) => e.to.split("#")[0]));
const orphans = [...pages.keys()].filter((r) => r !== "/" && !linkedRoutes.has(r)).sort();

// ── External availability ───────────────────────────────────────────────
type ExtResult = { status: string; code?: number; finalUrl?: string };
const results = new Map<string, ExtResult>();
/** fetch can ignore its abort signal while connecting, so race a plain timer too. */
const within = <T>(ms: number, work: Promise<T>) =>
  Promise.race([work, new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms))]);

async function probe(url: string): Promise<ExtResult> {
  let result: ExtResult = { status: "unreachable" };
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await within(
        20_000,
        fetch(url, {
          method,
          redirect: "follow",
          signal: AbortSignal.timeout(20_000),
          headers: { "user-agent": "Mozilla/5.0 (compatible; link-checker)", accept: "text/html,*/*" },
        })
      );
      void res.body?.cancel().catch(() => {});
      if (res.ok) return { status: res.redirected ? "redirect" : "ok", code: res.status, finalUrl: res.redirected ? res.url : undefined };
      // 401/403/429 usually mean "automated clients refused", not "gone".
      const status = [401, 403, 429].includes(res.status) ? "blocked-to-bots" : res.status === 404 || res.status === 410 ? "not-found" : "error";
      result = { status, code: res.status };
    } catch {
      result = { status: "unreachable" };
    }
  }
  return result;
}
if (external) {
  const queue = [...externalLinks.keys()];
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      for (let url = queue.pop(); url; url = queue.pop()) results.set(url, await probe(url));
    })
  );
}

// ── Output ──────────────────────────────────────────────────────────────
const manualPath = join(ROOT, "reports/ecosystem/manual-link-checks.json");
const manual: { url: string; checkedOn: string; result: string }[] = existsSync(manualPath)
  ? JSON.parse(readFileSync(manualPath, "utf8"))
  : [];
const internalList = [...internal.values()]
  .sort((a, b) => a.to.localeCompare(b.to))
  .map((e) => ({ to: e.to, type: e.type, status: e.status, foundIn: [...e.origin].sort(), sourceCount: e.sources.size, sampleSources: [...e.sources].sort().slice(0, 5) }));
const externalList = [...externalLinks.values()]
  .sort((a, b) => a.url.localeCompare(b.url))
  .map((e) => ({
    url: e.url,
    purpose: [...e.texts].sort()[0] ?? "",
    sourceType: [...e.kind].sort(),
    sourceCount: e.sources.size,
    sampleSources: [...e.sources].sort().slice(0, 5),
    checkedOn: external ? today : null,
    ...(results.get(e.url) ?? { status: "not-checked" }),
  }));

const broken = internalList.filter((e) => e.status !== "ok");
const extCounts: Record<string, number> = {};
for (const e of externalList) extCounts[e.status] = (extCounts[e.status] ?? 0) + 1;

const summary = {
  generatedOn: today,
  builtPages: pages.size,
  renderedAnchors: anchorCount,
  internalDestinations: internalList.length,
  internalOk: internalList.length - broken.length,
  missingRoute: broken.filter((e) => e.status === "missing-route").length,
  missingAnchor: broken.filter((e) => e.status === "missing-anchor").length,
  externalUrls: externalList.length,
  external: extCounts,
  brokenAssets: brokenAssets.length,
  wrongEntityLinks: wrongEntity.length,
  orphanPages: orphans.length,
  pagesWithNestedLinks: nested.length,
  medicineMentionsByArea: mentions,
};

const outDir = join(ROOT, "reports/ecosystem");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "link-registry.json"), JSON.stringify({ summary, internal: internalList, external: externalList, brokenAssets, wrongEntity, orphans, nested }, null, 1) + "\n");

const row = (cells: (string | number)[]) => `| ${cells.map((c) => String(c).replace(/\|/g, "\\|")).join(" | ")} |`;
const problemExternal = externalList.filter((e) => !["ok", "not-checked"].includes(e.status));
const md = [
  "# KYP link verification report",
  "",
  `Generated ${today} by \`bun scripts/audit/link-check.ts${external ? " --external" : ""}\` from the static export. Full data: \`link-registry.json\`.`,
  "",
  "## Summary",
  "",
  row(["Measure", "Value"]), row(["---", "---"]),
  row(["Built pages scanned", pages.size]),
  row(["Rendered links scanned", anchorCount]),
  row(["Internal destinations resolving", `${summary.internalOk} / ${summary.internalDestinations}`]),
  row(["Missing route", summary.missingRoute]),
  row(["Missing in-page anchor (in static HTML)", summary.missingAnchor]),
  row(["Broken image or media files", brokenAssets.length]),
  row(["Medicine-name links pointing elsewhere", wrongEntity.length]),
  row(["Pages with a link nested in a link or button", nested.length]),
  row(["Built pages with no incoming rendered link", orphans.length]),
  row(["Distinct external URLs", externalList.length]),
  ...Object.entries(extCounts).sort().map(([k, v]) => row([`External: ${k}`, `${v} / ${externalList.length}`])),
  "",
  "A static-HTML check cannot see content that only appears after JavaScript runs. A missing anchor needs a browser check before it is called broken. `blocked-to-bots` means the site refused an automated request, not that the page is gone.",
  "",
  "## Medicine names in page text",
  "",
  "Counts exact generic names in `<main>` text of the built pages. A page naming its own medicine is not counted. Every mention is counted, including repeats; a linking component should link the first mention only, so the unlinked figure is an upper bound, not a target.",
  "",
  row(["Area", "Pages", "Links whose text is a medicine name", "Unlinked mentions"]), row(["---", "---", "---", "---"]),
  ...Object.entries(mentions).sort((a, b) => b[1].unlinked - a[1].unlinked).map(([k, v]) => row([k, v.pages, v.linked, v.unlinked])),
  "",
  "## Internal problems",
  "",
  ...(broken.length
    ? [row(["Destination", "Problem", "Found in", "Source pages", "Example source"]), row(["---", "---", "---", "---", "---"]),
       ...broken.map((e) => row([e.to, e.status, e.foundIn.join(", "), e.sourceCount, e.sampleSources[0]]))]
    : ["None."]),
  "",
  "## Medicine-name links pointing elsewhere",
  "",
  ...(wrongEntity.length
    ? [row(["Source", "Link text", "Goes to", "Medicine record"]), row(["---", "---", "---", "---"]),
       ...wrongEntity.slice(0, 100).map((w) => row([w.source, w.text, w.href, w.expected]))]
    : ["None."]),
  "",
  "## Pages with no incoming rendered link",
  "",
  ...(orphans.length ? orphans.map((o) => `- ${o}`) : ["None."]),
  "",
  "## External URLs checked by hand",
  "",
  row(["URL", "Checked", "Result"]), row(["---", "---", "---"]),
  ...manual.map((m) => row([m.url, m.checkedOn, m.result])),
  "",
  "A failed automated request that is not listed here has not been confirmed in a browser.",
  "",
  "## External URLs that did not return a plain success",
  "",
  ...(external
    ? problemExternal.length
      ? [row(["URL", "Result", "Code", "Redirects to", "Used by"]), row(["---", "---", "---", "---", "---"]),
         ...problemExternal.map((e) => row([e.url, e.status, e.code ?? "", e.finalUrl ?? "", `${e.sourceCount} (${e.sampleSources[0]})`]))]
      : ["None."]
    : ["Not checked in this run."]),
  "",
].join("\n");
writeFileSync(join(outDir, "link-report.md"), md);
console.log(JSON.stringify(summary, null, 1));
// Abandoned requests would otherwise keep the process alive.
process.exit(check && (summary.missingRoute || brokenAssets.length || nested.length) ? 1 : 0);
