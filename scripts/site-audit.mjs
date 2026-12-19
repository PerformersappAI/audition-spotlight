// Site search audit — measures only, changes nothing.
//
// Builds a private copy of the site (same commands as `npm run build`, but into
// node_modules/.cache/site-audit so dist/ and dist-server/ are left alone), then
// reads the prerendered HTML of every route — the HTML a crawler receives — and
// writes:
//   audit/site-audit.csv             one row per route
//   audit/site-audit-duplicates.csv  every duplicate title / description group
//   audit/site-audit-summary.md      headline counts and how each was measured
//
// Usage:
//   node scripts/site-audit.mjs              fresh build, then audit
//   node scripts/site-audit.mjs --no-build   audit the last private build again
//   node scripts/site-audit.mjs --dist <dir> audit an existing built folder
//
// Not part of `npm run build`.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { matchRoutes } from "react-router";

const ROOT = process.cwd();
const SITE = "https://filmmakergenius.com";
const SITE_HOSTS = new Set(["filmmakergenius.com", "www.filmmakergenius.com"]);
const OUT = path.join(ROOT, "audit");
const args = process.argv.slice(2);
const distArg = args.includes("--dist") ? args[args.indexOf("--dist") + 1] : null;
const BUILD = path.join(ROOT, "node_modules/.cache/site-audit");
const DIST = distArg ? path.resolve(distArg) : path.join(BUILD, "dist");

// ---------- 1. build (private copy) ----------
function run(cmd, cmdArgs, opts, label) {
  console.log(`[site-audit] ${label}…`);
  const r = spawnSync(cmd, cmdArgs, { encoding: "utf8", maxBuffer: 1 << 28, ...opts });
  fs.writeFileSync(path.join(BUILD, `${label.replace(/\W+/g, "-")}.log`), (r.stdout || "") + (r.stderr || ""));
  if (r.status !== 0) {
    console.error((r.stdout || "").slice(-2000), (r.stderr || "").slice(-2000));
    throw new Error(`[site-audit] ${label} failed`);
  }
  return r.stdout || "";
}
let prerenderLog = "";
if (!distArg && !args.includes("--no-build")) {
  fs.rmSync(BUILD, { recursive: true, force: true });
  fs.mkdirSync(BUILD, { recursive: true });
  const bin = (n) => path.join(ROOT, "node_modules/.bin", n);
  run(bin("vite"), ["build", "--outDir", path.join(BUILD, "dist"), "--emptyOutDir"], { cwd: ROOT }, "client build");
  run(bin("vite"), ["build", "--ssr", "src/entry-server.tsx", "--outDir", path.join(BUILD, "dist-server"), "--emptyOutDir"], { cwd: ROOT }, "server build");
  // The real prerender script, unmodified; it writes to ./dist relative to where it runs.
  prerenderLog = run(bin("tsx"), [path.join(ROOT, "scripts/prerender.mjs")], {
    cwd: BUILD,
    env: { ...process.env, TSX_TSCONFIG_PATH: path.join(ROOT, "tsconfig.json") },
  }, "prerender");
} else if (fs.existsSync(path.join(BUILD, "prerender.log")) && !distArg) {
  prerenderLog = fs.readFileSync(path.join(BUILD, "prerender.log"), "utf8");
}
if (!fs.existsSync(path.join(DIST, "index.html"))) {
  throw new Error(`[site-audit] no built site at ${DIST}`);
}

