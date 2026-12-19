// Public pages that stay reachable but are not offered to search engines yet.
// They are pre-rendered as the real page with "noindex, follow" (so the links on
// them still count) and no canonical, and are left out of the sitemap. These are
// NOT account-only pages: see privateRoutes.ts for those. Keep this list free of
// imports: the prerender route list reads it too. Remove an entry once the page
// has real content and its own title and description.
export const unlistedPages: { path: string; label: string }[] = [
  // Here because the festival data is not loaded yet (the list is empty once
  // expired calls are hidden), not because the page is account-only.
  { path: "/festivals", label: "Festival Browser & Submitter" },
  // Thin pages with no title or description written for them yet.
  { path: "/social", label: "Social" },
  { path: "/actor", label: "Actor Hub" },
  { path: "/toolbox/pre-production", label: "Toolbox: Pre Production" },
  { path: "/toolbox/production", label: "Toolbox: Production" },
  { path: "/toolbox/post-production", label: "Toolbox: Post Production" },
  { path: "/toolbox/film-release", label: "Toolbox: Film Release" },
  { path: "/toolbox/distribution", label: "Toolbox: Distribution" },
];

export const unlistedPagePaths = unlistedPages.map((p) => p.path);

/** The unlisted page for an address, or null. Exact addresses only. */
export function unlistedPageFor(pathname: string): { path: string; label: string } | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  return unlistedPages.find((p) => p.path === path) ?? null;
}
