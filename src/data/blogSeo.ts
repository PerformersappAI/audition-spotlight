// Search-result title and description for blog posts whose stored title or
// excerpt does not fit (titles over 60 characters, descriptions outside 70-160).
// The post itself, its heading and its excerpt on the blog index are unchanged.
import { fitDescription } from "../lib/seoText";

const BRAND_SUFFIX = " — FilmmakerGenius";
const TITLE_MAX = 60;

const overrides: Record<string, { title?: string; description?: string }> = {
  "screenplay-title-page-how-to-format-it-right-and-what-to-leave-off": {
    title: "Screenplay Title Page: How to Format It & What to Leave Off",
    description:
      "The title page is the first thing a reader sees. Exactly what goes on a screenplay title page, what to leave off, and how to format it.",
  },
  "apple-tv-itunes-delivery-specs": {
    description:
      "Apple's quality control is unforgiving. The real delivery checklist: ProRes master, CEA-608/708 captions, artwork, metadata and the .itmsp package.",
  },
  "best-apple-tv-aggregators-for-indie-filmmakers-2026": {
    description:
      "Your aggregator decides how much you keep. The fee math on Quiver, Filmhub and Bitmax, plus the due diligence that protects your earnings.",
  },
  "how-much-do-filmmakers-make-on-amazon-prime-video": {
    description:
      "Amazon pays through three revenue streams, each with its own math: a launch spike, then a long thin tail. Why a catalog, not a single film, is what pays.",
  },
  "how-much-do-filmmakers-make-on-apple-tv": {
    description:
      "On Apple TV viewers pay to rent or buy. The honest economics: Apple's cut, your aggregator's fee, and why the platform rewards films with an audience.",
  },
  "how-much-do-filmmakers-make-on-hulu": {
    description:
      "Hulu pays a flat license, not per-stream pennies, but the first check can take two years and one deal is a milestone, not a career. The honest economics.",
  },
  "how-to-get-your-film-on-amazon-prime-video": {
    description:
      "Amazon Prime Video out-reaches Netflix and pays almost nothing if you misread it. The 2026 playbook: the dead self-publishing door and three ways in.",
  },
  "how-to-get-your-film-on-apple-tv": {
    description:
      "\"Apple TV\" means two different platforms. Here is the difference, and the one rule that governs getting an indie film onto Apple's storefront.",
  },
  "how-to-get-your-film-on-hulu": {
    description:
      "Hulu is a curated, Disney-owned, US-only platform with no direct submission. What it wants, and the two doors actually open to indie filmmakers.",
  },
  "how-to-get-your-film-on-netflix": {
    description:
      "There is no \"Submit to Netflix\" button. Netflix is an acquisitions business, not a storefront: how indie films actually reach it, and the honest odds.",
  },
  "how-to-submit-your-film-to-amazon-prime-video": {
    description:
      "Amazon cares whether your captions are timed and your metadata is complete. The real submission checklist: aggregator, specs and the contract terms.",
  },
  "how-to-submit-your-film-to-netflix-without-an-agent": {
    description:
      "Netflix takes submissions only through agents, managers, attorneys, distributors or sales agents. How filmmakers without representation find a way in.",
  },
  "hulu-delivery-requirements-and-contract": {
    description:
      "A yes from Hulu triggers a stack of deliverables, and the M&E track can cost thousands you didn't budget. The delivery and contract checklist.",
  },
  "netflix-or-aggregator-indie-film-distribution": {
    description:
      "Netflix is a long shot and pays nothing while you wait. The realistic distribution path for most indie films in 2026, and where Netflix fits.",
  },
  "screenplay-act-structure-the-map-that-stops-scripts-sagging": {
    description:
      "Most first scripts die in the middle. Screenplay act structure in plain English: the three acts, the beats that anchor them, and where drafts fall apart.",
  },
  "screenplay-script-format-the-rules-that-signal-pro": {
    description:
      "Wrong formatting gets a script dismissed before anyone reads a line. Screenplay format explained: every element, the specs, and the amateur mistakes.",
  },
  "script-writing-how-to-write-your-first-screenplay": {
    description:
      "Script writing gets easier once you know the order. A plain-English, step-by-step workflow from a blank page to a properly formatted screenplay.",
  },
  "call-sheet-guide-everything-filmmakers-need-to-know": {
    description:
      "What a call sheet is, what goes on it, and how to build one step by step, whether you are shooting a short film or a full feature.",
  },
  "camera-angle-types-the-complete-guide-for-filmmakers": {
    description:
      "Camera angle types explained: eye-level, low, high, Dutch tilt, bird's eye, worm's eye and over-the-shoulder, and how each shapes what the audience feels.",
  },
  "microbudget-filmmaking-make-a-feature-for-under-50000": {
    description:
      "How to make a feature for under $50,000: choose a story that fits the budget, lock a lean production pipeline, and plan distribution before you shoot.",
  },
  "shooting-schedule-how-to-build-one-that-actually-works": {
    description:
      "A shooting schedule sequences your script into the most efficient shoot order, not story order. How to build one before you lock your budget.",
  },
  "shot-list-how-to-build-one-that-keeps-your-set-moving": {
    description:
      "A shot list breaks every scene into camera setups: shot size, angle, movement and lens. How to build one that keeps your director, DP and day aligned.",
  },
};

/** Title tag for a post: the brand suffix is dropped when it would push the title past 60 characters. */
export function blogSeoTitle(post: { slug: string; title: string }): string {
  const written = overrides[post.slug]?.title;
  if (written) return written;
  const withBrand = `${post.title}${BRAND_SUFFIX}`;
  return withBrand.length <= TITLE_MAX ? withBrand : post.title;
}

export function blogSeoDescription(post: { slug: string; title: string; excerpt: string | null }): string {
  // A post without a written description uses its excerpt, ended cleanly inside the limit.
  return overrides[post.slug]?.description ?? fitDescription(post.excerpt ?? post.title);
}
