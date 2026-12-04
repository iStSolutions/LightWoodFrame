# Tasks: Decks, stairs and guards
**Feature**: `018-decks-stairs-guards` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F018/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-018-05, FR-018-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/018-decks-stairs-guards/` before implementing numerical logic. [FR-018-06]

## Phase 3: User Story 1 — Deck framing (P1)
**Independent Test**: A ledger on an unsupported veneer or unverified backing is blocked.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for deck framing in `tests/Unit/decks-stairs-guards/` [FR-018-01].
- [ ] T006 [US1] Implement deck framing in `src/Design/Exterior/` after source/eligibility review; Generate deck joists, beams, posts, cantilevers, blocking and ledgers; verify environmental, material and loading criteria. [FR-018-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/decks-stairs-guards/`; record observed result, evidence and reviewer findings in `docs/evidence/018-decks-stairs-guards/` [FR-018-01].

## Phase 4: User Story 2 — Deck connections (P1)
**Independent Test**: A connector incompatible with treated wood or exposure is rejected pending approved data.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for deck connections in `tests/Unit/decks-stairs-guards/` [FR-018-02].
- [ ] T009 [US2] Implement deck connections in `src/Design/Exterior/` after source/eligibility review; Design joist hangers, beam/post connections, ledger fasteners, required lateral connections, corrosion resistance and footing/anchor load transfer. [FR-018-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/decks-stairs-guards/`; record observed result, evidence and reviewer findings in `docs/evidence/018-decks-stairs-guards/` [FR-018-02].

## Phase 5: User Story 3 — Stair framing (P1)
**Independent Test**: A notched stringer is not checked using its gross section if net-section checks apply.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for stair framing in `tests/Unit/decks-stairs-guards/` [FR-018-03].
- [ ] T012 [US3] Implement stair framing in `src/Design/Exterior/` after source/eligibility review; Model stair stringers, landings, openings, support and connection paths; check applicable structural loading, net section, serviceability and local detailing. [FR-018-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/decks-stairs-guards/`; record observed result, evidence and reviewer findings in `docs/evidence/018-decks-stairs-guards/` [FR-018-03].

## Phase 6: User Story 4 — Guards and details (P1)
**Independent Test**: A guard post with insufficient attachment or framing capacity fails even if the post passes.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for guards and details in `tests/Unit/decks-stairs-guards/` [FR-018-04].
- [ ] T015 [US4] Implement guards and details in `src/Design/Exterior/` after source/eligibility review; Check guard post load cases, attachment, supporting framing and required load transfer; flag nonstructural code constraints and generate details. [FR-018-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/decks-stairs-guards/`; record observed result, evidence and reviewer findings in `docs/evidence/018-decks-stairs-guards/` [FR-018-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Design/Exterior/` and integration tests. [FR-018-05, FR-018-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-018-06; SC-018-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-018-05, FR-018-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
