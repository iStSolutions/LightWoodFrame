# Implementation Plan: Proprietary engineered wood and truss integration
**Branch**: `020-proprietary-products-trusses` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Integrate verified engineered wood products and manufacturer-engineered trusses without assuming generic capacities. Dependencies: F016. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 01: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/020-proprietary-products-trusses/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Design/Products/                 # proposed production module
tests/Unit/proprietary-products-trusses/          # proposed tests
tests/Integration/proprietary-products-trusses/
docs/evidence/020-proprietary-products-trusses/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/codes-data.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Product identity: Version manufacturer, product series, grade, dimensions, span/condition limits, design values, installation and license/source data.
2. Engineered wood checks: Implement approved LVL, PSL, LSL, Glulam and I-joist checks including bearing, stability, web stiffeners, holes and manufacturer limits.
3. Truss interface: Import verified manufacturer reactions, geometry, load cases, bearing, uplift, bracing and design status; design supporting structure and connections.
4. Coordination: Validate product substitutions, available stock, connector compatibility, reaction updates and drawings/BOM; invalidate dependent results after product change.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
