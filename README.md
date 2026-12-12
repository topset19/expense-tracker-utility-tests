# Expense Tracker – Utility Library Unit Tests

[![Tests](https://github.com/topset19/expense-tracker-utility-tests/actions/workflows/ci.yml/badge.svg)](https://github.com/topset19/expense-tracker-utility-tests/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/topset19/expense-tracker-utility-tests/badge.svg?branch=main)](https://coveralls.io/github/topset19/expense-tracker-utility-tests?branch=main)

Unit tests for the [AT00CK37-3004 utility library](https://github.com/petri-rantanen/AT00CK37-3004),
limited to the ten functions an expense tracker application needs most.

## Structure

| Path | Content |
|------|---------|
| `src/` | Unmodified copy of the library under test (Apache-2.0, see `LICENSE`) |
| `my_tests/` | Unit tests, one file per tested library file |
| `.github/workflows/ci.yml` | GitHub Actions workflow: tests + Coveralls upload |

## Running locally

Requires Node.js 22 or newer. No packages need to be installed; the tests use
Node's built-in test runner (`node:test`) and its built-in coverage.

```bash
npm test           # run the tests
npm run coverage   # run the tests and write coverage/lcov.info
```

## Known defects

Tests that expose a library defect are marked with `todo` and refer to an issue
in this repository's issue tracker. They still run and report their result,
but they do not fail the pipeline.

