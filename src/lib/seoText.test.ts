import assert from "node:assert/strict";
import test from "node:test";
import { fitDescription } from "./seoText";

const long =
  "How to adapt a novel into a screenplay by finding its spine — the single dramatic through-line that turns a sprawling book into a two-hour film. Chapter 3 of Adapting Source Material, a free course for working filmmakers.";

test("a description that fits is left exactly as written", () => {
  const d = "What a call sheet is, who gets it, when it goes out, and every section that belongs on one.";
  assert.equal(fitDescription(d), d);
});

test("a long description ends at a sentence boundary inside 160 characters", () => {
  const out = fitDescription(long);
  assert.equal(
    out,
    "How to adapt a novel into a screenplay by finding its spine — the single dramatic through-line that turns a sprawling book into a two-hour film.",
  );
  assert.ok(out.length <= 160);
});

test("a long list is cut at a whole item and never ends in an ellipsis or a dangling word", () => {
  const list =
    "A free, chapter-by-chapter course on adapting source material for the screen — how to option a book, choose what to cut, translate prose to image, handle true stories, and avoid the classic mistakes that sink adaptations";
  const out = fitDescription(list);
  assert.ok(out.length <= 160);
  assert.ok(!out.includes("…"));
  assert.ok(out.endsWith("."));
  assert.ok(!/\b(and|or|the|to|of)\.$/.test(out));
  assert.ok(list.startsWith(out.slice(0, -1)));
});

test("text with no punctuation is cut between words, not inside one", () => {
  const out = fitDescription("word ".repeat(60));
  assert.ok(out.length <= 160);
  assert.match(out, /word\.$/);
  assert.ok(!out.includes("…"));
});

test("a blog post without a written description never gets a cut-off excerpt", async () => {
  const { blogSeoDescription } = await import("../data/blogSeo");
  const excerpt =
    "There's no check in the mail from Amazon. There are three revenue streams, each with its own math, and the honest total is a launch spike followed by a long, thin tail. Here's the real picture.";
  const out = blogSeoDescription({ slug: "a-post-with-no-written-description", title: "T", excerpt });
  assert.ok(out.length <= 160);
  assert.ok(!out.includes("…"));
  assert.match(out, /[.!?]$/);
});