// ---------- 2. route table from source (only used for the component column and route discovery) ----------
function readRoutes(file) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  const out = [];
  const re = /<Route\s+path="([^"]+)"\s+element=\{/g;
  let m;
  while ((m = re.exec(src))) {
    let i = re.lastIndex, depth = 1;
    while (i < src.length && depth > 0) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}") depth--;
      i++;
    }
    const expr = src.slice(re.lastIndex, i - 1);
    const tags = [...expr.matchAll(/<([A-Z]\w*)/g)].map((t) => t[1]).filter((t) => t !== "ToolSeo");
    const nav = expr.match(/<Navigate\s+to="([^"]+)"/);
    out.push({
      path: m[1],
      component: nav ? `Navigate → ${nav[1]}` : tags.join(" > "),
      redirect: nav ? nav[1] : null,
    });
  }
  const total = (src.match(/<Route\s/g) || []).length;
  return { routes: out, unparsed: total - out.length };
}
const app = readRoutes("src/App.tsx");
const eager = readRoutes("src/AppRoutes.eager.tsx");
// Account-only addresses are added to the prerender route file from a list, not written out one by one.
const privateSrc = fs.existsSync(path.join(ROOT, "src/lib/privateRoutes.ts")) ? fs.readFileSync(path.join(ROOT, "src/lib/privateRoutes.ts"), "utf8") : "";
const privatePaths = new Set([...privateSrc.matchAll(/\{\s*path:\s*"([^"]+)"/g)].map((m) => m[1]));
for (const p of privatePaths) eager.routes.unshift({ path: p, component: "PrivatePagePlaceholder", redirect: null });
const dedupe = (list) => { const seen = new Set(); return list.filter((r) => !seen.has(r.path) && seen.add(r.path)); };
const appObjs = dedupe(app.routes).map((r) => ({ path: r.path, handle: r }));
const eagerObjs = dedupe(eager.routes).map((r) => ({ path: r.path, handle: r }));
const matchIn = (objs, p) => { const m = matchRoutes(objs, p); return m ? m[m.length - 1].route.handle : null; };
const duplicatePatterns = [...new Set(app.routes.map((r) => r.path).filter((p, i, a) => a.indexOf(p) !== i))];

// ---------- 3. tiny HTML reader (React's server output is well-formed) ----------
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–", hellip: "…", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", copy: "©" };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e) => {
  if (e[0] === "#") { const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : all; }
  return ENT[e.toLowerCase()] ?? all;
});
const clean = (s) => decode(s).replace(/\s+/g, " ").trim();
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const RAW = new Set(["script", "style", "title", "textarea"]);
const INVISIBLE = new Set(["script", "style", "noscript", "svg", "template", "head"]);
const CHROME = new Set(["header", "footer", "nav"]);
const TAG = /<!--[\s\S]*?-->|<!doctype[^>]*>|<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
function attrs(s) {
  const a = {};
  for (const m of s.matchAll(/([^\s=\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) a[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? "");
  return a;
}
const countWords = (t) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

function readPage(html) {
  const p = { titles: [], metas: [], links: [], jsonld: [], h1s: [], hrefs: [], text: "", mainText: "", hasMain: false };
  const stack = []; // { name, invisible, chrome, main, h1 }
  let invisible = 0, chrome = 0, inMain = 0, h1 = null, last = 0, m;
  const text = (t) => {
    if (!t || invisible) return;
    p.text += t;
    if (!chrome) p.mainText += t;
    if (h1 !== null) h1 += t;
  };
  TAG.lastIndex = 0;
  while ((m = TAG.exec(html))) {
    text(html.slice(last, m.index));
    last = TAG.lastIndex;
    if (!m[2]) continue; // comment / doctype
    const name = m[2].toLowerCase();
    if (m[1]) { // closing tag
      const at = stack.map((s) => s.name).lastIndexOf(name);
      if (at === -1) continue;
      while (stack.length > at) {
        const s = stack.pop();
        if (s.invisible) invisible--;
        if (s.chrome) chrome--;
        if (s.main) inMain--;
        if (s.h1) { p.h1s.push(clean(h1)); h1 = null; }
      }
      text(" ");
      continue;
    }
    const a = attrs(m[3]);
    if (RAW.has(name)) {
      const end = html.toLowerCase().indexOf(`</${name}`, last);
      const raw = html.slice(last, end === -1 ? html.length : end);
      if (name === "title" && !stack.some((s) => s.name === "svg")) p.titles.push(clean(raw)); // <title> inside <svg> is not the page title
      if (name === "script" && /ld\+json/i.test(a.type || "")) p.jsonld.push(raw);
      if (name === "textarea") text(raw);
      const close = html.indexOf(">", end === -1 ? html.length : end);
      last = TAG.lastIndex = close === -1 ? html.length : close + 1;
      continue;
    }
    if (name === "meta") { p.metas.push(a); continue; }
    if (name === "link") { p.links.push(a); continue; }
    if (name === "a" && a.href !== undefined && !invisible) p.hrefs.push({ href: a.href, chrome: chrome > 0 });
    text(" ");
    if (VOID.has(name) || /\/\s*$/.test(m[3])) continue;
    const s = {
      name,
      invisible: INVISIBLE.has(name) || "hidden" in a || /display\s*:\s*none/i.test(a.style || ""),
      chrome: CHROME.has(name) && inMain === 0,
      main: name === "main",
      h1: name === "h1" && h1 === null && !invisible,
    };
    if (s.invisible) invisible++;
    if (s.chrome) chrome++;
    if (s.main) { inMain++; p.hasMain = true; }
    if (s.h1) h1 = "";
    stack.push(s);
  }
  return p;
}

// ---------- 4. collect built pages and the built sitemap ----------
const normPath = (p) => { let s = p.split("#")[0].split("?")[0]; try { s = decodeURI(s); } catch {} if (s.length > 1) s = s.replace(/\/+$/, ""); return s || "/"; };
const pages = new Map(); // path -> html file
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (e.name === "index.html") pages.set(normPath("/" + path.relative(DIST, dir).split(path.sep).join("/")), f);
  }
})(DIST);

