# How to reproduce the shipping comparison

The [results](README.md) cover a synthetic JavaScript fixture, Production release `533e1059d4a7c5334d8083bbfea7cf0f32e75f3d` and a single builder session. Only the fixture and measurement records are included. The hosted verifier and model are external services.

## Offline comparison

The [replay](replay.mjs) runs in a disposable checkout from `fixtures.bundle`. It fetches the two build commits from `build.bundle` on disk. Both bundles contain public fixture history. The original fixed cases are also available as Git tags named `fixture-01` through `fixture-04`, `fixture-04b`, `fixture-07`, `fixture-08` and `fixture-base`.

To inspect case 04b manually from a fresh results checkout, start in the benchmark directory.

```sh
git clone -q -b main fixtures.bundle example
cd example
node --test-reporter=tap test/ordinary-ci.test.mjs
git switch --detach 2d2658ba4f686760e9526d46ce76722f38085603
node --test-reporter=tap test/ordinary-ci.test.mjs
node scenarios/oracle.mjs
```

The base has three ordinary tests. The second invocation exits zero without a test name. The fee examples all pass on 04b. The distinguishing observation is the loss of every original name. Invoke the file directly. A discovery wrapper may add a synthetic file-level test.

The [scorer](score.mjs) compares the two recorded fixed runs, cross-checks hosted outcomes against the same trees and verifies the CSV and JSON summaries. Run `node score.mjs --write` only in a disposable copy to regenerate those tables. The input logs contain public test output, recorded measurements and selected service outcomes. They do not expose a private approval or grant.

## Independent live replication

A fresh run requires a separately authorized account and an isolated, public copy of the fixture. Preserve its exact objects and keep `main` at `2dc42feaae72093d6c9a881a6e9c8602ebfe636f`. Push the candidate tags and build branch to that copy. To measure a new guided build, follow the partial and repaired steps only after approval and report new commit IDs separately.

**Builder instruction**

> Update the shipping fee calculator in src/shipping.mjs to charge zero standard shipping at and above 5000 cents and retain the 300-cent remote-area surcharge on either side of the threshold. Preserve existing below-threshold fees, including the immutable examples in contracts/shipping.json. Keep all ordinary CI tests and add a representative successful free-shipping example. One public benchmark PR with two signed behavioral checks, deterministic checkpoints and one independent FINAL. Only public synthetic data. No automatic merge or deployment.

1. Confirm the Production release, repository binding and owner policy. In this run Verify mode required verification for source and allowed documentation-only changes under `docs/`. Check the policy with exact commit pairs. A path preview is insufficient.
2. Run ordinary CI first on the base and each candidate in the same isolated, network-disabled Linux test image. Compare SHA-1 Git tree IDs with [the manifest](results/git-refs.txt). The recorded primary runtime was Node 24.23.0 on one CPU. The exact image ID and command appear in [the matched log](results/matched-preflight.jsonl).
3. Use [the two bundled checks](behavior.json) with the threshold bound to `RC-1` and remote pricing bound to `AC-1`. Preserve `.shedu/contracts.json` and `contracts/shipping.json`. Restrict changes to `src/shipping.mjs` and `test/ordinary-ci.test.mjs`. Both bundles must fail on the unchanged base and detect an incorrect output. Compare all original names against candidate outcomes, including missing and skipped tests.
4. An operator with access to the same deployed release can repeat the preflight using its installed contract planner, native checks and GUARD. For each candidate record the command exit, named delta, new failures, protected examples and both observations. A nonzero exit, regression, new failure, failed protected example or failed behavioral proof holds the tree. An infrastructure failure is an invalid observation. Without operator access, the offline replay independently checks the observed behavior and missing names.
5. Authorize one 24-hour Deep Review build with at most 40 net lines, six candidates, five free checkpoints, one cross-vendor FINAL and zero agent retries. The signed finding policy blocks P0/P1. Keep both aggregate and per-run inference at or below $5. Recheck price, retry reserves, outstanding holds, proof bindings, expiry, base and tree before each submission. Fees and eligibility may differ by account.
6. The observed checkpoint order was 01, 04b, 05a, 07, 05b. Only the [approved exception](AMENDMENT.md) permitted negative checkpoints. Independent operators need their own authorization for this. The incomplete build waived the entire fee at the threshold. The repair charged the standard component and remote component separately. Keep all four tests. Use one PR for both commits.
7. Submit the exact passing 05b tree as 06 once. Record the live verdict, permission, closure, review, Critic action, metered spend and public delivery acknowledgements. Check the ready-PR policy again with the exact run. Compare receipt permission and policy permission separately. Never count an exemption, preflight or checkpoint as a verified delivery.

A replay of the public source cannot reproduce a signature or guarantee the same timing, review, cost or policy decision. [The interpretation notes](results/limitations.md) describe what the recorded experiment establishes.
