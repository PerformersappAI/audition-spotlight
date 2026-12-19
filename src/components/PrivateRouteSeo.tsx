import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { privatePageFor } from "@/lib/privateRoutes";

/** Marks account-only and admin addresses noindex, with their own title and no canonical. */
export default function PrivateRouteSeo() {
  const { pathname } = useLocation();
  const page = privatePageFor(pathname);
  if (!page) return null;
  return (
    <Helmet>
      <title>{`${page.label} | Filmmaker Genius`}</title>
      <meta name="robots" content="noindex" />
    </Helmet>
  );
}

/** What the build pre-renders for a private address; the browser replaces it with the real page. */
export function PrivatePagePlaceholder() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}
