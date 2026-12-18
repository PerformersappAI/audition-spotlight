import { strict as assert } from "node:assert";
import { test } from "node:test";

import { getMonetizationCardPath } from "./monetizationLinks";

test("only exact card names on another page become internal paths", () => {
  assert.equal(
    getMonetizationCardPath("Filmhub", "vod/fast-channels"),
    "/academy/aggregators/revenue-share",
  );
  assert.equal(getMonetizationCardPath("Aggregator", "vod/fast-channels"), undefined);
  assert.equal(
    getMonetizationCardPath("Netflix pitch process", "distributors/full-service"),
    undefined,
  );
  assert.equal(
    getMonetizationCardPath("Filmhub", "aggregators/revenue-share"),
    undefined,
  );
});

test("duplicate card names use the first page in the data", () => {
  assert.equal(
    getMonetizationCardPath("Echelon Studios", "distributors/digital-first"),
    "/academy/aggregators/hybrid",
  );
  assert.equal(
    getMonetizationCardPath("Freestyle Digital Media", "distributors/digital-first"),
    "/academy/distributors/documentary",
  );
});

test("model text must match a complete card name", () => {
  assert.equal(
    getMonetizationCardPath("Cineverse", "vod/genre"),
    "/academy/distributors/full-service",
  );
  assert.equal(
    getMonetizationCardPath("Cineverse / distributor", "vod/genre"),
    undefined,
  );
});
