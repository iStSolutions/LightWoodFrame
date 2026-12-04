# Tasks: Connection design & continuous uplift
**Feature**: `010-connections-uplift` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F010/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-010-05, FR-010-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/010-connections-uplift/` before implementing numerical logic. [FR-010-06]

## Phase 3: User Story 1 — Connection model (P1)
**Independent Test**: Changing the orientation of a hanger changes the relevant demand direction.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for connection model in `tests/Unit/connections-uplift/` [FR-010-01].
- [ ] T006 [US1] Implement connection model in `src/Design/Connections/` after source/eligibility review; Represent participating members, load basis, directions, concurrent forces, eccentricities, group effects, corrosion and installation constraints. [FR-010-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/connections-uplift/`; record observed result, evidence and reviewer findings in `docs/evidence/010-connections-uplift/` [FR-010-01].

## Phase 4: User Story 2 — Wood fasteners (P1)
**Independent Test**: Insufficient end distance blocks a connection even with nominal capacity above demand.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for wood fasteners in `tests/Unit/connections-uplift/` [FR-010-02].
- [ ] T009 [US2] Implement wood fasteners in `src/Design/Connections/` after source/eligibility review; Implement verified NDS fastener checks within validated scope; include withdrawal/lateral, geometry, group, splitting and applicable combined effects. [FR-010-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/connections-uplift/`; record observed result, evidence and reviewer findings in `docs/evidence/010-connections-uplift/` [FR-010-02].

## Phase 5: User Story 3 — Product selection (P1)
**Independent Test**: A product with undocumented combined-load rule cannot claim a combined-load PASS.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for product selection in `tests/Unit/connections-uplift/` [FR-010-03].
- [ ] T012 [US3] Implement product selection in `src/Design/Connections/` after source/eligibility review; Filter manufacturer models by material, load direction, basis, fasteners, edge conditions, geometry and published interaction rules; show candidates and rejected reasons. [FR-010-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/connections-uplift/`; record observed result, evidence and reviewer findings in `docs/evidence/010-connections-uplift/` [FR-010-03].

## Phase 6: User Story 4 — Continuous uplift (P1)
**Independent Test**: Every tension link in a known path has its demand, capacity and installation record.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for continuous uplift in `tests/Unit/connections-uplift/` [FR-010-04].
- [ ] T015 [US4] Implement continuous uplift in `src/Design/Connections/` after source/eligibility review; Trace roof-to-wall, story-to-story and wall-to-foundation tension, including overturning and applicable stabilizing dead load combinations; avoid duplicate action transfer. [FR-010-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/connections-uplift/`; record observed result, evidence and reviewer findings in `docs/evidence/010-connections-uplift/` [FR-010-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Design/Connections/` and integration tests. [FR-010-05, FR-010-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-010-06; SC-010-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-010-05, FR-010-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
