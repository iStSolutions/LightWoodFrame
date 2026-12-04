# Tasks: Wind MWFRS & components and cladding
**Feature**: `007-wind` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F007/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-007-05, FR-007-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/007-wind/` before implementing numerical logic. [FR-007-06]

## Phase 3: User Story 1 — Hazard and eligibility (P1)
**Independent Test**: Missing exposure or enclosure blocks final design; changing site invalidates wind results.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for hazard and eligibility in `tests/Unit/wind/` [FR-007-01].
- [ ] T006 [US1] Implement hazard and eligibility in `src/Loads/Wind/` after source/eligibility review; Record site, edition, risk category, V basis, exposure by direction, Kzt, Ke, enclosure, mean roof height, roof slope and applicable procedure. [FR-007-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/wind/`; record observed result, evidence and reviewer findings in `docs/evidence/007-wind/` [FR-007-01].

## Phase 4: User Story 2 — MWFRS cases (P1)
**Independent Test**: Both internal pressure signs and required wind orientations are retained with unique IDs and no double Kd or 0.6W.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for mwfrs cases in `tests/Unit/wind/` [FR-007-02].
- [ ] T009 [US2] Implement mwfrs cases in `src/Loads/Wind/` after source/eligibility review; Implement a verified low-rise procedure, external/internal pressures, wind directions, code-required cases, roof overhangs and minimum load; distinguish pressure and resultant. [FR-007-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/wind/`; record observed result, evidence and reviewer findings in `docs/evidence/007-wind/` [FR-007-02].

## Phase 5: User Story 3 — C&C pressures (P1)
**Independent Test**: Corner and field components receive appropriate distinct zone records; out-of-scope roof geometry is blocked.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for c&c pressures in `tests/Unit/wind/` [FR-007-03].
- [ ] T012 [US3] Implement c&c pressures in `src/Loads/Wind/` after source/eligibility review; Determine wall/roof zones and effective wind area by component and direction; use verified coefficients for geometry and area. [FR-007-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/wind/`; record observed result, evidence and reviewer findings in `docs/evidence/007-wind/` [FR-007-03].

## Phase 6: User Story 4 — Load mapping (P1)
**Independent Test**: Force and moment totals agree with independent surface integration; uplift remains a signed reaction.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for load mapping in `tests/Unit/wind/` [FR-007-04].
- [ ] T015 [US4] Implement load mapping in `src/Loads/Wind/` after source/eligibility review; Integrate signed pressures over actual surfaces, project to global axes, transfer reactions to diaphragms, components and uplift connections without double counting MWFRS/C&C. [FR-007-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/wind/`; record observed result, evidence and reviewer findings in `docs/evidence/007-wind/` [FR-007-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Loads/Wind/` and integration tests. [FR-007-05, FR-007-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-007-06; SC-007-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-007-05, FR-007-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
