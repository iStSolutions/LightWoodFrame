# Tasks: Automatic design, optimization & constructability
**Feature**: `012-auto-design` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F012/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-012-05, FR-012-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/012-auto-design/` before implementing numerical logic. [FR-012-06]

## Phase 3: User Story 1 — Design modes (P1)
**Independent Test**: Check Design does not silently resize a locked member.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for design modes in `tests/Unit/auto-design/` [FR-012-01].
- [ ] T006 [US1] Implement design modes in `src/Optimization/` after source/eligibility review; Support Auto Design, Check Design and Optimize Design with candidate provenance and editable constraints. [FR-012-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/auto-design/`; record observed result, evidence and reviewer findings in `docs/evidence/012-auto-design/` [FR-012-01].

## Phase 4: User Story 2 — Iterative design (P1)
**Independent Test**: A section change that modifies stiffness or self-weight triggers dependent checks.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for iterative design in `tests/Unit/auto-design/` [FR-012-02].
- [ ] T009 [US2] Implement iterative design in `src/Optimization/` after source/eligibility review; Resize or change layouts and connections, regenerate affected loads and recompute analysis until stable; bound iterations and detect oscillation. [FR-012-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/auto-design/`; record observed result, evidence and reviewer findings in `docs/evidence/012-auto-design/` [FR-012-02].

## Phase 5: User Story 3 — Constructability (P1)
**Independent Test**: A nominally passing connector that cannot fit is rejected.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for constructability in `tests/Unit/auto-design/` [FR-012-03].
- [ ] T012 [US3] Implement constructability in `src/Optimization/` after source/eligibility review; Check availability, bearing, fastener collisions, connector access, nailing, cuts, tolerance and trade/geometry conflicts. [FR-012-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/auto-design/`; record observed result, evidence and reviewer findings in `docs/evidence/012-auto-design/` [FR-012-03].

## Phase 6: User Story 4 — Ranking (P1)
**Independent Test**: An infeasible low-cost candidate cannot outrank a feasible one or be reported PASS.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for ranking in `tests/Unit/auto-design/` [FR-012-04].
- [ ] T015 [US4] Implement ranking in `src/Optimization/` after source/eligibility review; Rank feasible candidates by serviceability reserve, constructability, standardization, availability and cost; optional utilization target is not code limit. [FR-012-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/auto-design/`; record observed result, evidence and reviewer findings in `docs/evidence/012-auto-design/` [FR-012-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Optimization/` and integration tests. [FR-012-05, FR-012-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-012-06; SC-012-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-012-05, FR-012-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
