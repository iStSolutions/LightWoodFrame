# Tasks: Diaphragms, shear walls, chords & collectors
**Feature**: `009-lateral-system` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F009/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-009-05, FR-009-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/009-lateral-system/` before implementing numerical logic. [FR-009-06]

## Phase 3: User Story 1 — Diaphragm classification (P1)
**Independent Test**: A disconnected or re-entrant diaphragm cannot be treated automatically as a rectangle.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for diaphragm classification in `tests/Unit/lateral-system/` [FR-009-01].
- [ ] T006 [US1] Implement diaphragm classification in `src/Design/Lateral/` after source/eligibility review; Evaluate eligibility for flexible, rigid or semi-rigid modeling; determine boundary supports, openings, shear, chord, splice, collectors and deflection. [FR-009-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/lateral-system/`; record observed result, evidence and reviewer findings in `docs/evidence/009-lateral-system/` [FR-009-01].

## Phase 4: User Story 2 — Shear wall methods (P1)
**Independent Test**: A narrow pier outside method limits is rejected, not credited with unadjusted full strength.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for shear wall methods in `tests/Unit/lateral-system/` [FR-009-02].
- [ ] T009 [US2] Implement shear wall methods in `src/Design/Lateral/` after source/eligibility review; Implement segmented walls first, then perforated and FTAO where verified; evaluate geometry, aspect ratio, sheathing, nailing, boundary conditions and opening effects. [FR-009-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/lateral-system/`; record observed result, evidence and reviewer findings in `docs/evidence/009-lateral-system/` [FR-009-02].

## Phase 5: User Story 3 — Lateral distribution (P1)
**Independent Test**: Story wall forces and moments reconcile with applied diaphragm actions.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for lateral distribution in `tests/Unit/lateral-system/` [FR-009-03].
- [ ] T012 [US3] Implement lateral distribution in `src/Design/Lateral/` after source/eligibility review; Distribute compatible story forces and torsion using supported diaphragm assumptions; trace transfer and discontinuities between levels. [FR-009-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/lateral-system/`; record observed result, evidence and reviewer findings in `docs/evidence/009-lateral-system/` [FR-009-03].

## Phase 6: User Story 4 — Overturning and drift (P1)
**Independent Test**: A garage opening with insufficient lateral wall length fails or requires engineered portal/frame; no automatic capacity credit.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for overturning and drift in `tests/Unit/lateral-system/` [FR-009-04].
- [ ] T015 [US4] Implement overturning and drift in `src/Design/Lateral/` after source/eligibility review; Calculate end tension/compression, uplift interaction, chord/collector demands, wall/diaphragm drift and stacking; pass demands to connections and foundation. [FR-009-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/lateral-system/`; record observed result, evidence and reviewer findings in `docs/evidence/009-lateral-system/` [FR-009-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Design/Lateral/` and integration tests. [FR-009-05, FR-009-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-009-06; SC-009-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-009-05, FR-009-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
