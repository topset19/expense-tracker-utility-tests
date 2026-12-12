/**
 * Tests for toNumber()
 * on file src/conversion/stringConversionUtils.js.
 * Priority: MUST. Converts the amount typed into the expense form into a number.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { toNumber } from "../src/conversion/stringConversionUtils.js";

describe("toNumber", () => {
  test("converts whole numbers", () => {
    assert.equal(toNumber("42"), 42);
    assert.equal(toNumber("0"), 0);
    assert.equal(toNumber("-15"), -15);
  });

  test("ignores surrounding whitespace", () => {
    assert.equal(toNumber("  7 "), 7);
  });

  test("keeps the decimal part of amounts", { todo: "Issue #4: toNumber uses parseInt and drops decimals" }, () => {
    assert.equal(toNumber("12.50"), 12.5);
    assert.equal(toNumber("0.99"), 0.99);
    assert.equal(toNumber("-3.75"), -3.75);
  });

  test("handles exponent notation", { todo: "Issue #4: toNumber uses parseInt" }, () => {
    assert.equal(toNumber("1e3"), 1000);
  });

  test("returns NaN for non-numeric text", () => {
    assert.ok(Number.isNaN(toNumber("abc")));
    assert.ok(Number.isNaN(toNumber("")));
  });

  test("rejects strings with trailing garbage", { todo: "Issue #4: parseInt accepts '12abc' as 12" }, () => {
    assert.ok(Number.isNaN(toNumber("12abc")));
  });

  test("always returns a number type", () => {
    assert.equal(typeof toNumber("5"), "number");
    assert.equal(typeof toNumber("x"), "number");
  });
});
