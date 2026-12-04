# Tasks: Garage portals and engineered frame transfer
**Feature**: `017-garage-portal-frame` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F017/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-017-05, FR-017-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/017-garage-portal-frame/` before implementing numerical logic. [FR-017-06]

## Phase 3: User Story 1 — System selection (P1)
**Independent Test**: A portal outside prescriptive limits requires engineered analysis or is unsupported.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for system selection in `tests/Unit/garage-portal-frame/` [FR-017-01].
- [ ] T006 [US1] Implement system selection in `src/Design/PortalFrames/` after source/eligibility review; Identify applicable IRC portal provisions or engineered wood/steel frame methods, opening width, height, gravity loads and lateral system compatibility. [FR-017-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/garage-portal-frame/`; record observed result, evidence and reviewer findings in `docs/evidence/017-garage-portal-frame/` [FR-017-01].

## Phase 4: User Story 2 — Frame analysis (P1)
**Independent Test**: An unsupported upper-story shear wall above a garage is flagged; no arbitrary rigid joint is assumed.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for frame analysis in `tests/Unit/garage-portal-frame/` [FR-017-02].
- [ ] T009 [US2] Implement frame analysis in `src/Design/PortalFrames/` after source/eligibility review; Analyze explicit member stiffness, connection fixity, load combinations, P-delta where applicable and force transfer from diaphragm and upper story. [FR-017-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/garage-portal-frame/`; record observed result, evidence and reviewer findings in `docs/evidence/017-garage-portal-frame/` [FR-017-02].

## Phase 5: User Story 3 — Member and joint checks (P1)
**Independent Test**: A frame with adequate bending resistance but inadequate connection or drift fails.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for member and joint checks in `tests/Unit/garage-portal-frame/` [FR-017-03].
- [ ] T012 [US3] Implement member and joint checks in `src/Design/PortalFrames/` after source/eligibility review; Check portal header, jambs/posts, sheathing, straps, fasteners, frame joints, steel components and drift using verified design basis. [FR-017-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/garage-portal-frame/`; record observed result, evidence and reviewer findings in `docs/evidence/017-garage-portal-frame/` [FR-017-03].

## Phase 6: User Story 4 — Foundation transfer (P1)
**Independent Test**: Concurrent base actions reconcile with diaphragm demand and support reactions.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for foundation transfer in `tests/Unit/garage-portal-frame/` [FR-017-04].
- [ ] T015 [US4] Implement foundation transfer in `src/Design/PortalFrames/` after source/eligibility review; Resolve frame-base reactions, overturning, anchorage, footing and collector compatibility; output a coordinated detail and installation requirements. [FR-017-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/garage-portal-frame/`; record observed result, evidence and reviewer findings in `docs/evidence/017-garage-portal-frame/` [FR-017-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Design/PortalFrames/` and integration tests. [FR-017-05, FR-017-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-017-06; SC-017-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-017-05, FR-017-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
