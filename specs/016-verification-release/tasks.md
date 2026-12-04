# Tasks: Benchmarks, independent verification & release
**Feature**: `016-verification-release` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F016/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-016-05, FR-016-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/016-verification-release/` before implementing numerical logic. [FR-016-06]

## Phase 3: User Story 1 — Benchmark register (P1)
**Independent Test**: AWC 2018 results are not reused as 2024 expected values without reconciliation.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for benchmark register in `tests/Unit/verification-release/` [FR-016-01].
- [ ] T006 [US1] Implement benchmark register in `src/Validation/` after source/eligibility review; Version reference files and exact code editions, provenance, expected outputs, independent reviewer, tolerances and limitations; use synthetic fixtures until real inputs are verified. [FR-016-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/verification-release/`; record observed result, evidence and reviewer findings in `docs/evidence/016-verification-release/` [FR-016-01].

## Phase 4: User Story 2 — End-to-end tests (P1)
**Independent Test**: Missing reference drawings or unverified inputs remain blocked and do not count as validated benchmarks.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for end-to-end tests in `tests/Unit/verification-release/` [FR-016-02].
- [ ] T009 [US2] Implement end-to-end tests in `src/Validation/` after source/eligibility review; Verify ADU and Wind House candidates plus synthetic one/two-story models; cover gravity, wind, seismic, lateral, uplift, foundation, drawings and BOM. [FR-016-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/verification-release/`; record observed result, evidence and reviewer findings in `docs/evidence/016-verification-release/` [FR-016-02].

## Phase 5: User Story 3 — Regression and adversarial cases (P1)
**Independent Test**: A prior bug cannot be marked fixed without a regression test and review evidence.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for regression and adversarial cases in `tests/Unit/verification-release/` [FR-016-03].
- [ ] T012 [US3] Implement regression and adversarial cases in `src/Validation/` after source/eligibility review; Test boundary values, geometry changes, unsupported topology, units, signs, duplicate loads, mechanisms and stale outputs; reproduce and fix root causes. [FR-016-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/verification-release/`; record observed result, evidence and reviewer findings in `docs/evidence/016-verification-release/` [FR-016-03].

## Phase 6: User Story 4 — Release gate (P1)
**Independent Test**: Unresolved critical engineering defects block release; no silent deployment or main-branch bypass.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for release gate in `tests/Unit/verification-release/` [FR-016-04].
- [ ] T015 [US4] Implement release gate in `src/Validation/` after source/eligibility review; Record version, supported scope, source/data hashes, build/test logs, independent technical review, changelog and limitations; require qualified engineer review for construction use. [FR-016-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/verification-release/`; record observed result, evidence and reviewer findings in `docs/evidence/016-verification-release/` [FR-016-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Validation/` and integration tests. [FR-016-05, FR-016-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-016-06; SC-016-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-016-05, FR-016-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
