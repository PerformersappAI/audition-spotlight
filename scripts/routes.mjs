import { robertsChapters } from "../src/data/robertsChapters.ts";
import { gleTiers } from "../src/data/gleTiers.ts";
import { gleNiche } from "../src/data/gleNiche.ts";
import { monetizationHubs } from "../src/data/monetizationHubs.ts";
import { monetizationSub } from "../src/data/monetizationSub.ts";
import { allCourses } from "../src/data/courses/index.ts";
import { libraryDocPaths } from "../src/data/libraryDocs.ts";
import { privatePagePaths } from "../src/lib/privateRoutes.ts";
import { unlistedPagePaths } from "../src/lib/unlistedRoutes.ts";

const set = new Set();

const staticRoutes = [
  "/",
  "/about",
  "/contact",
  "/faq",
  "/membership",
  "/toolbox",
  "/recut",
  "/launch",
  "/marketing",
  "/crew-hire",
  "/contact-cast-crew",
  "/movie-in-a-box",
  "/movie-in-a-box/compare",
  "/movie-in-a-box/engine-room",
  "/script-analysis",
  "/scene-analysis",
  "/storyboarding",
  "/call-sheet",
  "/call-sheet-template",
  "/script-breakdown",
  "/receipts-expenses",
  "/set-translator",
  "/production-notes",
  "/pitch-deck",
  "/contract-assistant",
  "/funding-strategy",
  "/distribution-readiness",
  "/table-read",

  "/blog",
  "/privacy",
  "/terms",
  "/academy",
  "/academy/education",
  "/academy/roberts-filmmaking",
  "/green-light-engine",
  "/green-light-engine/niche",
];
staticRoutes.forEach((r) => set.add(r));

for (const key of Object.keys(robertsChapters)) set.add(`/academy/roberts-filmmaking/${key}`);
for (const key of Object.keys(gleTiers)) {
  set.add(`/green-light-engine/${key}`);
  for (const p of gleTiers[key].platforms) {
    if (p.slug) set.add(`/green-light-engine/${key}/${p.slug}`);
  }
}
for (const key of Object.keys(gleNiche)) set.add(`/green-light-engine/niche/${key}`);
for (const key of Object.keys(monetizationHubs)) set.add(`/academy/${key}`);
for (const key of Object.keys(monetizationSub)) {
  // keys are "group/slug"
  set.add(`/academy/${key}`);
}
for (const course of allCourses) {
  set.add(`/academy/${course.slug}`);
  if (Array.isArray(course.chapters)) {
    for (const ch of course.chapters) {
      if (ch?.slug) set.add(`/academy/${course.slug}/${ch.slug}`);
    }
  }
}

libraryDocPaths.forEach((r) => set.add(r));
set.add("/library");

// Account-only and admin addresses render a noindex shell; prerender.mjs keeps noindex pages out of the sitemap.
privatePagePaths.forEach((r) => set.add(r));
// Public pages held back from search engines render "noindex, follow", so they stay out of the sitemap too.
unlistedPagePaths.forEach((r) => set.add(r));

export const routes = [...set];

// Old addresses that forward elsewhere; prerender.mjs writes a static forwarding page for each.
export { redirects } from "../src/lib/redirects.ts";
