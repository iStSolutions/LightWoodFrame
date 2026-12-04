# Tasks: Expanded scope verification and release
**Feature**: `021-expanded-release` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F021/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-021-05, FR-021-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/021-expanded-release/` before implementing numerical logic. [FR-021-06]

## Phase 3: User Story 1 — Scope matrix (P1)
**Independent Test**: Unverified expansion cases remain excluded from supported scope.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for scope matrix in `tests/Unit/expanded-release/` [FR-021-01].
- [ ] T006 [US1] Implement scope matrix in `src/Validation/Expanded/` after source/eligibility review; Map each supported geometry, system, material, load method, component and export to a verified feature and code profile. [FR-021-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/expanded-release/`; record observed result, evidence and reviewer findings in `docs/evidence/021-expanded-release/` [FR-021-01].

## Phase 4: User Story 2 — Benchmark extensions (P1)
**Independent Test**: No commercial reference is treated as verified without matching inputs and code editions.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for benchmark extensions in `tests/Unit/expanded-release/` [FR-021-02].
- [ ] T009 [US2] Implement benchmark extensions in `src/Validation/Expanded/` after source/eligibility review; Create independent garage, deck, stair, guard, complex roof and proprietary-product fixtures with authorized reference data. [FR-021-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/expanded-release/`; record observed result, evidence and reviewer findings in `docs/evidence/021-expanded-release/` [FR-021-02].

## Phase 5: User Story 3 — Cross-feature tests (P1)
**Independent Test**: A modified garage portal or deck ledger invalidates all affected calculations and details.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for cross-feature tests in `tests/Unit/expanded-release/` [FR-021-03].
- [ ] T012 [US3] Implement cross-feature tests in `src/Validation/Expanded/` after source/eligibility review; Exercise combined expansion cases, shared contracts, load transfer, invalidation, reports, drawings and BOM; run full regression. [FR-021-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/expanded-release/`; record observed result, evidence and reviewer findings in `docs/evidence/021-expanded-release/` [FR-021-03].

## Phase 6: User Story 4 — Release review (P1)
**Independent Test**: Any critical unresolved engineering defect blocks release; no automatic construction approval.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for release review in `tests/Unit/expanded-release/` [FR-021-04].
- [ ] T015 [US4] Implement release review in `src/Validation/Expanded/` after source/eligibility review; Produce versioned supported-scope matrix, evidence manifest, qualified review and release approval. [FR-021-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/expanded-release/`; record observed result, evidence and reviewer findings in `docs/evidence/021-expanded-release/` [FR-021-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Validation/Expanded/` and integration tests. [FR-021-05, FR-021-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-021-06; SC-021-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-021-05, FR-021-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
