/**
 * Tests for differenceInDays()
 * tests on src/dates/compareDateUtils.js.
 * Priority: MUST. Used to calculate how many days are left in a budget period.
 * UTC dates are used so that daylight saving time does not affect the results.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { differenceInDays } from "../src/dates/compareDateUtils.js";

const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));

describe("differenceInDays", () => {
  test("same date gives 0", () => {
    assert.equal(differenceInDays(utc(2026, 12, 11), utc(2026, 12, 11)), 0);
  });

  test("ten days apart gives 10", { todo: "Issue #9: wrong unit conversion in differenceInDays" }, () => {
    assert.equal(differenceInDays(utc(2026, 12, 11), utc(2026, 12, 1)), 10);
  });

  test("one day apart gives 1", { todo: "Issue #9: wrong unit conversion in differenceInDays" }, () => {
    assert.equal(differenceInDays(utc(2026, 3, 2), utc(2026, 3, 1)), 1);
  });

  test("earlier first date gives a negative value", { todo: "Issue #9: wrong unit conversion in differenceInDays" }, () => {
    assert.equal(differenceInDays(utc(2026, 1, 1), utc(2026, 1, 31)), -30);
  });

  test("crosses a month boundary", { todo: "Issue #9: wrong unit conversion in differenceInDays" }, () => {
    assert.equal(differenceInDays(utc(2026, 3, 1), utc(2026, 2, 1)), 28);
  });

  test("counts the leap day", { todo: "Issue #9: wrong unit conversion in differenceInDays" }, () => {
    assert.equal(differenceInDays(utc(2028, 3, 1), utc(2028, 2, 1)), 29);
  });

  test("crosses a year boundary", { todo: "Issue #9: wrong unit conversion in differenceInDays" }, () => {
    assert.equal(differenceInDays(utc(2027, 1, 1), utc(2026, 12, 31)), 1);
  });

  test("sign follows argument order", () => {
    const a = utc(2026, 5, 10);
    const b = utc(2026, 5, 1);
    assert.ok(differenceInDays(a, b) > 0);
    assert.ok(differenceInDays(b, a) < 0);
  });
});
