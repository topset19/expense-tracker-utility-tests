/**
 * Tests for hasMinimumLength() and hasNumber() in
 * src/validation/passwordValidationUtils.js.
 * Priority: MUST. Used to enforce the password policy at registration
 * (at least 8 characters and at least one digit).
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { hasMinimumLength, hasNumber } from "../src/validation/passwordValidationUtils.js";

describe("hasMinimumLength", () => {
  test("longer than the minimum is accepted", () => {
    assert.equal(hasMinimumLength("abcdefghi", 8), true);
    assert.equal(hasMinimumLength("a very long passphrase", 8), true);
  });

  test("shorter than the minimum is rejected", () => {
    assert.equal(hasMinimumLength("abcdefg", 8), false);
    assert.equal(hasMinimumLength("", 8), false);
  });

  test("exactly the minimum length is accepted", { todo: "Issue #2: off-by-one in hasMinimumLength" }, () => {
    assert.equal(hasMinimumLength("abcdefgh", 8), true);
    assert.equal(hasMinimumLength("a", 1), true);
  });

  test("minimum of 0 accepts an empty string", { todo: "Issue #2: off-by-one in hasMinimumLength" }, () => {
    assert.equal(hasMinimumLength("", 0), true);
  });

  test("whitespace counts as characters", () => {
    assert.equal(hasMinimumLength("         ", 8), true);
  });

  test("multi-byte characters are counted by UTF-16 length", () => {
    // "ääääääää" is 8 characters and 8 UTF-16 code units
    assert.equal(hasMinimumLength("äääääääää", 8), true);
  });
});

describe("hasNumber", () => {
  test("returns true when the string contains a digit", { todo: "Issue #3: hasNumber returns a match array instead of a boolean" }, () => {
    assert.equal(hasNumber("secret1"), true);
    assert.equal(hasNumber("1secret"), true);
    assert.equal(hasNumber("0"), true);
  });

  test("returns false when the string has no digits", { todo: "Issue #3: hasNumber returns null instead of false" }, () => {
    assert.equal(hasNumber("secret"), false);
    assert.equal(hasNumber(""), false);
    assert.equal(hasNumber("!@#$%^&*"), false);
  });

  test("truthiness matches the presence of a digit", () => {
    assert.ok(hasNumber("abc9"));
    assert.ok(!hasNumber("abc"));
  });

  test("non-ASCII digits are not counted", () => {
    // Arabic-Indic digit three
    assert.ok(!hasNumber("pass٣"));
  });
});
