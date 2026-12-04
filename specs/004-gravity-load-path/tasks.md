# Tasks: Gravity loads & load-path graph
**Feature**: `004-gravity-load-path` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F004/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-004-05, FR-004-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/004-gravity-load-path/` before implementing numerical logic. [FR-004-06]

## Phase 3: User Story 1 — Load cases (P1)
**Independent Test**: Self-weight is counted once, and an opening reduces area load only where physically applicable.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for load cases in `tests/Unit/gravity-load-path/` [FR-004-01].
- [ ] T006 [US1] Implement load cases in `src/Loads/Gravity/` after source/eligibility review; Represent D, L, Lr, S, R and other applicable actions separately; include self-weight, finishes, partitions, equipment and tributary footprints. [FR-004-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/gravity-load-path/`; record observed result, evidence and reviewer findings in `docs/evidence/004-gravity-load-path/` [FR-004-01].

## Phase 4: User Story 2 — Tributary distribution (P1)
**Independent Test**: Uniformly loaded simply supported joists reproduce analytical support reactions; unsupported two-way cases are identified.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for tributary distribution in `tests/Unit/gravity-load-path/` [FR-004-02].
- [ ] T009 [US2] Implement tributary distribution in `src/Loads/Gravity/` after source/eligibility review; Resolve one-way tributary widths, supported floor and roof areas, point and line loads, edge/cantilever contributions and physical load directions. [FR-004-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/gravity-load-path/`; record observed result, evidence and reviewer findings in `docs/evidence/004-gravity-load-path/` [FR-004-02].

## Phase 5: User Story 3 — Load transfer (P1)
**Independent Test**: A beam reaction becomes a point load on its supporting post with no double count.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for load transfer in `tests/Unit/gravity-load-path/` [FR-004-03].
- [ ] T012 [US3] Implement load transfer in `src/Loads/Gravity/` after source/eligibility review; Build a directed load graph with source IDs, receiving supports, reaction coordinates, load case IDs and transfer records; reject cycles or unknown support. [FR-004-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/gravity-load-path/`; record observed result, evidence and reviewer findings in `docs/evidence/004-gravity-load-path/` [FR-004-03].

## Phase 6: User Story 4 — Balance diagnostics (P1)
**Independent Test**: Deleting a supporting post causes a blocking load-path diagnostic; no final status is PASS.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for balance diagnostics in `tests/Unit/gravity-load-path/` [FR-004-04].
- [ ] T015 [US4] Implement balance diagnostics in `src/Loads/Gravity/` after source/eligibility review; Reconcile local and global force and moment balances by case; report unassigned, duplicated or ambiguous loads. [FR-004-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/gravity-load-path/`; record observed result, evidence and reviewer findings in `docs/evidence/004-gravity-load-path/` [FR-004-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Loads/Gravity/` and integration tests. [FR-004-05, FR-004-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-004-06; SC-004-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-004-05, FR-004-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
