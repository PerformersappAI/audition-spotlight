import { test } from "node:test";
import assert from "node:assert/strict";

import { canAccessTools } from "./toolAccess";

test("signed-out visitors and members without an active subscription cannot open tools", () => {
  assert.equal(canAccessTools({ isSignedIn: false }), false);
  assert.equal(canAccessTools({ isSignedIn: true, subscriptionStatus: "canceled" }), false);
  assert.equal(canAccessTools({ isSignedIn: true, subscriptionStatus: null }), false);
});

test("an active subscription opens tools", () => {
  assert.equal(canAccessTools({ isSignedIn: true, subscriptionStatus: "active" }), true);
});

test("admins keep tool access without a subscription", () => {
  assert.equal(canAccessTools({ isSignedIn: true, isAdmin: true }), true);
});
