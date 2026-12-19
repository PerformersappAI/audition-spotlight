import assert from "node:assert/strict";
import test from "node:test";
import { isCallOpen } from "./festivals";

const today = new Date(2026, 11, 19, 15, 0, 0); // 19 Dec 2026, local time

test("a festival is listed only when its submission deadline is today or later", () => {
  assert.equal(isCallOpen("2026-12-19", today), true);
  assert.equal(isCallOpen("2026-12-20", today), true);
  assert.equal(isCallOpen("2027-01-05T00:00:00+00:00", today), true);
  assert.equal(isCallOpen("2026-12-18", today), false);
  assert.equal(isCallOpen("2025-09-01", today), false);
});

test("a festival with no submission deadline is not listed", () => {
  assert.equal(isCallOpen(null, today), false);
  assert.equal(isCallOpen(undefined, today), false);
  assert.equal(isCallOpen("", today), false);
});
