# Ordinary CI vs. Live Production Shedu

**Shedu caught all 5 issues that ordinary CI missed** in a synthetic shipping calculator. Both clean controls passed. Total inference cost was **$0.086864**.

[Full results and replay](https://github.com/shedu5/shipping-calculator-benchmark/tree/results/benchmark) · [PR #1 and repair history](https://github.com/shedu5/shipping-calculator-benchmark/pull/1) · [Stage-by-stage evidence](https://github.com/shedu5/shipping-calculator-benchmark/blob/results/benchmark/results/stage-completeness.csv)

| Scenario | Ordinary CI | Live Production Shedu |
|---|---|---|
| 1. Free shipping starts one cent late | Pass | Hosted checkpoint blocked the boundary error |
| 2. Free shipping drops the remote surcharge | Pass | Preflight caught the missing 300 cents |
| 3. Remove one existing test | Pass | Preflight flagged the missing test by name |
| 4. Skip one test or remove all tests | Both pass | Preflight flagged the skip. Hosted GUARD blocked the empty suite and named all 3 missing tests |
| 5. Repair the remote fee in two steps | Both pass | Checkpoint blocked the first commit and passed the repair under one signature |
| 6. Deliver the repair in one PR | Pass | `VERIFIED` with zero blockers. Both proofs completed all five stages |
| 7. Equivalent correct calculation | Pass | Clean checkpoint passed |
| 8. Documentation only | Pass | Policy returned `EXEMPT` with no paid review |

## How to read the numbers

We ran both arms on identical code. Ordinary CI accepted a zero exit code. We seeded two pricing errors and three coverage changes, counting both variants of scenario 4. **Three ran in Production preflight only.** The boundary error and empty suite also received hosted blocks. Scenario 5 repeats the surcharge error and adds no extra catch. Only scenario 6 received independent model review.

[Production evidence](https://github.com/shedu5/shipping-calculator-benchmark/blob/results/benchmark/results/hosted.json) covers the original [base `2dc42fe`](https://github.com/shedu5/shipping-calculator-benchmark/commit/2dc42feaae72093d6c9a881a6e9c8602ebfe636f) and [PR head `cdfeea9`](https://github.com/shedu5/shipping-calculator-benchmark/commit/cdfeea9e3b9abba0eee33333d429841187ae59f5). This README update came later. The verdict applies to that exact pair. GitHub showed no Check Run at measurement time.

For a pilot on your own pull requests, **Observe mode** records decisions without changing code, posting new checks or blocking merges.

## Replay locally

With Node.js 24 and Git, the offline replay needs no additional packages. One local run took 1.4 seconds after checkout on Node.js 24.12.0. [Replay all cases](https://github.com/shedu5/shipping-calculator-benchmark/tree/results/benchmark#replay) or run a single example below. See the [shipping rules](SPEC.md) and [benchmark protocol](BENCHMARK_PROTOCOL.md).

In a fresh, disposable checkout, use the original base for each example.

```sh
git switch --detach fixture-base
node --version
node --test-reporter=tap test/ordinary-ci.test.mjs
node scenarios/apply.mjs 01
node --test-reporter=tap test/ordinary-ci.test.mjs
node scenarios/oracle.mjs
```

For scenario 01, both ordinary test runs exit zero. The oracle exits 1 because shipping at exactly 5,000 cents is incorrect.

Valid input IDs are `01`, `02`, `03`, `04`, `04b`, `07` and `08`. The mutation command changes files in the disposable checkout. Use a fresh checkout for each ID. Scenario 08 changes documentation on the old base and does not request the new tariff.

The portable oracle reads [the seven examples](behavior.json). It reports actual fees independently of CI, with a nonzero exit for a mismatch. Coverage cases can have correct fees and missing or skipped tests. Compare observed baseline and candidate TAP names and outcomes separately. This oracle does not invoke Shedu. Scenarios 05 and 06 concern an authorized build and delivery and cannot be reproduced by replaying the fixed cases alone.
