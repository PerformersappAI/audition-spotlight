import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { routes } from "../../scripts/routes.mjs";
import { redirects } from "./redirects";

const appSource = readFileSync(new URL("../App.tsx", import.meta.url), "utf8");

test("every old address forwards in one hop to a destination that is not itself forwarded", () => {
  const sources = new Set(redirects.map((r) => r.from));
  for (const r of redirects) assert.ok(!sources.has(r.to), `${r.from} -> ${r.to} chains`);
});

test("forwarded addresses are never pre-rendered as pages or listed in the sitemap", () => {
  const prerendered = new Set(routes as string[]);
  assert.deepEqual(redirects.filter((r) => prerendered.has(r.from)), []);
});

test("the app sends each old address to the same destination as the static forward", () => {
  for (const r of redirects) {
    assert.ok(
      appSource.includes(`<Route path="${r.from}" element={<Navigate to="${r.to}" replace />} />`),
      `${r.from} -> ${r.to} has no matching route in App.tsx`,
    );
  }
});

test("every fixed address the app redirects has a static forward too", () => {
  const inApp = [...appSource.matchAll(/<Route path="([^":*]+)" element=\{<Navigate to="([^"]+)" replace \/>\} \/>/g)].map(
    (m) => `${m[1]} -> ${m[2]}`,
  );
  assert.deepEqual(inApp.sort(), redirects.map((r) => `${r.from} -> ${r.to}`).sort());
});
