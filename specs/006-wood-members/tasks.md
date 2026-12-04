# Tasks: Wood member design
**Feature**: `006-wood-members` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F006/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-006-05, FR-006-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/006-wood-members/` before implementing numerical logic. [FR-006-06]

## Phase 3: User Story 1 — Section properties (P1)
**Independent Test**: A rectangular solid section matches independent area, I and S calculations; unsupported composite action is blocked.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for section properties in `tests/Unit/wood-members/` [FR-006-01].
- [ ] T006 [US1] Implement section properties in `src/Design/Wood/` after source/eligibility review; Calculate properties from verified actual dimensions, built-up assembly behavior and product-specific data. [FR-006-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/wood-members/`; record observed result, evidence and reviewer findings in `docs/evidence/006-wood-members/` [FR-006-01].

## Phase 4: User Story 2 — Bending and shear (P1)
**Independent Test**: A short high-reaction member can fail bearing even when bending passes.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for bending and shear in `tests/Unit/wood-members/` [FR-006-02].
- [ ] T009 [US2] Implement bending and shear in `src/Design/Wood/` after source/eligibility review; Evaluate adjusted design values, bending, shear, bearing, lateral stability, notches/holes and applicable interaction for wood beams. [FR-006-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/wood-members/`; record observed result, evidence and reviewer findings in `docs/evidence/006-wood-members/` [FR-006-02].

## Phase 5: User Story 3 — Axial and interaction (P1)
**Independent Test**: An unbraced slender stud is evaluated with actual effective length and cannot borrow bracing from visual geometry.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for axial and interaction in `tests/Unit/wood-members/` [FR-006-03].
- [ ] T012 [US3] Implement axial and interaction in `src/Design/Wood/` after source/eligibility review; Evaluate compression/tension, column stability, bracing and combined bending/axial actions using consistent design basis. [FR-006-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/wood-members/`; record observed result, evidence and reviewer findings in `docs/evidence/006-wood-members/` [FR-006-03].

## Phase 6: User Story 4 — Serviceability and special products (P1)
**Independent Test**: Missing manufacturer hole charts or truss design data remain REVIEW REQUIRED or UNSUPPORTED, not extrapolated.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for serviceability and special products in `tests/Unit/wood-members/` [FR-006-04].
- [ ] T015 [US4] Implement serviceability and special products in `src/Design/Wood/` after source/eligibility review; Check live/total deflection, applicable creep/vibration, product-specific I-joist/LVL limits and externally engineered truss interface. [FR-006-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/wood-members/`; record observed result, evidence and reviewer findings in `docs/evidence/006-wood-members/` [FR-006-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Design/Wood/` and integration tests. [FR-006-05, FR-006-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-006-06; SC-006-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-006-05, FR-006-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
