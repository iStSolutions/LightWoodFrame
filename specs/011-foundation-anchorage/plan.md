# Implementation Plan: Foundation & concrete anchorage
**Branch**: `011-foundation-anchorage` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Design supported foundation types and anchors from concurrent superstructure reactions and confirmed soil conditions. Dependencies: F010, F005. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 15: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/011-foundation-anchorage/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Design/Foundation/                 # proposed production module
tests/Unit/foundation-anchorage/          # proposed tests
tests/Integration/foundation-anchorage/
docs/evidence/011-foundation-anchorage/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/foundation.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Foundation inputs: Model geometry, concrete/steel, soil bearing basis, lateral resistance, groundwater, frost depth and geotechnical assumptions; identify missing site data.
2. Footing design: Check strip/pad footing, grade beam and foundation wall within verified scope; bearing, eccentricity, uplift, sliding, overturning, shear, flexure and reinforcement.
3. Concrete anchorage: Implement applicable ACI anchorage failure modes and interactions or verified listed anchoring system method; include spacing, edges, cracked condition, embedment, reinforcement and installation.
4. Foundation handoff: Transfer concurrent reactions, local anchor forces and load combinations; reconcile anchor/footing geometry and output details.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
