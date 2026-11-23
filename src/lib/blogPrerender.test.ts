import { test } from "node:test";
import assert from "node:assert/strict";
import { blogPostPaths, getPrerenderBlogPost, setPrerenderBlogPosts } from "./blogPrerender";

const post = (slug: string) => ({
  id: slug, title: slug, slug, excerpt: null, cover_image: null, body: "x", author_name: null, published_at: null,
});

test("every published post gets its own /blog/<slug> page address", () => {
  assert.deepEqual(blogPostPaths([post("a"), post("b"), post("a"), post("")]), ["/blog/a", "/blog/b"]);
});

test("a pre-rendered post is found by its own slug only", () => {
  setPrerenderBlogPosts([post("how-to-get-your-film-on-hulu")]);
  assert.equal(getPrerenderBlogPost("how-to-get-your-film-on-hulu")?.slug, "how-to-get-your-film-on-hulu");
  assert.equal(getPrerenderBlogPost("missing"), null);
  setPrerenderBlogPosts(null);
  assert.equal(getPrerenderBlogPost("how-to-get-your-film-on-hulu"), null);
});
