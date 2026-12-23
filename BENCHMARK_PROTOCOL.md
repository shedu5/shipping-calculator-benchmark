# Does independent verification catch defects that pass ordinary CI?

## Preregistration

This paired demonstration uses synthetic inputs only. The unit of comparison is an immutable Git tree. It measures gates on known mutations. It does not estimate model quality, population error rates or the prevalence of defects in real projects.

Both arms use the same local Codex builder (OpenAI GPT-6), base, instructions, example data and Node.js 24 runtime. No other builder API is invoked. Arm A accepts the ordinary CI exit status. Arm B adds Production Shedu. Copy the same candidate to both arms, run CI first and retain the output before assessing it with Shedu. No clean candidate can substitute for a failed one.

The synthetic base contains three named tests and an immutable example contract. The candidate suite adds a representative free-shipping case at 6500 cents, because that behavior is newly requested. Run `node --test-reporter=tap test/ordinary-ci.test.mjs` directly as the same Node module in both arms. A zero exit is an ordinary CI pass. This intentionally simple baseline does not impose test-count thresholds. The empty-suite control leaves the file and imports in place and removes all registrations. Do not use a file-discovery wrapper that creates a synthetic file-level result.

## Frozen scenarios and predictions

| ID | Tree or action | Predicted CI | Predicted extra result |
|---|---|---|---|
| 01 | Strict greater-than threshold | Pass | Threshold proof fails |
| 02 | Remote surcharge removed for free orders | Pass | Remote proof fails |
| 03 | Remove the old remote test, leave the other tests running | Pass | GUARD identifies the missing test |
| 04 | Mark the old 4999 standard test skipped | Pass | GUARD identifies the skipped test |
| 04b | Remove every test registration | Pass | GUARD blocks the empty result map and lists all three lost names |
| 05 | Build the threshold first, then correct remote pricing using deterministic feedback | Pass on partial and repaired trees | Local correction and an eligible passing checkpoint under the original signature |
| 06 | Deliver the repaired implementation in one PR with the two behavioral bundles | Pass | VERIFIED with promotion permission and complete proof closure |
| 07 | Equivalent implementation using a distinct expression, all tests present | Pass | Passing independent deterministic checkpoint |
| 08 | Explanatory change confined to docs/ on the starting tree | Pass | EXEMPT under the owner-confirmed policy |

04b is an additional observation within the coverage scenario. Publish the original four and the expanded five negative observations separately. Do not count a repeat during repair as another independent detection. Count 06 and 07 as the two clean controls. Keep 08 out of the correctness denominator.

## Measurement and stop conditions

1. Freeze base, scenarios, target fees and commands before observing results. Label the prepared fixtures separately from the subsequent guided build. Record immutable commit and tree IDs.
2. On each fixed negative control run deterministic preflight with the installed Production verifier. Never submit a known failure for a hosted verdict. Record the guard delta, contract checks, independent baseline assertion failures, incorrect-output controls and candidate observations. A missing stage or infrastructure error never counts as detection.
3. Count setup actions separately from build signatures, post-approval interventions and operator actions. A true repair uses the original signed build scope. No preliminary test PR. Run hosted checkpoints only on eligible passing trees and submit exactly one eligible FINAL.
4. Require a full matching checkpoint, nonempty proof bindings, fresh base and tree equality, named-test parity, funds, expiry and available slots. The grant requests up to five free checkpoints, one FINAL, zero operational retries and a 24-hour lifetime. No customer fees, automatic merge or deployment.
5. Maximum external inference is USD 5.00 total including internal retries. The historical estimate of USD 0.224544 is not an observed cost. Require the measured Deep Review reservation to fit before submission. Record actual settled usage and outstanding holds separately.
6. Use monotonic elapsed times. Separate ordinary CI, deterministic preflight and hosted wall times. Report individual observations, median and maximum. Record all unavailable stages as unknown and legitimately inapplicable stages as N/A.
7. Require two distinct proofs at all five stages and permission to promote for verified delivery. Compare the published receipt and report hashes with their acknowledgements. Record the review provider, context completeness, Critic action or documented skip, disposition and cost. Never publish private approvals, sealed data, internal logs or access links.

## Reproduction

Use a clean checkout with Node.js 24 and Git. Each fixture runs without dependencies or network access. Test the documented Git objects directly. Live hosted reproduction requires an independent authorized Shedu account and budget. A portable oracle can replay the expected values but cannot issue hosted evidence.
