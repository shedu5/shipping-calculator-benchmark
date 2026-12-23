# Interpretation

The fixed changes are synthetic. CI here accepts a zero process exit. CI with minimum test counts, extra boundary tests or other policy gates can differ. The same builder and Git trees were used in both arms. The design does not measure how often builders introduce mistakes.

The deployed run used the installed verifier in isolated Docker workspaces on the Production machine. These were operator preflights. No hosted candidate was submitted. The operator passed preregistered bundle definitions through the installed validation code. Build approval, hosted proof consumption, independent review and delivery remain unmeasured. N/A marks a stage outside the measurement and pending marks one that requires an outstanding authorization.

Timings are single observations. Candidate time starts at contract-plan evaluation and includes GUARD, both behavior checks and the protected contract. Ordinary CI time, shared baseline setup, transfers, operator scheduling, signing and any hosted queue time are separate. The shared validation cost in time was 2204.742 ms. For this run, ordinary CI was executed for every fixed tree before any candidate preflight.

No billed builder API was invoked. The experiment meters incremental external inference and does not price the operator's existing Codex session or the VM. The historical estimate in the preregistration is not a charge. The preregistration was frozen locally. It was not independently timestamped on a public remote before execution.
