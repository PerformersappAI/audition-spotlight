import { useLocation } from "react-router-dom";
import Seo from "@/components/Seo";
import { libraryDocs } from "@/data/libraryDocs";

const BASE = "https://filmmakergenius.com";

/**
 * Injects a unique <title> / meta description / canonical for each public
 * document library page. Rendered once inside GlobalLayout.
 */
export default function LibraryDocSeo() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/library") {
    return (
      <Seo
        title="Film Production Document Library"
        description="Free fillable film production templates and agreements: deal memos, releases, call sheets, budgets, festival and delivery paperwork."
        canonical={`${BASE}/library`}
        type="website"
        schemaType="CollectionPage"
      />
    );
  }

  const doc = libraryDocs.find((d) => d.path === path);
  if (!doc) return null;

  // The fullest wording that fits in 160 characters, so nothing is ever cut off.
  const name = doc.title.replace(/\s*\(template\)$/i, "");
  const description =
    [
      `${doc.description}. Free fillable ${name} template — edit online and download a professional PDF.`,
      `${doc.description}. Free fillable ${name} template — edit online and download a PDF.`,
      `${doc.description}. Free fillable ${name} template with PDF download.`,
      `${doc.description}. Free fillable template with PDF download.`,
    ].find((d) => d.length <= 160) ?? doc.description;

  return (
    <Seo
      title={`${doc.title} Template | Filmmaker Genius`}
      description={description}
      canonical={`${BASE}${doc.path}`}
      type="article"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: doc.title,
        description: doc.description,
        url: `${BASE}${doc.path}`,
      }}
    />
  );
}
