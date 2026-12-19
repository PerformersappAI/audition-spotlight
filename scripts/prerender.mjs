import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { routes, redirects } from "./routes.mjs";

const DIST = resolve("dist");
const SERVER = resolve("dist-server");
const BASE_URL = "https://filmmakergenius.com";

const template = readFileSync(resolve(DIST, "index.html"), "utf-8");
const { render, loadBlogPosts, blogPostPaths } = await import(
  pathToFileURL(resolve(SERVER, "entry-server.js")).href
);

// Blog posts live in the database, so add each published post to the pages we pre-render.
let blogRoutes = [];
try {
  blogRoutes = blogPostPaths(await loadBlogPosts());
  console.log(`[prerender] blog posts: ${blogRoutes.length}`);
} catch (err) {
  console.warn("[prerender] could not load blog posts:", err?.message || err);
}
const allRoutes = [...new Set([...routes, ...blogRoutes])];

function helmetToHead(helmet) {
  if (!helmet) return "";
  const parts = [
    helmet.title?.toString() ?? "",
    helmet.meta?.toString() ?? "",
    helmet.link?.toString() ?? "",
    helmet.script?.toString() ?? "",
  ];
  return parts.filter(Boolean).join("\n    ");
}

function stripTemplateHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name=["']description["'][^>]*>/gi, "")
    .replace(/<meta\s+name=["']keywords["'][^>]*>/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>/gi, "")
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>/gi, "");
}

function writeRouteFile(route, html) {
  let outPath;
  if (route === "/") outPath = resolve(DIST, "index.html");
  else outPath = resolve(DIST, "." + route, "index.html");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
}

// Pages that render a robots noindex tag are pre-rendered but never listed in the sitemap.
const noindexRoutes = new Set();
let ok = 0;
let fallback = 0;
const failed = [];

for (const route of allRoutes) {
  try {
    const { html, helmet } = await render(route);
    const headExtra = helmetToHead(helmet);
    if (/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(headExtra)) noindexRoutes.add(route);
    const helmetHasTitle = !!(helmet && helmet.title?.toString().includes("<title"));
    let out = template;
    if (helmetHasTitle) out = stripTemplateHead(out);
    out = out.replace("</head>", `    ${headExtra}\n  </head>`);
    out = out.replace(
      /<div id="root">[\s\S]*?<\/div>/,
      `<div id="root">${html}</div>`
    );
    writeRouteFile(route, out);
    ok++;
  } catch (err) {
    console.error(`[prerender] FAIL ${route}:`, err?.message || err);
    writeRouteFile(route, template);
    fallback++;
    failed.push(route);
  }
}

// Old addresses: a static page that forwards straight to the destination. It is noindex,
// its canonical is the destination, and it is never listed in the sitemap.
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const { from, to } of redirects) {
  const dest = `${BASE_URL}${to}`;
  writeRouteFile(
    from,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Page moved | Filmmaker Genius</title>
    <meta name="robots" content="noindex" />
    <link rel="canonical" href="${esc(dest)}" />
    <meta http-equiv="refresh" content="0; url=${esc(to)}" />
    <script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
  </head>
  <body>
    <p>This page has moved to <a href="${esc(to)}">${esc(dest)}</a>.</p>
  </body>
</html>
`
  );
}
console.log(`[prerender] forwarding pages: ${redirects.length}`);

// sitemap
const urls = allRoutes
  .filter((r) => !noindexRoutes.has(r))
  .map(
    (r) =>
      `  <url>\n    <loc>${BASE_URL}${r}</loc>\n  </url>`
  )
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
writeFileSync(resolve(DIST, "sitemap.xml"), sitemap);

console.log(`[prerender] done: ${ok} ok, ${fallback} fallback, ${allRoutes.length} total, ${noindexRoutes.size} noindex left out of sitemap`);
if (failed.length) console.log("[prerender] fallback routes:", failed);