const sitemapFiles = [];
const sitemap = new Set();
const sitemapForeign = [];
function readSitemap(file) {
  if (sitemapFiles.includes(file) || !fs.existsSync(file)) return;
  sitemapFiles.push(file);
  const xml = fs.readFileSync(file, "utf8");
  const isIndex = /<sitemapindex/i.test(xml);
  for (const m of xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)) {
    let u; try { u = new URL(decode(m[1])); } catch { sitemapForeign.push(m[1]); continue; }
    if (!SITE_HOSTS.has(u.hostname)) { sitemapForeign.push(m[1]); continue; }
    if (isIndex) readSitemap(path.join(DIST, u.pathname));
    else sitemap.add(normPath(u.pathname));
  }
}
for (const f of fs.readdirSync(DIST)) if (/^sitemap.*\.xml$/i.test(f)) readSitemap(path.join(DIST, f));

// ---------- 5. read every page ----------
const parsed = new Map();
for (const [p, f] of pages) parsed.set(p, readPage(fs.readFileSync(f, "utf8")));
const home = parsed.get("/");
const homeTitle = home?.titles[0] ?? "";
const homeCanonical = home?.links.find((l) => (l.rel || "").toLowerCase() === "canonical")?.href ?? "";

// internal links, from rendered <a href> only
function linkTarget(href) {
  if (!href || /^(#|mailto:|tel:|javascript:|data:)/i.test(href)) return null;
  let u; try { u = new URL(href, SITE + "/"); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || !SITE_HOSTS.has(u.hostname)) return null;
  const p = normPath(u.pathname);
  if (/\.[a-z0-9]{2,5}$/i.test(p)) return null; // a file, not a page
  return p;
}
const linksIn = new Map(), linksInContent = new Map();
const add = (map, to, from) => { if (!map.has(to)) map.set(to, new Set()); map.get(to).add(from); };
for (const [from, pg] of parsed) {
  for (const h of pg.hrefs) {
    const to = linkTarget(h.href);
    if (!to || to === from) continue;
    add(linksIn, to, from);
    if (!h.chrome) add(linksInContent, to, from);
  }
}

// ---------- 6. the list of routes ----------
const rowPaths = new Set([...pages.keys(), ...sitemap]);
for (const r of appObjs) if (!/[:*]/.test(r.path)) rowPaths.add(normPath(r.path));
const brokenLinks = [];
const discovered = new Set();
for (const [to, from] of linksIn) {
  if (rowPaths.has(to)) continue;
  const hit = matchIn(appObjs, to);
  if (!hit || hit.path === "*") brokenLinks.push({ to, from: [...from] });
  else { rowPaths.add(to); discovered.add(to); }
}
const usedPatterns = new Set();

const ACADEMY_HUBS = new Set(["education", "education-modules", "aggregators", "distributors", "vod"]);
const MONETIZATION = new Set(["aggregators", "distributors", "vod"]);
const TOOLS = new Set(["toolbox", "script-analysis", "scene-analysis", "storyboarding", "call-sheet", "call-sheet-template", "script-breakdown", "receipts-expenses", "set-translator", "production-notes", "pitch-deck", "contract-assistant", "contract-filler", "funding-strategy", "distribution-readiness", "table-read", "recut", "crew-hire", "contact-cast-crew", "video-evaluation", "movie-in-a-box"]);
const STANDARD = new Set(["", "about", "contact", "faq", "membership", "pricing", "privacy", "terms", "launch", "marketing", "auth"]);
function sectionOf(p) {
  const s = p.split("/").slice(1);
  if (s[0] === "academy") {
    if (s.length === 1) return "academy-hub";
    if (s.length === 2) return ACADEMY_HUBS.has(s[1]) ? "academy-hub" : "academy-course";
    return MONETIZATION.has(s[1]) ? "monetization" : "academy-chapter";
  }
  if (s[0] === "library") return "library";
  if (s[0] === "blog") return "blog";
  if (TOOLS.has(s[0])) return "tool";
  if (STANDARD.has(s[0]) && s.length === 1) return "standard";
  return "other";
}

const present = (v) => (v ? "present" : "missing");
const rows = [];
for (const p of [...rowPaths].sort()) {
  const route = matchIn(appObjs, p);
  const eagerRoute = matchIn(eagerObjs, p);
  if (route) usedPatterns.add(route.path);
  const pg = parsed.get(p);
  const notes = [];
  const row = {
    path: p, component: route?.component ?? "", section: sectionOf(p),
    prerendered: !!pg, in_sitemap: sitemap.has(p),
    title: "", title_len: "", description: "", desc_len: "", h1: "", h1_count: "", word_count: "",
    noindex: "", canonical: "", canonical_matches_self: "",
    internal_links_in: (linksIn.get(p)?.size ?? 0), og_title: "", og_description: "", og_image: "",
    schema_types: "", notes: "", word_count_main: "", internal_links_in_content: (linksInContent.get(p)?.size ?? 0),
  };
  if (route?.path === "*") notes.push("no route matches this address: the app shows its Not Found page");
  if (route?.redirect && !pg) notes.push(`redirects in the browser to ${route.redirect}`);
  if (discovered.has(p)) notes.push("found only through links on other pages");
  if (!pg) {
    notes.push("not prerendered: the host answers with the homepage HTML (homepage title, description and canonical), so the rendered columns are left blank");
    if (row.in_sitemap) notes.push("in sitemap but not prerendered");
  } else {
    const meta = (key, val) => pg.metas.filter((m) => (m[key] || "").toLowerCase() === val);
    const descs = meta("name", "description");
    const canon = pg.links.filter((l) => (l.rel || "").toLowerCase() === "canonical");
    const robots = [...meta("name", "robots"), ...meta("name", "googlebot")].map((m) => m.content || "");
    row.title = pg.titles[0] ?? "";
    row.title_len = [...row.title].length;
    row.description = clean(descs[0]?.content ?? "");
    row.desc_len = [...row.description].length;
    row.h1 = pg.h1s[0] ?? "";
    row.h1_count = pg.h1s.length;
    row.word_count = countWords(decode(pg.text));
    row.word_count_main = countWords(decode(pg.mainText));
    row.noindex = robots.some((c) => /noindex|none/i.test(c));
    row.canonical = canon[0]?.href ?? "";
    const self = p === "/" ? `${SITE}/` : SITE + p;
    row.canonical_matches_self = row.canonical === self || (p === "/" && row.canonical === SITE);
    row.og_title = present(meta("property", "og:title")[0]?.content);
    row.og_description = present(meta("property", "og:description")[0]?.content);
    row.og_image = present(meta("property", "og:image")[0]?.content);
    const types = [];
    const collect = (n) => {
      if (Array.isArray(n)) return n.forEach(collect);
      if (!n || typeof n !== "object") return;
      if (n["@type"]) types.push(...[].concat(n["@type"]));
      if (n["@graph"]) collect(n["@graph"]);
    };
    for (const raw of pg.jsonld) { try { collect(JSON.parse(raw)); } catch { notes.push("JSON-LD block that does not parse"); } }
    row.schema_types = [...new Set(types)].join(", ");

    if (pg.titles.length === 1 && !row.title) notes.push("the <title> tag is there but empty");
    if (pg.titles.length > 1) notes.push(`${pg.titles.length} <title> tags`);
    if (descs.length > 1) notes.push(`${descs.length} meta descriptions`);
    if (canon.length > 1) notes.push(`${canon.length} canonical tags`);
    if (!row.canonical) notes.push("no canonical tag");
    else if (!row.canonical_matches_self) {
      if (row.canonical.replace(/\/+$/, "") === self.replace(/\/+$/, "")) notes.push("canonical differs from own address only by a trailing slash");
      else if (p !== "/" && row.canonical === homeCanonical) notes.push("canonical points at the homepage");
      else notes.push("canonical points at another address");
    }
    if (p !== "/" && row.title && row.title === homeTitle) notes.push("title is the homepage/site default title");
    if (robots.length) notes.push(`robots meta: ${robots.join(" | ")}`);
    if (pg.h1s.length && !row.h1) notes.push("first h1 is empty");
    if (!pg.hasMain) notes.push("no <main> element, so word_count_main only leaves out header/nav/footer");
    if (!row.in_sitemap && !row.noindex) notes.push("prerendered but not in sitemap");
    const refresh = pg.metas.find((m) => (m["http-equiv"] || "").toLowerCase() === "refresh");
    if (refresh) notes.push(`forwarding page: sends the visitor straight to ${(refresh.content || "").replace(/^.*url=/i, "")}; noindex, canonical on the destination`);
    if (privatePaths.has(p)) notes.push("account-only address: prerendered as an empty noindex shell, real page loads in the browser");
    if (refresh) { /* a forwarding page is written by the prerender script, not rendered from a route */ }
    else if (!eagerRoute || eagerRoute.path === "*") notes.push("no matching route in the prerender route file (AppRoutes.eager.tsx)");
    else if (route && eagerRoute.component !== route.component && !privatePaths.has(p)) notes.push(`prerender route file renders "${eagerRoute.component}" here`);
  }
  row.notes = notes.join("; ");
  rows.push(row);
}

// ---------- 7. write CSVs ----------
const COLS = ["path", "component", "section", "prerendered", "in_sitemap", "title", "title_len", "description", "desc_len", "h1", "h1_count", "word_count", "noindex", "canonical", "canonical_matches_self", "internal_links_in", "og_title", "og_description", "og_image", "schema_types", "notes", "word_count_main", "internal_links_in_content"];
const cell = (v) => { const s = String(v ?? ""); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "site-audit.csv"), [COLS.join(","), ...rows.map((r) => COLS.map((c) => cell(r[c])).join(","))].join("\n") + "\n");

const allPre = rows.filter((r) => r.prerendered);
// Quality counts cover pages a search engine may index: prerendered and not noindex.
const pre = allPre.filter((r) => r.noindex !== true);
function dupes(field) {
  const g = new Map();
  for (const r of pre) { if (!r[field]) continue; if (!g.has(r[field])) g.set(r[field], []); g.get(r[field]).push(r.path); }
  return [...g].filter(([, v]) => v.length > 1).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
}
const dupTitles = dupes("title"), dupDescs = dupes("description"), dupH1s = dupes("h1");
fs.writeFileSync(path.join(OUT, "site-audit-duplicates.csv"),
  ["kind,pages,value,paths",
    ...dupTitles.map(([v, ps]) => ["title", ps.length, cell(v), cell(ps.join(" "))].join(",")),
    ...dupDescs.map(([v, ps]) => ["description", ps.length, cell(v), cell(ps.join(" "))].join(",")),
    ...dupH1s.map(([v, ps]) => ["h1", ps.length, cell(v), cell(ps.join(" "))].join(","))].join("\n") + "\n");

// ---------- 8. summary ----------
const n = (f) => pre.filter(f).length;
const bySection = {};
for (const r of rows) { const s = (bySection[r.section] ??= { total: 0, pre: 0, map: 0 }); s.total++; if (r.prerendered) s.pre++; if (r.in_sitemap) s.map++; }
const sum = (list) => list.reduce((a, [, v]) => a + v.length, 0);
const md = (s) => String(s).replace(/\|/g, "\\|");
const list = (items, max = 25) => items.length ? items.slice(0, max).map((i) => `- ${i}`).join("\n") + (items.length > max ? `\n- …and ${items.length - max} more (see the CSV)` : "") : "- none";
const paths = (f) => pre.filter(f).map((r) => `\`${r.path}\``);
const unusedPatterns = appObjs.map((r) => r.path).filter((p) => /[:]/.test(p) && !usedPatterns.has(p));
let commit = ""; try { commit = spawnSync("git", ["rev-parse", "--short", "HEAD"], { encoding: "utf8" }).stdout.trim(); } catch {}
const fallbacks = (prerenderLog.match(/\[prerender\] FAIL [^\n]+/g) || []);
const dupTable = (d, max) => d.length ? `| Pages | Text |\n|---|---|\n` + d.slice(0, max).map(([v, ps]) => `| ${ps.length} | ${md(v)} |`).join("\n") + (d.length > max ? `\n\n…and ${d.length - max} more groups in \`site-audit-duplicates.csv\`.` : "") : "None.";
const softNotFound = allPre.filter((r) => r.notes.includes("no matching route in the prerender route file"));
const noindexInMap = allPre.filter((r) => r.noindex === true && r.in_sitemap);
const metrics = [
  ["Total routes (rows)", rows.length, "Every prerendered page file in the build, every address in the built sitemap, every fixed address in `src/App.tsx`, and any address another page links to that the app has a route for"],
  ["Prerendered", allPre.length, "An `index.html` exists for the address in the built site"],
  ["Prerendered and indexable", pre.length, "Prerendered and not carrying noindex — every count below this line except the noindex ones covers these pages"],
  ["In sitemap", rows.filter((r) => r.in_sitemap).length, `Address appears in the built ${sitemapFiles.map((f) => "`" + path.basename(f) + "`").join(", ")} — the file itself, no exclusion list and no filtering by noindex`],
  ["Titles over 60 characters", n((r) => r.title_len > 60), "Characters in the first rendered `<title>`, entities decoded"],
  ["Titles under 30 characters", n((r) => r.title && r.title_len < 30), "Same"],
  ["Descriptions over 160 characters", n((r) => r.desc_len > 160), "Characters in the first rendered meta description"],
  ["Descriptions under 70 characters", n((r) => r.description && r.desc_len < 70), "Same"],
  ["Descriptions ending in a truncation mark", n((r) => /(…|\.\.\.)$/.test(r.description)), "Rendered description ends with … or ... — should be zero"],
  ["No title at all", n((r) => !r.title), "No `<title>` in the rendered page, or an empty one"],
  ["No description at all", n((r) => !r.description), "No meta description in the rendered page, or an empty one"],
  ["No h1", n((r) => r.h1_count === 0), "`<h1>` elements in the rendered body"],
  ["More than one h1", n((r) => r.h1_count > 1), "Same"],
  ["Under 300 words (whole page)", n((r) => r.word_count < 300), "`word_count`: all rendered text in the body, site header and footer included"],
  ["Under 300 words (page content only)", n((r) => r.word_count_main < 300), "`word_count_main`: the same text without the site-wide header, navigation and footer"],
  ["Carrying noindex", allPre.filter((r) => r.noindex === true).length, "Rendered `robots` or `googlebot` meta containing noindex"],
  ["Canonical not pointing at itself", n((r) => r.canonical_matches_self === false), `Rendered canonical compared exactly with \`${SITE}\` + the address (includes pages with no canonical: ${n((r) => !r.canonical)})`],
  ["In sitemap and noindex", noindexInMap.length, "Both of the above true — should be zero"],
  ["No internal links pointing at them", n((r) => r.internal_links_in === 0), "Rendered `<a href>` links on other prerendered pages; counts distinct linking pages"],
  ["No internal links from page content", n((r) => r.internal_links_in_content === 0), "Same, ignoring links in the site-wide header, navigation and footer"],
  ["No JSON-LD", n((r) => !r.schema_types), "No parseable `application/ld+json` block with an `@type`"],
  ["Duplicate titles", `${dupTitles.length} titles shared by ${sum(dupTitles)} pages`, "Exact same title string on more than one prerendered page"],
  ["Duplicate descriptions", `${dupDescs.length} descriptions shared by ${sum(dupDescs)} pages`, "Exact same description string on more than one prerendered page"],
  ["Duplicate h1 headings (extra)", `${dupH1s.length} headings shared by ${sum(dupH1s)} pages`, "Exact same first h1 text on more than one prerendered page"],
];

const summary = `# Site search audit

Generated ${new Date().toISOString()}${commit ? ` from commit \`${commit}\`` : ""} by \`node scripts/site-audit.mjs\`.

Source of truth: the prerendered HTML from a fresh build of the site, read file by file. Nothing here is inferred from components, except the \`component\` column, which comes from the route table in \`src/App.tsx\`.

Unless a line says otherwise, counts cover the **${pre.length} prerendered, indexable pages** (${allPre.length} prerendered, less ${allPre.length - pre.length} that carry noindex). The ${rows.length - allPre.length} routes that are not prerendered have blank rendered columns (see "Could not be measured").

## Headline counts

| Measure | Count | How it was measured |
|---|---|---|
${metrics.map((m) => `| ${m[0]} | ${m[1]} | ${m[2]} |`).join("\n")}

## Routes by section

| Section | Routes | Prerendered | In sitemap |
|---|---|---|---|
${Object.entries(bySection).sort().map(([s, v]) => `| ${s} | ${v.total} | ${v.pre} | ${v.map} |`).join("\n")}

Sections come from the shape of the address. \`academy-hub\` is \`/academy\` plus ${[...ACADEMY_HUBS].map((h) => "`/academy/" + h + "`").join(", ")}; every other \`/academy/x\` is \`academy-course\`; \`/academy/x/y\` is \`academy-chapter\`, except under aggregators, distributors and vod, which are \`monetization\`. Green Light Engine pages and signed-in or admin areas fall under \`other\`.

## Duplicate titles (${dupTitles.length} titles, ${sum(dupTitles)} pages)

${dupTable(dupTitles, 30)}

## Duplicate descriptions (${dupDescs.length} descriptions, ${sum(dupDescs)} pages)

${dupTable(dupDescs, 30)}

## Duplicate h1 headings (${dupH1s.length} headings, ${sum(dupH1s)} pages)

${dupTable(dupH1s, 30)}

Every group, with the addresses in it, is in \`site-audit-duplicates.csv\`.

## Lists behind the smaller counts

**In sitemap and noindex**
${list(noindexInMap.map((r) => `\`${r.path}\``))}

