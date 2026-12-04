# Implementation Plan: Connection design & continuous uplift
**Branch**: `010-connections-uplift` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Design connections using verified wood fastener equations or manufacturer capacities and complete load paths. Dependencies: F006, F009. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 14: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/010-connections-uplift/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Design/Connections/                 # proposed production module
tests/Unit/connections-uplift/          # proposed tests
tests/Integration/connections-uplift/
docs/evidence/010-connections-uplift/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/connections.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Connection model: Represent participating members, load basis, directions, concurrent forces, eccentricities, group effects, corrosion and installation constraints.
2. Wood fasteners: Implement verified NDS fastener checks within validated scope; include withdrawal/lateral, geometry, group, splitting and applicable combined effects.
3. Product selection: Filter manufacturer models by material, load direction, basis, fasteners, edge conditions, geometry and published interaction rules; show candidates and rejected reasons.
4. Continuous uplift: Trace roof-to-wall, story-to-story and wall-to-foundation tension, including overturning and applicable stabilizing dead load combinations; avoid duplicate action transfer.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
