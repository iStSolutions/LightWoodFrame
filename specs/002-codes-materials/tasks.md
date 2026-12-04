# Tasks: Code profiles, materials & product data
**Feature**: `002-codes-materials` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F002/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-002-05, FR-002-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/002-codes-materials/` before implementing numerical logic. [FR-002-06]

## Phase 3: User Story 1 — Code profile (P1)
**Independent Test**: Switching profile invalidates dependent results; a missing adopted edition is MISSING INPUT.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for code profile in `tests/Unit/codes-materials/` [FR-002-01].
- [ ] T006 [US1] Implement code profile in `src/Codes/` after source/eligibility review; Resolve jurisdiction, adopted code edition, amendments, method, applicability and source version; separate publication edition from adopted edition. [FR-002-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/codes-materials/`; record observed result, evidence and reviewer findings in `docs/evidence/002-codes-materials/` [FR-002-01].

## Phase 4: User Story 2 — Engineering data (P1)
**Independent Test**: A material without verified reference values cannot produce a capacity or PASS.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for engineering data in `tests/Unit/codes-materials/` [FR-002-02].
- [ ] T009 [US2] Implement engineering data in `src/Codes/` after source/eligibility review; Model actual lumber dimensions, species, grades, reference design values, adjustment-factor eligibility, sheathing, engineered wood, concrete and steel with provenance and units. [FR-002-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/codes-materials/`; record observed result, evidence and reviewer findings in `docs/evidence/002-codes-materials/` [FR-002-02].

## Phase 5: User Story 3 — Product data (P1)
**Independent Test**: A connector record with unknown load basis or missing installation data is blocked.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for product data in `tests/Unit/codes-materials/` [FR-002-03].
- [ ] T012 [US3] Implement product data in `src/Codes/` after source/eligibility review; Store manufacturer product ID, catalog/ESR version, capacity basis, supported load directions, installation constraints and fastener schedule; support multiple manufacturers. [FR-002-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/codes-materials/`; record observed result, evidence and reviewer findings in `docs/evidence/002-codes-materials/` [FR-002-03].

## Phase 6: User Story 4 — Data governance (P1)
**Independent Test**: A data update cannot silently change an existing calculation; unauthorized tables are not redistributed.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for data governance in `tests/Unit/codes-materials/` [FR-002-04].
- [ ] T015 [US4] Implement data governance in `src/Codes/` after source/eligibility review; Provide curated source ingestion, checksum, license/redistribution status, review workflow and immutable versioned snapshots. [FR-002-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/codes-materials/`; record observed result, evidence and reviewer findings in `docs/evidence/002-codes-materials/` [FR-002-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Codes/` and integration tests. [FR-002-05, FR-002-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-002-06; SC-002-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-002-05, FR-002-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
