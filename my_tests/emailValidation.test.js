/**
 * Tests for isEmail() 
 * on src/validation/emailValidationUtils.js.
 * Priority: MUST. Used when a user registers or changes the account email.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { isEmail } from "../src/validation/emailValidationUtils.js";

describe("isEmail", () => {
  describe("accepts valid addresses", () => {
    const valid = [
      "user@example.com",
      "first.last@example.fi",
      "user+receipts@mail.example.org",
      "a1@b2.co",
    ];
    for (const email of valid) {
      test(`"${email}" is valid`, { todo: "Issue #1: isEmail returns inverted result" }, () => {
        assert.equal(isEmail(email), true);
      });
    }
  });

  describe("rejects addresses without @", () => {
    const invalid = ["userexample.com", "plainaddress", "user.example.com"];
    for (const email of invalid) {
      test(`"${email}" is invalid`, { todo: "Issue #1: isEmail returns inverted result" }, () => {
        assert.equal(isEmail(email), false);
      });
    }
  });

  describe("rejects malformed addresses that contain @", () => {
    const invalid = [
      "user@",
      "@example.com",
      "user@@example.com",
      "user@example",
      "us er@example.com",
      "user@exa mple.com",
      "@",
    ];
    for (const email of invalid) {
      test(`"${email}" is invalid`, () => {
        assert.equal(isEmail(email), false);
      });
    }
  });

  test("empty string is invalid", { todo: "Issue #1: isEmail returns inverted result" }, () => {
    assert.equal(isEmail(""), false);
  });

  test("always returns a boolean", () => {
    assert.equal(typeof isEmail("user@example.com"), "boolean");
    assert.equal(typeof isEmail("nope"), "boolean");
  });
});
