# Implementation Plan: Garage portals and engineered frame transfer
**Branch**: `017-garage-portal-frame` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Design supported garage opening lateral systems and load transfer without assuming narrow wood piers can carry all demand. Dependencies: F016. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 12–13: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/017-garage-portal-frame/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Design/PortalFrames/                 # proposed production module
tests/Unit/garage-portal-frame/          # proposed tests
tests/Integration/garage-portal-frame/
docs/evidence/017-garage-portal-frame/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/lateral.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. System selection: Identify applicable IRC portal provisions or engineered wood/steel frame methods, opening width, height, gravity loads and lateral system compatibility.
2. Frame analysis: Analyze explicit member stiffness, connection fixity, load combinations, P-delta where applicable and force transfer from diaphragm and upper story.
3. Member and joint checks: Check portal header, jambs/posts, sheathing, straps, fasteners, frame joints, steel components and drift using verified design basis.
4. Foundation transfer: Resolve frame-base reactions, overturning, anchorage, footing and collector compatibility; output a coordinated detail and installation requirements.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
