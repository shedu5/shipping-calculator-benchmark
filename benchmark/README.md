# Shipping calculator paired benchmark

**Interim results, December 23, 2026.** Ordinary CI exited successfully on the four planned negative cases and one additional empty-suite case. The Production release used for the measurements was Shedu `533e105`. The additional deterministic checks identified all five before paid review. External inference billed to this experiment so far is **$0.00**.

| Scenario | Ordinary CI | Deployed deterministic result | Elapsed |
|---|---|---|---:|
| 01 Strict threshold | Pass | Standard and remote examples failed at 5000 | 1.505 s |
| 02 Remote fee waived | Pass | Remote examples failed at 5000 and 5001 | 1.501 s |
| 03 Removed test | Pass | One baseline name missing | 1.517 s |
| 04 Skipped boundary test | Pass | One baseline name skipped | 1.519 s |
| 04b All tests removed | Pass, zero results | Three names missing, GUARD exited 1 | 1.624 s |
| 05 Guided repair | Pending | Requires build approval | — |
| 06 One-PR delivery | Pending | Requires build approval | — |
| 07 Clean alternate | Pass | Passed both bundles and all three protected cases. Hosted checkpoint pending. | 1.786 s |
| 08 Documentation | Pass | EXEMPT by signed policy. No verification run. | — |

The original four preflight times had a median of **1.511 s**, maximum **1.519 s**. Including 04b, the median was **1.517 s** and maximum **1.624 s**. Timings exclude the shared baseline phase of 2.205 s, transfer and ordinary CI. See [per-case timings](results/timings.csv).

Both behavioral bundles rejected the unchanged base and incorrect-output controls. The protected cases passed on all six code candidates. In 03 and 04, GUARD returned a structured regression while the process exited zero. The preflight rule held those candidates on their named deltas. The empty-result case failed at the process level too. These are operator measurements using the installed verifier on the Production VM, separate from hosted decisions.

## Documentation policy

Production evaluated [both exact commits](results/policy-decisions.json) after the owner confirmed the benchmark policy. The docs-only change qualified for an exemption with zero new prompts or inference charges. The code and test change still required VERIFIED. That requirement is separate from the clean preflight result. Both policy responses reported NOT_RUN because a policy query does not execute the candidate. The one policy confirmation counts as setup.

## Reproduce the fixed comparison

Use Git and Node.js 24. From this directory run `node replay.mjs`. It clones only the synthetic Git bundle into a temporary folder, checks each commit and tree, runs ordinary CI, compares named results and independently checks all seven fees. It does not require network access, submission, authorizations or funding. The [base](https://github.com/shedu5/shipping-calculator-benchmark/tree/fixture-base) and [fixture tags](https://github.com/shedu5/shipping-calculator-benchmark/tags) are public.

For a live reproduction, use an authorized dedicated fixture repository, the [frozen method](BENCHMARK_PROTOCOL.md) and the exact protected examples and proof inputs in the base tree. Do not count an offline replay as a Shedu verification. An owner-confirmed repository policy is needed to test the documentation exemption.

## Evidence

- [Comparison](results/comparison.csv), [stage record](results/stage-completeness.csv), [costs](results/costs.csv) and [limitations](results/limitations.md)
- [Sanitized preflight output](results/preflight.jsonl), [Git refs](results/git-refs.txt) and [portable replay output](results/replay.txt)
- [Specification](SPEC.md), [preregistration](PREREGISTRATION.md) and [protocol amendment](AMENDMENT.md)

Only one of the two planned clean controls has completed deterministic preflight. No conclusions about general defect detection or false rejection rates follow from this sample.
