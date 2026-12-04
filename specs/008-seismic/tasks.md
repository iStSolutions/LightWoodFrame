# Tasks: Seismic hazard & lateral actions
**Feature**: `008-seismic` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F008/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-008-05, FR-008-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/008-seismic/` before implementing numerical logic. [FR-008-06]

## Phase 3: User Story 1 — Hazard input (P1)
**Independent Test**: An unknown site class does not silently resolve to an assumed approved value.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for hazard input in `tests/Unit/seismic/` [FR-008-01].
- [ ] T006 [US1] Implement hazard input in `src/Loads/Seismic/` after source/eligibility review; Record location, code edition, site class, risk category, spectra and seismic design category; validate source and site assumptions. [FR-008-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/seismic/`; record observed result, evidence and reviewer findings in `docs/evidence/008-seismic/` [FR-008-01].

## Phase 4: User Story 2 — System and method (P1)
**Independent Test**: An out-of-scope irregular structure is REVIEW REQUIRED or UNSUPPORTED.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for system and method in `tests/Unit/seismic/` [FR-008-02].
- [ ] T009 [US2] Implement system and method in `src/Loads/Seismic/` after source/eligibility review; Determine permitted system, R, Ω0, Cd, height and irregularity limits; implement ELF only where applicable. [FR-008-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/seismic/`; record observed result, evidence and reviewer findings in `docs/evidence/008-seismic/` [FR-008-02].

## Phase 5: User Story 3 — Mass and distribution (P1)
**Independent Test**: Story forces sum to base shear and mass provenance is traceable.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for mass and distribution in `tests/Unit/seismic/` [FR-008-03].
- [ ] T012 [US3] Implement mass and distribution in `src/Loads/Seismic/` after source/eligibility review; Compute effective seismic weight with inclusion rules and elevations, base shear and story force distribution; keep directional effects and vertical terms. [FR-008-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/seismic/`; record observed result, evidence and reviewer findings in `docs/evidence/008-seismic/` [FR-008-03].

## Phase 6: User Story 4 — Torsion and drift interfaces (P1)
**Independent Test**: Torsional case requirements are not lost when mapping forces to walls.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for torsion and drift interfaces in `tests/Unit/seismic/` [FR-008-04].
- [ ] T015 [US4] Implement torsion and drift interfaces in `src/Loads/Seismic/` after source/eligibility review; Provide required torsion, orthogonal effects, diaphragm/collector actions, amplified forces and drift data; hand off to lateral design. [FR-008-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/seismic/`; record observed result, evidence and reviewer findings in `docs/evidence/008-seismic/` [FR-008-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Loads/Seismic/` and integration tests. [FR-008-05, FR-008-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-008-06; SC-008-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-008-05, FR-008-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
