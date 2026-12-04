# Tasks: Proprietary engineered wood and truss integration
**Feature**: `020-proprietary-products-trusses` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F020/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-020-05, FR-020-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/020-proprietary-products-trusses/` before implementing numerical logic. [FR-020-06]

## Phase 3: User Story 1 — Product identity (P1)
**Independent Test**: Two products of equal nominal size but different capacity are not treated as interchangeable.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for product identity in `tests/Unit/proprietary-products-trusses/` [FR-020-01].
- [ ] T006 [US1] Implement product identity in `src/Design/Products/` after source/eligibility review; Version manufacturer, product series, grade, dimensions, span/condition limits, design values, installation and license/source data. [FR-020-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/proprietary-products-trusses/`; record observed result, evidence and reviewer findings in `docs/evidence/020-proprietary-products-trusses/` [FR-020-01].

## Phase 4: User Story 2 — Engineered wood checks (P1)
**Independent Test**: An unverified I-joist web hole produces REVIEW REQUIRED, not a generic solid-wood check.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for engineered wood checks in `tests/Unit/proprietary-products-trusses/` [FR-020-02].
- [ ] T009 [US2] Implement engineered wood checks in `src/Design/Products/` after source/eligibility review; Implement approved LVL, PSL, LSL, Glulam and I-joist checks including bearing, stability, web stiffeners, holes and manufacturer limits. [FR-020-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/proprietary-products-trusses/`; record observed result, evidence and reviewer findings in `docs/evidence/020-proprietary-products-trusses/` [FR-020-02].

## Phase 5: User Story 3 — Truss interface (P1)
**Independent Test**: Missing truss reaction cases block downstream design; no metal-plate capacity is invented.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for truss interface in `tests/Unit/proprietary-products-trusses/` [FR-020-03].
- [ ] T012 [US3] Implement truss interface in `src/Design/Products/` after source/eligibility review; Import verified manufacturer reactions, geometry, load cases, bearing, uplift, bracing and design status; design supporting structure and connections. [FR-020-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/proprietary-products-trusses/`; record observed result, evidence and reviewer findings in `docs/evidence/020-proprietary-products-trusses/` [FR-020-03].

## Phase 6: User Story 4 — Coordination (P1)
**Independent Test**: Replacing an engineered beam product changes applicable capacity and triggers recalculation.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for coordination in `tests/Unit/proprietary-products-trusses/` [FR-020-04].
- [ ] T015 [US4] Implement coordination in `src/Design/Products/` after source/eligibility review; Validate product substitutions, available stock, connector compatibility, reaction updates and drawings/BOM; invalidate dependent results after product change. [FR-020-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/proprietary-products-trusses/`; record observed result, evidence and reviewer findings in `docs/evidence/020-proprietary-products-trusses/` [FR-020-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Design/Products/` and integration tests. [FR-020-05, FR-020-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-020-06; SC-020-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-020-05, FR-020-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
