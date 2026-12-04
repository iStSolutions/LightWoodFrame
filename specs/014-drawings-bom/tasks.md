# Tasks: Structural drawings, details & quantity takeoff
**Feature**: `014-drawings-bom` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F014/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-014-05, FR-014-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/014-drawings-bom/` before implementing numerical logic. [FR-014-06]

## Phase 3: User Story 1 — Drawing generation (P1)
**Independent Test**: A two-story model yields floor framing plans per level and links each designed member to its drawing label.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for drawing generation in `tests/Unit/drawings-bom/` [FR-014-01].
- [ ] T006 [US1] Implement drawing generation in `src/Drawings/` after source/eligibility review; Produce general notes, foundation, floor and roof framing, shear wall plans, elevations, sections, details and schedules as applicable. [FR-014-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/drawings-bom/`; record observed result, evidence and reviewer findings in `docs/evidence/014-drawings-bom/` [FR-014-01].

## Phase 4: User Story 2 — Drafting quality (P1)
**Independent Test**: Critical notes and dimensions are legible at intended print scale; labels do not silently hide members.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for drafting quality in `tests/Unit/drawings-bom/` [FR-014-02].
- [ ] T009 [US2] Implement drafting quality in `src/Drawings/` after source/eligibility review; Manage units, scale, lineweights, layer conventions, dimension styles, symbol/label collision handling, sheet pagination and title block. [FR-014-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/drawings-bom/`; record observed result, evidence and reviewer findings in `docs/evidence/014-drawings-bom/` [FR-014-02].

## Phase 5: User Story 3 — Exports (P1)
**Independent Test**: A changed beam size appears consistently in model, report, schedule and next drawing revision.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for exports in `tests/Unit/drawings-bom/` [FR-014-03].
- [ ] T012 [US3] Implement exports in `src/Drawings/` after source/eligibility review; Export PDF and DXF with correct model coordinates and units; add IFC only after mapping and round-trip validation; record snapshot identity. [FR-014-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/drawings-bom/`; record observed result, evidence and reviewer findings in `docs/evidence/014-drawings-bom/` [FR-014-03].

## Phase 6: User Story 4 — BOM and costing (P1)
**Independent Test**: No duplicates are counted for members repeated across views; unpriced items remain unknown.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for bom and costing in `tests/Unit/drawings-bom/` [FR-014-04].
- [ ] T015 [US4] Implement bom and costing in `src/Drawings/` after source/eligibility review; Count lumber, engineered products, sheathing, connectors, fasteners, concrete, reinforcement and anchors; distinguish net and purchase quantities, waste and estimated prices. [FR-014-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/drawings-bom/`; record observed result, evidence and reviewer findings in `docs/evidence/014-drawings-bom/` [FR-014-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Drawings/` and integration tests. [FR-014-05, FR-014-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-014-06; SC-014-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-014-05, FR-014-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
