/**
 * Tests for roundTo() in src/math/roundingUtils.js.
 * Priority: MUST. All money values are shown and stored with two decimals.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { roundTo } from "../src/math/roundingUtils.js";

describe("roundTo", () => {
  test("rounds to two decimals", () => {
    assert.equal(roundTo(3.14159, 2), 3.14);
    assert.equal(roundTo(2.678, 2), 2.68);
  });

  test("rounds to zero decimals", () => {
    assert.equal(roundTo(2.4, 0), 2);
    assert.equal(roundTo(2.5, 0), 3);
  });

  test("keeps values that already have fewer decimals", () => {
    assert.equal(roundTo(10, 2), 10);
    assert.equal(roundTo(10.5, 2), 10.5);
  });

  test("supports negative decimals (round to tens/hundreds)", () => {
    assert.equal(roundTo(1234.5678, -2), 1200);
  });

  test("rounds negative amounts", () => {
    assert.equal(roundTo(-3.14159, 2), -3.14);
  });

  test("rounds half-cent amounts up correctly", { todo: "Issue #7: floating point error in roundTo" }, () => {
    assert.equal(roundTo(1.005, 2), 1.01);
    assert.equal(roundTo(1.255, 2), 1.26);
  });

  test("result of a sum of cents is clean", () => {
    assert.equal(roundTo(0.1 + 0.2, 2), 0.3);
  });
});