**Carrying noindex**
${list(allPre.filter((r) => r.noindex === true).map((r) => `\`${r.path}\``), 60)}

**Canonical not pointing at itself**
${list(pre.filter((r) => r.canonical_matches_self === false).map((r) => `\`${r.path}\` → ${r.canonical || "(no canonical)"}`))}

**No h1**
${list(paths((r) => r.h1_count === 0))}

**More than one h1**
${list(pre.filter((r) => r.h1_count > 1).map((r) => `\`${r.path}\` (${r.h1_count})`))}

**Titles over 60 characters, longest first**
${list(pre.filter((r) => r.title_len > 60).sort((a, b) => b.title_len - a.title_len).map((r) => `\`${r.path}\` (${r.title_len})`), 10)}

**No title / no description**
${list([...paths((r) => !r.title).map((p) => p + " — no title"), ...paths((r) => !r.description).map((p) => p + " — no description")])}

**No internal links pointing at them**
${list(paths((r) => r.internal_links_in === 0))}

**No JSON-LD**
${list(paths((r) => !r.schema_types))}

**Prerendered but not in the sitemap**
${list(pre.filter((r) => !r.in_sitemap).map((r) => `\`${r.path}\``))}

(Indexable pages only; noindex pages are meant to be absent from the sitemap.)

