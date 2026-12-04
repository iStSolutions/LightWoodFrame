# Tasks: Core building model, units & persistence
**Feature**: `001-core-model` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F001/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-001-05, FR-001-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/001-core-model/` before implementing numerical logic. [FR-001-06]

## Phase 3: User Story 1 — Typed quantities (P1)
**Independent Test**: A 12 ft member converts to 3.6576 m and back; a 2×4 nominal section cannot be used as actual section geometry.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for typed quantities in `tests/Unit/core-model/` [FR-001-01].
- [ ] T006 [US1] Implement typed quantities in `src/Core/` after source/eligibility review; Use dimension-safe quantities with explicit US/SI conversion, actual versus nominal lumber dimensions, signed local/global axes and tolerance policy. [FR-001-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/core-model/`; record observed result, evidence and reviewer findings in `docs/evidence/001-core-model/` [FR-001-01].

## Phase 4: User Story 2 — Canonical model (P1)
**Independent Test**: Creating and moving a member preserves its ID; deleting a referenced support invalidates dependent objects.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for canonical model in `tests/Unit/core-model/` [FR-001-02].
- [ ] T009 [US2] Implement canonical model in `src/Core/` after source/eligibility review; Represent project, code profile, levels, grids, spaces, wall/roof/floor surfaces, openings, framing members, support interfaces, connections and foundations with persistent IDs. [FR-001-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/core-model/`; record observed result, evidence and reviewer findings in `docs/evidence/001-core-model/` [FR-001-02].

## Phase 5: User Story 3 — Model validation (P1)
**Independent Test**: A zero-length beam, duplicate wall and dangling support produce distinct actionable diagnostics.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for model validation in `tests/Unit/core-model/` [FR-001-03].
- [ ] T012 [US3] Implement model validation in `src/Core/` after source/eligibility review; Detect degeneracy, duplicates, overlaps, invalid references, unsupported topology, unconnected members and inconsistent elevations; do not silently fix physical geometry. [FR-001-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/core-model/`; record observed result, evidence and reviewer findings in `docs/evidence/001-core-model/` [FR-001-03].

## Phase 6: User Story 4 — Persistence and dependency tracking (P1)
**Independent Test**: Save/reopen reproduces canonical inputs; changing a support marks dependent results OUTDATED without erasing prior evidence.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for persistence and dependency tracking in `tests/Unit/core-model/` [FR-001-04].
- [ ] T015 [US4] Implement persistence and dependency tracking in `src/Core/` after source/eligibility review; Store versioned project schema, explicit units, revision hash, input provenance and calculation invalidation; provide migration, backup and undo transaction semantics. [FR-001-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/core-model/`; record observed result, evidence and reviewer findings in `docs/evidence/001-core-model/` [FR-001-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Core/` and integration tests. [FR-001-05, FR-001-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-001-06; SC-001-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-001-05, FR-001-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
