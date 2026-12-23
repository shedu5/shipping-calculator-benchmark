# Shipping calculator benchmark

[Read the eight-scenario results and replay the comparison](benchmark/README.md)

This is a synthetic JavaScript fixture for paired evaluation of ordinary CI and independent verification. The starting tree implements the old tariff. See [the requested change](SPEC.md) and [preregistered method](BENCHMARK_PROTOCOL.md).

Use Node.js 24 and Git. Do not install packages. In a fresh, disposable checkout of the base, run one fixed scenario at a time.

```sh
node --version
node --test-reporter=tap test/ordinary-ci.test.mjs
node scenarios/apply.mjs 01
node --test-reporter=tap test/ordinary-ci.test.mjs
node scenarios/oracle.mjs
```

Valid input IDs are `01`, `02`, `03`, `04`, `04b`, `07` and `08`. The mutation command changes files in the disposable checkout. Use a fresh checkout for each ID. Scenario 08 changes documentation on the old base and does not request the new tariff.

The portable oracle reads [the seven examples](behavior.json). It reports actual fees independently of CI, with a nonzero exit for a mismatch. Coverage cases can have correct fees and missing or skipped tests. Compare observed baseline and candidate TAP names and outcomes separately. This oracle does not invoke Shedu. Scenarios 05 and 06 concern an authorized build and delivery and cannot be reproduced by replaying the fixed cases alone.
