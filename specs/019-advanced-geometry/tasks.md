# Tasks: Complex roofs and irregular diaphragms
**Feature**: `019-advanced-geometry` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F019/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-019-05, FR-019-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/019-advanced-geometry/` before implementing numerical logic. [FR-019-06]

## Phase 3: User Story 1 — Complex geometry (P1)
**Independent Test**: A valley reaction is not spread uniformly to an unrelated wall.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for complex geometry in `tests/Unit/advanced-geometry/` [FR-019-01].
- [ ] T006 [US1] Implement complex geometry in `src/Modeling/Advanced/` after source/eligibility review; Model L/T/U plans, hip/valley roofs, dormers, overhangs, split levels and discontinuities with actual surfaces and supports. [FR-019-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/advanced-geometry/`; record observed result, evidence and reviewer findings in `docs/evidence/019-advanced-geometry/` [FR-019-01].

## Phase 4: User Story 2 — Wind and gravity mapping (P1)
**Independent Test**: A complex roof outside verified coefficient applicability is blocked.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for wind and gravity mapping in `tests/Unit/advanced-geometry/` [FR-019-02].
- [ ] T009 [US2] Implement wind and gravity mapping in `src/Modeling/Advanced/` after source/eligibility review; Resolve applicable wind pressure zones and roof load tributaries for each supported geometry; propagate reactions and check intersections. [FR-019-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/advanced-geometry/`; record observed result, evidence and reviewer findings in `docs/evidence/019-advanced-geometry/` [FR-019-02].

## Phase 5: User Story 3 — Irregular lateral analysis (P1)
**Independent Test**: A re-entrant corner cannot be ignored or replaced by a filled rectangular diaphragm.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for irregular lateral analysis in `tests/Unit/advanced-geometry/` [FR-019-03].
- [ ] T012 [US3] Implement irregular lateral analysis in `src/Modeling/Advanced/` after source/eligibility review; Evaluate diaphragm discontinuities, re-entrant corners, offsets, torsion, collectors and stiffness-based/semirigid analysis when required. [FR-019-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/advanced-geometry/`; record observed result, evidence and reviewer findings in `docs/evidence/019-advanced-geometry/` [FR-019-03].

## Phase 6: User Story 4 — Transfer and verification (P1)
**Independent Test**: An unsupported lateral transfer remains unresolved and prevents final design.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for transfer and verification in `tests/Unit/advanced-geometry/` [FR-019-04].
- [ ] T015 [US4] Implement transfer and verification in `src/Modeling/Advanced/` after source/eligibility review; Trace nonstacked walls, transfer beams, drag paths and multi-level reactions; independently verify geometry and load equilibrium. [FR-019-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/advanced-geometry/`; record observed result, evidence and reviewer findings in `docs/evidence/019-advanced-geometry/` [FR-019-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Modeling/Advanced/` and integration tests. [FR-019-05, FR-019-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-019-06; SC-019-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-019-05, FR-019-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
