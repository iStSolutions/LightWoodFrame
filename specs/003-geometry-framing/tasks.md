# Tasks: Parametric geometry & automatic framing
**Feature**: `003-geometry-framing` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F003/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-003-05, FR-003-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/003-geometry-framing/` before implementing numerical logic. [FR-003-06]

## Phase 3: User Story 1 — Geometry input (P1)
**Independent Test**: An invalid self-intersecting polygon or opening outside its wall is rejected.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for geometry input in `tests/Unit/geometry-framing/` [FR-003-01].
- [ ] T006 [US1] Implement geometry input in `src/Modeling/` after source/eligibility review; Create levels, polygons, roof slopes, walls, openings and bearing hints; import geometry through adapter with validation and unit selection. [FR-003-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/geometry-framing/`; record observed result, evidence and reviewer findings in `docs/evidence/003-geometry-framing/` [FR-003-01].

## Phase 4: User Story 2 — Framing generation (P1)
**Independent Test**: An opening generates header/support candidates without deleting adjacent bearing members.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for framing generation in `tests/Unit/geometry-framing/` [FR-003-02].
- [ ] T009 [US2] Implement framing generation in `src/Modeling/` after source/eligibility review; Generate floor joists, rim boards, beams, posts, wall studs, plates, headers, jack/king/cripple studs, rafters or externally supplied truss layouts; preserve user locks. [FR-003-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/geometry-framing/`; record observed result, evidence and reviewer findings in `docs/evidence/003-geometry-framing/` [FR-003-02].

## Phase 5: User Story 3 — Support connectivity (P1)
**Independent Test**: An offset bearing wall without transfer support is blocked; no fabricated support is inserted.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for support connectivity in `tests/Unit/geometry-framing/` [FR-003-03].
- [ ] T012 [US3] Implement support connectivity in `src/Modeling/` after source/eligibility review; Resolve bearing locations, support lengths, member direction, wall stacking, offsets and transfer candidates from geometry and explicit support definitions. [FR-003-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/geometry-framing/`; record observed result, evidence and reviewer findings in `docs/evidence/003-geometry-framing/` [FR-003-03].

## Phase 6: User Story 4 — Geometry editing (P1)
**Independent Test**: Editing joist direction regenerates only affected framing and invalidates its loads and drawings.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for geometry editing in `tests/Unit/geometry-framing/` [FR-003-04].
- [ ] T015 [US4] Implement geometry editing in `src/Modeling/` after source/eligibility review; Offer 2D plans, elevations and 3D preview through view-independent model, controlled editing, conflict diagnostics and change tracking. [FR-003-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/geometry-framing/`; record observed result, evidence and reviewer findings in `docs/evidence/003-geometry-framing/` [FR-003-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Modeling/` and integration tests. [FR-003-05, FR-003-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-003-06; SC-003-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-003-05, FR-003-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
