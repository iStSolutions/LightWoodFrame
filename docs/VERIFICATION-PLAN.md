# Verification and validation plan

1. Requirements quality: check clarity, scope, code applicability, testability and data availability; reviewer owns checklist state.
2. Unit tests: exact conversion, properties, sign conventions, equation branches, valid/invalid boundaries, missing data. Use independent expected values, not copied implementation logic.
3. Integration: load graph transfer, concurrent combinations, solver stability, design dependencies, invalidation, reports/drawings/BOM consistency.
4. Benchmarks: synthetic cases first, then source-controlled reference inputs and outputs from register; document tolerances separately by metric. For each load case check force/moment equilibrium. Compare US/SI and repeat-run determinism.
5. Adversarial/regression: disconnected supports, load duplication, unsupported geometry, invalid capacity, stale snapshots, wrong edition, non-convergent solver, code threshold, openings and load direction reversal. Add every root-cause fix as regression.
6. Engineering review: separate implementer and reviewer; independently derive or retrieve expected values from verified sources. No AI-only approval for construction.
7. Release gate: all mandatory requirements and supported scope validated, no unresolved critical issues, actual build/test evidence, review sign-off, data hashes, limitations, version and changelog. Draft/Not for construction until appropriate human approval.

Evidence location: `docs/evidence/<feature>/<test-id>.md` or authorized artifact store, referenced by commit hash. Record command, environment, input version, expected/actual, tolerance, result, reviewer and date. Empty test run is not success. Documentation validator checks only spec structure.
