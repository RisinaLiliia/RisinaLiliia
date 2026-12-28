import test from "node:test";
import assert from "node:assert/strict";
import { activityQueries, completeCount } from "../src/shared/activity.js";

test("Public commits and created PRs cover the same 365 days including today", () => {
  const now = new Date("2026-12-28T19:00:00Z");
  assert.deepEqual(activityQueries("Test", now), {
    commits: "author:Test is:public author-date:2025-12-29..2026-12-28",
    pullRequests: "author:Test is:public is:pr created:2025-12-29..2026-12-28",
  });
});

test("The window stays 365 days across a leap day and uses UTC", () => {
  const now = new Date("2025-01-01T00:30:00+01:00");
  assert.match(activityQueries("Test", now).commits, /2024-01-02\.\.2024-12-31$/);
});

test("Use the total count, never the number of items on the first page", () => {
  assert.equal(completeCount({ total_count: 1234, incomplete_results: false, items: [{}] }), 1234);
  assert.equal(completeCount({ total_count: 0, incomplete_results: false }), 0);
});

test("Incomplete or missing search results cannot silently become zero", () => {
  for (const result of [null, {}, { total_count: 17, incomplete_results: true },
    { total_count: -1, incomplete_results: false }, { incomplete_results: false }]) {
    assert.throws(() => completeCount(result), /Incomplete GitHub search/);
  }
});
