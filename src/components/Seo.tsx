import { Helmet } from "react-helmet-async";
import { fitDescription } from "@/lib/seoText";

interface SeoProps {
  title: string;
  description: string;
  canonical: string;
  image?: string;
  type?: string;
  jsonLd?: object | object[];
  /** schema.org type for the default page node, used only when no jsonLd is passed. */
  schemaType?: "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage";
}

const DEFAULT_IMAGE = "https://filmmakergenius.com/og-image.jpg";
const SITE_NAME = "Filmmaker Genius";
const BRAND_SUFFIXES = [
  " | Filmmaking by Will Roberts",
  " — Filmmaking by Will Roberts",
  " | Filmmaker Genius Academy",
  " | Filmmaker Genius",
  " — Filmmaker Genius Academy",
  " — Filmmaker Genius",
];
const TITLE_MAX = 60;

function normalizeTitle(raw: string): string {
  let t = (raw || "").trim();
  if (!t || t.length <= TITLE_MAX) return t;
  for (const suffix of BRAND_SUFFIXES) {
    if (t.endsWith(suffix)) {
      const stripped = t.slice(0, -suffix.length).trim().replace(/[—\-|]\s*$/, "").trim();
      if (stripped.length > 0) {
        t = stripped;
        break;
      }
    }
  }
  if (t.length > TITLE_MAX) {
    const pipe = t.lastIndexOf(" | ");
    if (pipe >= 24) t = t.slice(0, pipe).trim();
  }
  if (t.length > TITLE_MAX) {
    for (const sep of [": ", " — ", " - "]) {
      const i = t.indexOf(sep);
      if (i >= 24 && i <= TITLE_MAX) return t.slice(0, i).trim();
    }
  }
  return t;
}

export default function Seo({
  title,
  description,
  canonical,
  image = DEFAULT_IMAGE,
  type = "article",
  jsonLd,
  schemaType = "WebPage",
}: SeoProps) {
  const finalTitle = normalizeTitle(title);
  const finalDesc = fitDescription(description);
  // Every page carries structured data: its own when given, otherwise a plain page node.
  const ldArray = jsonLd
    ? Array.isArray(jsonLd) ? jsonLd : [jsonLd]
    : [{
        "@context": "https://schema.org",
        "@type": schemaType,
        name: finalTitle,
        description: finalDesc,
        url: canonical,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: "https://filmmakergenius.com" },
      }];
  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDesc} />
      <link rel="canonical" href={canonical} />

      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDesc} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDesc} />
      <meta name="twitter:image" content={image} />

      {ldArray.map((obj, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(obj)}
        </script>
      ))}
    </Helmet>
  );
}
