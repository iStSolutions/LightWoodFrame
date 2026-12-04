# Tasks: Web/Desktop workflow & AI copilot
**Feature**: `015-app-copilot` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F015/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-015-05, FR-015-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/015-app-copilot/` before implementing numerical logic. [FR-015-06]

## Phase 3: User Story 1 — Workflow UI (P1)
**Independent Test**: User can select a failed member, inspect calculation trace and navigate to location.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for workflow ui in `tests/Unit/app-copilot/` [FR-015-01].
- [ ] T006 [US1] Implement workflow ui in `src/App/` after source/eligibility review; Provide project setup, CAD-style 2D/3D editing, properties, loads, analysis, design, optimization, review, drawings and export with stable IDs. [FR-015-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/app-copilot/`; record observed result, evidence and reviewer findings in `docs/evidence/015-app-copilot/` [FR-015-01].

## Phase 4: User Story 2 — Shared engine (P1)
**Independent Test**: Identical inputs and data version produce identical deterministic results in both clients.
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for shared engine in `tests/Unit/app-copilot/` [FR-015-02].
- [ ] T009 [US2] Implement shared engine in `src/App/` after source/eligibility review; Expose same versioned engine and results across web and desktop; choose an ADR-approved client strategy, background jobs, progress, cancellation and recovery. [FR-015-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/app-copilot/`; record observed result, evidence and reviewer findings in `docs/evidence/015-app-copilot/` [FR-015-02].

## Phase 5: User Story 3 — AI copilot (P1)
**Independent Test**: AI cannot mutate approved results, invent capacities or mark an unchecked design PASS.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for ai copilot in `tests/Unit/app-copilot/` [FR-015-03].
- [ ] T012 [US3] Implement ai copilot in `src/App/` after source/eligibility review; Explain verified calculations, suggest changes and review missing inputs with source links; route modifications through user-confirmed model commands. [FR-015-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/app-copilot/`; record observed result, evidence and reviewer findings in `docs/evidence/015-app-copilot/` [FR-015-03].

## Phase 6: User Story 4 — Security and accessibility (P1)
**Independent Test**: A project can use deterministic design with AI disabled; sensitive files are not sent by default.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for security and accessibility in `tests/Unit/app-copilot/` [FR-015-04].
- [ ] T015 [US4] Implement security and accessibility in `src/App/` after source/eligibility review; Keep project files local or authorized storage; explicit consent for external AI/network transfer, no secret logging; keyboard navigation, accessible status and error handling. [FR-015-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/app-copilot/`; record observed result, evidence and reviewer findings in `docs/evidence/015-app-copilot/` [FR-015-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/App/` and integration tests. [FR-015-05, FR-015-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-015-06; SC-015-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-015-05, FR-015-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
