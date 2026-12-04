# Implementation Plan: Structural analysis & load combinations
**Branch**: `005-analysis-combinations` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Compute reproducible signed internal forces, reactions and displacements under applicable combinations. Dependencies: F004, F002. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 10: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/005-analysis-combinations/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Analysis/                 # proposed production module
tests/Unit/analysis-combinations/          # proposed tests
tests/Integration/analysis-combinations/
docs/evidence/005-analysis-combinations/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/analysis.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Combination generation: Create code-edition-specific ASD and strength combinations with mutually exclusive cases, wind directions, internal pressure signs, seismic combinations and serviceability cases.
2. Beam and frame solver: Support simply supported and continuous beam, 2D frame, releases, distributed and concentrated loads, and explicitly defined supports; expose convergence and conditioning.
3. Advanced analysis contract: Provide adapter for validated semi-rigid/3D FEM only when needed; document boundary conditions, stiffness, mesh and convergence; detect mechanisms and singularity.
4. Results and equilibrium: Store signed response vectors with case/combination IDs, local axes, location and validity; preserve simultaneous forces for interaction checks.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
