# Implementation Plan: Wood member design
**Branch**: `006-wood-members` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Design or check joists, rafters, beams, headers, studs and posts against all applicable strength and serviceability requirements. Dependencies: F005, F002. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 11: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/006-wood-members/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Design/Wood/                 # proposed production module
tests/Unit/wood-members/          # proposed tests
tests/Integration/wood-members/
docs/evidence/006-wood-members/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/wood.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Section properties: Calculate properties from verified actual dimensions, built-up assembly behavior and product-specific data.
2. Bending and shear: Evaluate adjusted design values, bending, shear, bearing, lateral stability, notches/holes and applicable interaction for wood beams.
3. Axial and interaction: Evaluate compression/tension, column stability, bracing and combined bending/axial actions using consistent design basis.
4. Serviceability and special products: Check live/total deflection, applicable creep/vibration, product-specific I-joist/LVL limits and externally engineered truss interface.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
