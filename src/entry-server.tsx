import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { AppRoutes } from "./AppRoutes.eager";
import { loadCourse, courseSlugs } from "@/data/courses/loader";
import { supabase } from "@/integrations/supabase/client";
import { setPrerenderBlogPosts, type PrerenderBlogPost } from "@/lib/blogPrerender";

export { blogPostPaths } from "@/lib/blogPrerender";

// Loads published blog posts once per build so each post is pre-rendered with its own head.
export async function loadBlogPosts(): Promise<PrerenderBlogPost[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, cover_image, body, author_name, published_at")
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  const posts = (data ?? []) as PrerenderBlogPost[];
  setPrerenderBlogPosts(posts);
  return posts;
}

export type RenderResult = { html: string; helmet: HelmetServerState | undefined };

async function preloadForUrl(url: string) {
  const m = url.match(/^\/academy\/([^/]+)(?:\/[^/]+)?\/?$/);
  if (!m) return;
  const slug = m[1];
  if (courseSlugs.includes(slug)) {
    await loadCourse(slug);
  }
}

export async function render(url: string): Promise<RenderResult> {
  await preloadForUrl(url);
  const helmetContext: { helmet?: HelmetServerState } = {};
  const queryClient = new QueryClient();
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <TooltipProvider>
            <StaticRouter location={url}>
              <AppRoutes />
            </StaticRouter>
          </TooltipProvider>
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
  return { html, helmet: helmetContext.helmet };
}
