# Tasks: Foundation & concrete anchorage
**Feature**: `011-foundation-anchorage` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F011/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-011-05, FR-011-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/011-foundation-anchorage/` before implementing numerical logic. [FR-011-06]

## Phase 3: User Story 1 — Foundation inputs (P1)
**Independent Test**: Unconfirmed soil parameters are flagged and prevent final engineering release.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for foundation inputs in `tests/Unit/foundation-anchorage/` [FR-011-01].
- [ ] T006 [US1] Implement foundation inputs in `src/Design/Foundation/` after source/eligibility review; Model geometry, concrete/steel, soil bearing basis, lateral resistance, groundwater, frost depth and geotechnical assumptions; identify missing site data. [FR-011-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/foundation-anchorage/`; record observed result, evidence and reviewer findings in `docs/evidence/011-foundation-anchorage/` [FR-011-01].

## Phase 4: User Story 2 — Footing design (P1)
**Independent Test**: A footing with excessive eccentricity is evaluated for contact/uplift, not full-contact pressure automatically.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for footing design in `tests/Unit/foundation-anchorage/` [FR-011-02].
- [ ] T009 [US2] Implement footing design in `src/Design/Foundation/` after source/eligibility review; Check strip/pad footing, grade beam and foundation wall within verified scope; bearing, eccentricity, uplift, sliding, overturning, shear, flexure and reinforcement. [FR-011-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/foundation-anchorage/`; record observed result, evidence and reviewer findings in `docs/evidence/011-foundation-anchorage/` [FR-011-02].

## Phase 5: User Story 3 — Concrete anchorage (P1)
**Independent Test**: A short edge distance is considered in concrete breakout rather than ignored.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for concrete anchorage in `tests/Unit/foundation-anchorage/` [FR-011-03].
- [ ] T012 [US3] Implement concrete anchorage in `src/Design/Foundation/` after source/eligibility review; Implement applicable ACI anchorage failure modes and interactions or verified listed anchoring system method; include spacing, edges, cracked condition, embedment, reinforcement and installation. [FR-011-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/foundation-anchorage/`; record observed result, evidence and reviewer findings in `docs/evidence/011-foundation-anchorage/` [FR-011-03].

## Phase 6: User Story 4 — Foundation handoff (P1)
**Independent Test**: No slab-on-grade is assumed to resist holdown uplift without a verified load path.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for foundation handoff in `tests/Unit/foundation-anchorage/` [FR-011-04].
- [ ] T015 [US4] Implement foundation handoff in `src/Design/Foundation/` after source/eligibility review; Transfer concurrent reactions, local anchor forces and load combinations; reconcile anchor/footing geometry and output details. [FR-011-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/foundation-anchorage/`; record observed result, evidence and reviewer findings in `docs/evidence/011-foundation-anchorage/` [FR-011-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Design/Foundation/` and integration tests. [FR-011-05, FR-011-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-011-06; SC-011-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-011-05, FR-011-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
