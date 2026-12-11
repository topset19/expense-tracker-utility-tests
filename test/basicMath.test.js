/**
 * Tests for add() and divide() in src/math/basicMathUtils.js.
 * Priority: MUST. Used to update running balances and to split
 * shared expenses between people.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { add, divide } from "../src/math/basicMathUtils.js";

describe("add", () => {
  test("adds two positive numbers", { todo: "Issue #5: add subtracts instead of adding" }, () => {
    assert.equal(add(2, 3), 5);
    assert.equal(add(100, 250), 350);
  });

  test("adds negative numbers (refunds)", { todo: "Issue #5: add subtracts instead of adding" }, () => {
    assert.equal(add(50, -20), 30);
    assert.equal(add(-5, -5), -10);
  });

  test("is commutative", { todo: "Issue #5: add subtracts instead of adding" }, () => {
    assert.equal(add(7, 9), add(9, 7));
  });

  test("adding zero returns the same value", () => {
    assert.equal(add(42, 0), 42);
  });

  test("adds decimal amounts within floating point tolerance", { todo: "Issue #5: add subtracts instead of adding" }, () => {
    assert.ok(Math.abs(add(0.1, 0.2) - 0.3) < 1e-9);
  });
});

describe("divide", () => {
  test("divides evenly", { todo: "Issue #6: divide returns a / a" }, () => {
    assert.equal(divide(10, 2), 5);
    assert.equal(divide(90, 3), 30);
  });

  test("returns fractional results", { todo: "Issue #6: divide returns a / a" }, () => {
    assert.equal(divide(10, 4), 2.5);
  });

  test("dividing by 1 returns the dividend", { todo: "Issue #6: divide returns a / a" }, () => {
    assert.equal(divide(37, 1), 37);
  });

  test("dividing a number by itself returns 1", () => {
    assert.equal(divide(8, 8), 1);
  });

  test("dividing by zero gives Infinity", { todo: "Issue #6: divide returns a / a" }, () => {
    assert.equal(divide(10, 0), Infinity);
  });

  test("negative divisor gives a negative result", { todo: "Issue #6: divide returns a / a" }, () => {
    assert.equal(divide(10, -2), -5);
  });
});
