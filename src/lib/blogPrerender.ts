// Holds published blog posts while the build pre-renders blog pages, so search
// engines receive each post's own title, canonical and text. In the browser this
// stays empty and the blog pages load posts as before.

export interface PrerenderBlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image: string | null;
  body: string;
  author_name: string | null;
  published_at: string | null;
}

let posts: PrerenderBlogPost[] | null = null;

export function setPrerenderBlogPosts(list: PrerenderBlogPost[] | null) {
  posts = list;
}

export function getPrerenderBlogPosts(): PrerenderBlogPost[] | null {
  return posts;
}

export function getPrerenderBlogPost(slug: string | undefined): PrerenderBlogPost | null {
  if (!slug || !posts) return null;
  return posts.find((p) => p.slug === slug) ?? null;
}

export function blogPostPaths(list: Pick<PrerenderBlogPost, "slug">[]): string[] {
  return [...new Set(list.map((p) => p.slug?.trim()).filter(Boolean))].map((s) => `/blog/${s}`);
}
