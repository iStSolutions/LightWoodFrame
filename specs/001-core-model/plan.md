# Implementation Plan: Core building model, units & persistence
**Branch**: `001-core-model` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Create, edit, save, reopen and inspect a parametric wood-frame project without losing engineering identity. Dependencies: None. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 05: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/001-core-model/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Core/                 # proposed production module
tests/Unit/core-model/          # proposed tests
tests/Integration/core-model/
docs/evidence/001-core-model/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/modeling.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Typed quantities: Use dimension-safe quantities with explicit US/SI conversion, actual versus nominal lumber dimensions, signed local/global axes and tolerance policy.
2. Canonical model: Represent project, code profile, levels, grids, spaces, wall/roof/floor surfaces, openings, framing members, support interfaces, connections and foundations with persistent IDs.
3. Model validation: Detect degeneracy, duplicates, overlaps, invalid references, unsupported topology, unconnected members and inconsistent elevations; do not silently fix physical geometry.
4. Persistence and dependency tracking: Store versioned project schema, explicit units, revision hash, input provenance and calculation invalidation; provide migration, backup and undo transaction semantics.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
