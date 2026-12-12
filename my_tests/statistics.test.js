/**
 * Tests for sum() and average() in src/math/statisticsUtils.js.
 * Priority: MUST. Used for monthly totals and average spending per category.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { sum, average } from "../src/math/statisticsUtils.js";

describe("sum", () => {
  test("sums positive values", () => {
    assert.equal(sum([1, 2, 3]), 6);
    assert.equal(sum([10, 20, 30, 40]), 100);
  });

  test("sums a single value", () => {
    assert.equal(sum([7]), 7);
  });

  test("handles negative values (refunds)", () => {
    assert.equal(sum([-5, 5]), 0);
    assert.equal(sum([100, -30, -20]), 50);
  });

  test("sums decimals within floating point tolerance", () => {
    assert.ok(Math.abs(sum([0.1, 0.2, 0.3]) - 0.6) < 1e-9);
  });

  test("does not modify the input array", () => {
    const input = [1, 2, 3];
    sum(input);
    assert.deepEqual(input, [1, 2, 3]);
  });

  test("returns 0 for an empty array", { todo: "Issue #8: sum throws on empty array" }, () => {
    assert.equal(sum([]), 0);
  });
});

describe("average", () => {
  test("averages values", () => {
    assert.equal(average([2, 4, 6]), 4);
    assert.equal(average([1, 2]), 1.5);
  });

  test("average of a single value is the value", () => {
    assert.equal(average([5]), 5);
  });

  test("handles negative values", () => {
    assert.equal(average([-10, 10]), 0);
    assert.equal(average([-2, -4]), -3);
  });

  test("handles a large list", () => {
    const values = Array.from({ length: 1000 }, (_, i) => i + 1);
    assert.equal(average(values), 500.5);
  });

  test("does not throw for an empty array", { todo: "Issue #8: average throws on empty array" }, () => {
    assert.doesNotThrow(() => average([]));
  });
});
