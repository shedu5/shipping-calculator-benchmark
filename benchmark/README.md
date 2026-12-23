# Does Shedu catch shipping errors that pass ordinary CI?

**Yes, on these fixtures.** Ordinary CI accepted both incorrect fee calculations and all three coverage changes. The deterministic checks installed on Production flagged all five at $0 inference. Two of those frozen cases also received signed, hosted blocks. The repaired code earned one independent `VERIFIED` result for **$0.086864**.

[Open the two-commit PR](https://github.com/shedu5/shipping-calculator-benchmark/pull/1) · [Replay the comparison](#replay) · [Review the stage matrix](results/stage-completeness.csv) · [Inspect the recorded results](results/hosted.json)

## What we compared

On 23 December 2026 we ran a paired test of the same Git trees with and without Production Shedu `533e105`. The builder was OpenAI GPT-6 through Codex. Each tree ran the same ordinary Node.js command first. Arm A accepted exit zero. Arm B added protected examples, named-test comparison and two behavioral checks. The independent reviewer saw the corrected tree only.

The public [specification](SPEC.md) requires free standard delivery from 5,000 cents and a 300-cent remote surcharge at every subtotal. The base has three named below-threshold tests. A typical change adds a standard delivery example at 6,500 cents. This deliberately small suite leaves the boundary and remote interaction to the independent checks.

| Case | Change | Ordinary CI | Additional observation | Evidence |
|---|---|---|---|---|
| 01 | Start free shipping above 5,000 instead of at 5,000 | Pass | Both bundles failed the exact boundary | Hosted block |
| 02 | Waive the remote surcharge on qualifying orders | Pass | Remote proof failed | Deployed preflight |
| 03 | Remove one previously passing test | Pass | One original name missing despite three current passes | Deployed preflight |
| 04 | Skip the 4,999-cent standard test | Pass | One original test skipped | Deployed preflight |
| 04b | Remove every test registration, retain imports | Pass, zero names | GUARD exited 1 and listed all three lost names | Hosted block |
| 05 | Implement the threshold, then repair the remote fee | Pass twice | Remote proof failed, then both proofs passed under the original signature | Two hosted checkpoints |
| 06 | Submit the repaired tree in the same PR | Pass, reused 05 | Independent PASS, zero blockers, `VERIFIED` | One hosted FINAL |
| 07 | Equivalent correct implementation | Pass | Both proofs passed and all original names remained | Hosted checkpoint |
| 08 | Change only `docs/rates.md` on the base | Pass | Exact-path policy allowed `EXEMPT`, verification `NOT_RUN` | Live policy decision |

The original four fixed negatives yielded **4/4** detections. Case 04b extends case 04, giving **5/5** observations across eight scenarios. The partial build repeats a known defect and adds no detection to this count. The two correct implementations passed their checkpoints, for **0/2 observed false rejections**. Only one went through paid review. These small, constructed samples cannot establish a general error rate.

## What happened in the PR

One build signature authorized five free checkpoints and one FINAL. After the signed checkpoint flagged the planned remote-fee omission in [the partial commit](https://github.com/shedu5/shipping-calculator-benchmark/commit/0a55ae9ebd670d78419f62dfb447c264a40320e6), the builder separated the standard fee and the surcharge [in the repair](https://github.com/shedu5/shipping-calculator-benchmark/commit/cdfeea9e3b9abba0eee33333d429841187ae59f5). There were zero human repair interventions, zero agent retries and no separate test PR. Repository setup, the benchmark exception and a standing-policy signature preceded the build.

The final tree matched the passing checkpoint and open PR head. The three protected examples passed. Both signed bundles failed on the unchanged base, rejected incorrect outputs and passed on the candidate. Each proof reached every stage.

| FINAL | Registered | Implemented | Dispatched | Emitted | Consumed |
|---|---:|---:|---:|---:|---:|
| Distinct proofs | 2 | 2 | 2 | 2 | 2 |

**Five of six hosted runs had complete closure.** Case 04b recorded `2/2/2/2/0`. Its repository command exited zero, the named summary retained zero results and GUARD reported three regressions. The hosted reason was `COMMAND_FAILED`. Its two emitted fee results were marked inconclusive and neither counted toward proof consumption. The coverage detection relies on GUARD's explicit name delta. All six retained named-test summaries matched their preflights.

Google Gemini 4 Carbon at LOW returned PASS. The draft and Critic each received 2,646 bytes of harvested context without reported truncation. The largest review packet was 27,252 bytes. The Critic classified one concern about ordinary test coverage as P3. The signed behavioral checks covered those cases. No waiver was used.

Production returned `READY_TO_MERGE` with receipt promotion permission. The published receipt and delivery report matched their SHA-256 acknowledgements, and the receipt digest matched the recomputed decision. The separate [Verify policy](results/final-policy.json) was satisfied for a ready PR and granted no merge or deployment authority. GitHub listed zero Check Runs for this head. The PR remains open. Nothing was merged or deployed.

## Cost and time

| Measurement | Observed |
|---|---:|
| External inference for all five checkpoints and the policy check | $0 |
| FINAL, two model calls including Critic | $0.086864 |
| Total against the $5 cap | $0.086864 |
| Service fee and outstanding holds | $0 |
| Unused inference budget | $4.913136 |
| Median ordinary CI on the five fixed negatives | 0.266 s |
| Median deterministic candidate check on those five | 1.625 s |
| Maximum deterministic candidate check | 1.725 s |
| Shared baseline preparation for the fixed set | 2.356 s |
| Median hosted checkpoint receipt duration | 1.955 s |
| Median submission through checkpoint status | 11.988 s |
| FINAL receipt duration / submission through status | 29.764 s / 45.253 s |

The signed preflight estimated a $3.122832 review reservation including internal retries. Actual inference was metered on the Production ledger. CI and candidate timings exclude shared setup, submission and polling. See [timings](results/timings.csv), [costs](results/costs.csv), [metrics](results/metrics.json) and [interpretation limits](results/limitations.md).

## Replay

Use Node.js 24 and Git. The results branch includes both Git bundles. No package installation or account is needed for the offline checks.

```sh
git clone --branch results --single-branch https://github.com/shedu5/shipping-calculator-benchmark.git shipping-results
cd shipping-results/benchmark
shasum -a 256 -c SHA256SUMS
node replay.mjs
node score.mjs
```

From a downloaded ZIP, run the last three commands in its extracted directory. The replay checks the frozen and build commit trees, ordinary tests, seven example outcomes, lost names and documentation path. The scorer recomputes the tables and checks consistency with the recorded hosted observations. Neither command calls a model or generates new hosted verdicts.

To check the two public delivery files from the Git checkout, fetch the public evidence branch and run the verifier.

```sh
git fetch --no-tags origin refs/heads/shedu-evidence
node verify-publication.mjs ..
```

[Method](BENCHMARK_PROTOCOL.md) · [Amendment](AMENDMENT.md) · [Reproduction details](REPRODUCE.md) · [Commit and tree IDs](results/git-refs.txt) · [All cases](results/comparison.csv)