**In the sitemap but not prerendered**
${list(rows.filter((r) => r.in_sitemap && !r.prerendered).map((r) => `\`${r.path}\``))}

## Other things the audit noticed

- Links on prerendered pages that lead to an address the app has no page for: ${brokenLinks.length}
${list(brokenLinks.map((b) => `\`${b.to}\` — linked from ${b.from.length} page(s), e.g. \`${b.from[0]}\``), 40)}
- Addresses found only because another page links to them (real pages, not prerendered, not in the sitemap): ${discovered.size}
${list([...discovered].sort().map((p) => `\`${p}\``), 40)}
- Prerendered pages whose HTML is the Not Found page, because the route is missing from the prerender route file (\`src/AppRoutes.eager.tsx\`) — visitors see the real page once scripts run, crawlers reading the HTML see "404": ${softNotFound.length}
${list(softNotFound.map((r) => `\`${r.path}\``), 40)}
- Route addresses declared more than once in \`src/App.tsx\`: ${duplicatePatterns.length ? duplicatePatterns.map((p) => "`" + p + "`").join(", ") : "none"}
- Pages that failed to prerender and fell back to the bare template: ${fallbacks.length}${fallbacks.length ? "\n" + list(fallbacks) : ""}
- Sitemap entries pointing at another host: ${sitemapForeign.length}

## Could not be measured, and what the numbers mean

- **Routes that are not prerendered (${rows.length - allPre.length}).** Title, description, h1, word count, noindex, canonical, social tags and JSON-LD are blank for these. There is no rendered file for them: the host answers with the homepage's HTML, so a crawler that does not run scripts sees the homepage title ("${homeTitle}") and a canonical pointing at \`${homeCanonical}\`. What a crawler sees after running scripts was not measured.
- **Addresses with a variable part and no known value (${unusedPatterns.length} route patterns).** They have no row because the audit cannot know which addresses exist: ${unusedPatterns.map((p) => "`" + p + "`").join(", ") || "none"}.
- **\`internal_links_in\`** counts real rendered links (\`<a href>\`) found in the prerendered HTML of other pages — distinct linking pages, the page's own links to itself excluded. It is not a source-code scan. It cannot see links that only appear after scripts run (for example inside menus that open on click, or content loaded after sign-in), nor links on pages that are not prerendered.
- **Word counts** cover text in the rendered HTML. Styling is not evaluated, so text hidden by a style class is still counted; scripts, styles, icons and elements marked \`hidden\` are left out. Text that appears only after scripts run (gated tools, data loaded in the browser) is not counted.
- **\`component\`** is read from \`src/App.tsx\`, the route table the browser uses. Where the prerender route file (\`src/AppRoutes.eager.tsx\`) renders something different for the same address, the row's notes say so.
- **\`in_sitemap\`** is the built sitemap file as written. The sitemap is generated from the prerender route list without looking at each page's robots tag, which is why "in sitemap and noindex" is checked separately.
- **Blog** rows reflect the posts published in the database at the moment of the build.
`;
fs.writeFileSync(path.join(OUT, "site-audit-summary.md"), summary);

console.log(`[site-audit] ${rows.length} routes, ${allPre.length} prerendered, ${rows.filter((r) => r.in_sitemap).length} in sitemap`);
console.log(`[site-audit] wrote audit/site-audit.csv, audit/site-audit-duplicates.csv, audit/site-audit-summary.md`);
