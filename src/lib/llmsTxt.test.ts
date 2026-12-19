import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { routes } from "../../scripts/routes.mjs";

const llmsSource = readFileSync(new URL("../../public/llms.txt", import.meta.url), "utf8");
const prerenderedPaths = new Set(routes as string[]);
const llmsPaths = [
  ...new Set(
    [...llmsSource.matchAll(/https:\/\/filmmakergenius\.com(\/[A-Za-z0-9._~!$&'*,;=:@%/-]*)?/g)].map((match) => {
      const path = new URL(match[0]).pathname;
      return path.length > 1 ? path.replace(/\/$/, "") : path;
    }),
  ),
];

test("every Filmmaker Genius address in llms.txt is a real prerendered route", () => {
  assert.ok(llmsPaths.length > 0, "No Filmmaker Genius addresses were found in llms.txt");

  // This checks addresses only: a real route with thin or "Course coming soon" content still passes.
  const missing = llmsPaths.filter((path) => !prerenderedPaths.has(path));
  assert.deepEqual(missing, [], `llms.txt contains addresses that are not prerendered: ${missing.join(", ")}`);
});
