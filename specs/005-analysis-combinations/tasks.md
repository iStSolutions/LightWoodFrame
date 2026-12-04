# Tasks: Structural analysis & load combinations
**Feature**: `005-analysis-combinations` | **Status**: all tasks not started
**Inputs**: spec.md, plan.md, research.md, data-model.md, contracts/operations.md.
Task IDs are local to the feature; use F005/Txxx in evidence. All tasks are dependency-ordered. `[P]` only when isolated; none assumed here.

## Phase 1: Setup
- [ ] T001 Review constitution, active feature scope, upstream gates and owner approvals; record source/ADR decisions in `docs/decisions/` and `research.md`.
- [ ] T002 Inspect or scaffold module/test paths per approved architecture; establish reproducible build/test commands; do not install unapproved dependencies.

## Phase 2: Foundational (blocking)
- [ ] T003 Define typed domain contracts, unit rules, snapshot/status validation and diagnostics in `contracts/operations.md` and approved module paths. [FR-005-05, FR-005-06]
- [ ] T004 Establish independent fixtures, method applicability, expected results and tolerance review in `docs/evidence/005-analysis-combinations/` before implementing numerical logic. [FR-005-06]

## Phase 3: User Story 1 — Combination generation (P1)
**Independent Test**: The engine prevents double application of ASD wind scaling and preserves concurrent action sets.
- [ ] T005 [US1] Add independent positive, boundary and invalid-input tests for combination generation in `tests/Unit/analysis-combinations/` [FR-005-01].
- [ ] T006 [US1] Implement combination generation in `src/Analysis/` after source/eligibility review; Create code-edition-specific ASD and strength combinations with mutually exclusive cases, wind directions, internal pressure signs, seismic combinations and serviceability cases. [FR-005-01].
- [ ] T007 [US1] Integrate and verify the scenario in `tests/Integration/analysis-combinations/`; record observed result, evidence and reviewer findings in `docs/evidence/005-analysis-combinations/` [FR-005-01].

## Phase 4: User Story 2 — Beam and frame solver (P1)
**Independent Test**: A uniform simply supported beam reproduces wL/2, wL²/8 and 5wL⁴/(384EI).
- [ ] T008 [US2] Add independent positive, boundary and invalid-input tests for beam and frame solver in `tests/Unit/analysis-combinations/` [FR-005-02].
- [ ] T009 [US2] Implement beam and frame solver in `src/Analysis/` after source/eligibility review; Support simply supported and continuous beam, 2D frame, releases, distributed and concentrated loads, and explicitly defined supports; expose convergence and conditioning. [FR-005-02].
- [ ] T010 [US2] Integrate and verify the scenario in `tests/Integration/analysis-combinations/`; record observed result, evidence and reviewer findings in `docs/evidence/005-analysis-combinations/` [FR-005-02].

## Phase 5: User Story 3 — Advanced analysis contract (P1)
**Independent Test**: A mechanism yields UNSUPPORTED or FAIL with a diagnostic, not artificial stiffness or a fabricated solution.
- [ ] T011 [US3] Add independent positive, boundary and invalid-input tests for advanced analysis contract in `tests/Unit/analysis-combinations/` [FR-005-03].
- [ ] T012 [US3] Implement advanced analysis contract in `src/Analysis/` after source/eligibility review; Provide adapter for validated semi-rigid/3D FEM only when needed; document boundary conditions, stiffness, mesh and convergence; detect mechanisms and singularity. [FR-005-03].
- [ ] T013 [US3] Integrate and verify the scenario in `tests/Integration/analysis-combinations/`; record observed result, evidence and reviewer findings in `docs/evidence/005-analysis-combinations/` [FR-005-03].

## Phase 6: User Story 4 — Results and equilibrium (P1)
**Independent Test**: A combined axial+bending check reads one governing combination, not independently maximized incompatible forces.
- [ ] T014 [US4] Add independent positive, boundary and invalid-input tests for results and equilibrium in `tests/Unit/analysis-combinations/` [FR-005-04].
- [ ] T015 [US4] Implement results and equilibrium in `src/Analysis/` after source/eligibility review; Store signed response vectors with case/combination IDs, local axes, location and validity; preserve simultaneous forces for interaction checks. [FR-005-04].
- [ ] T016 [US4] Integrate and verify the scenario in `tests/Integration/analysis-combinations/`; record observed result, evidence and reviewer findings in `docs/evidence/005-analysis-combinations/` [FR-005-04].

## Final Phase: Polish & cross-cutting checks
- [ ] T017 Implement and test provenance, typed diagnostics, status propagation and snapshot invalidation in `src/Analysis/` and integration tests. [FR-005-05, FR-005-06]
- [ ] T018 Run actual build, all feature tests and affected regressions; independent reviewer verifies results and documents discrepancies. [FR-005-06; SC-005-01–03]
- [ ] T019 Update traceability, supported scope, known issues, `PROJECT_STATUS.md` and `CHANGELOG.md`; review checklist and prepare commit. Do not push without authorization. [FR-005-05, FR-005-06]

## Dependencies & execution order
Setup → foundation → US1 → US2 → US3 → US4 → polish. Upstream feature dependencies must be satisfied for production implementation. Independent tests may be prepared without waiting on other implementation tasks; do not mark unexecuted work complete.

## Implementation strategy
Deliver the smallest independently verifiable increment. Stop affected tasks on source, scope or review blocker and continue only safe unrelated work. No parallel edits to shared contracts without coordination.
