import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { matchPath } from "react-router-dom";
import { routes } from "../../scripts/routes.mjs";
import { privatePagePaths, privatePageFor } from "./privateRoutes";
import { unlistedPagePaths } from "./unlistedRoutes";

// The build pre-renders with src/AppRoutes.eager.tsx, a second route list kept by hand.
// A page added to the app but not to that list is served to crawlers as "404".
const eagerSource = readFileSync(new URL("../AppRoutes.eager.tsx", import.meta.url), "utf8");
const eagerPatterns = [
  ...[...eagerSource.matchAll(/<Route\s+(?:key=\{[^}]*\}\s+)?path="([^"]+)"/g)].map((m) => m[1]),
  ...privatePagePaths,
].filter((p) => p !== "*");

test("every pre-rendered address has a real route in the prerender route list", () => {
  const missing = (routes as string[]).filter((r) => !eagerPatterns.some((p) => matchPath(p, r)));
  assert.deepEqual(missing, []);
});

test("sign-in and admin addresses are private, public pages are not", () => {
  assert.ok(privatePageFor("/auth"));
  assert.ok(privatePageFor("/admin/users"));
  assert.ok(privatePageFor("/admin/anything-else"));
  assert.equal(privatePageFor("/"), null);
  assert.equal(privatePageFor("/library/shot-list"), null);
  assert.equal(privatePageFor("/academy"), null);
});

test("pages held back from search engines are pre-rendered as the real page, not as a private shell", () => {
  for (const p of unlistedPagePaths) {
    assert.ok((routes as string[]).includes(p), `${p} is not pre-rendered`);
    assert.ok(eagerSource.includes(`<Route path="${p}" element=`), `${p} has no real route in the prerender route list`);
    assert.equal(privatePageFor(p), null, `${p} is listed as account-only`);
  }
});
