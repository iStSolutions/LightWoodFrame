# Implementation Plan: Wind MWFRS & components and cladding
**Branch**: `007-wind` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Generate code-compliant wind demand for supported low-rise geometry and propagate it to lateral and uplift systems. Dependencies: F003, F005, F002. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 07: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/007-wind/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Loads/Wind/                 # proposed production module
tests/Unit/wind/          # proposed tests
tests/Integration/wind/
docs/evidence/007-wind/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/wind.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Hazard and eligibility: Record site, edition, risk category, V basis, exposure by direction, Kzt, Ke, enclosure, mean roof height, roof slope and applicable procedure.
2. MWFRS cases: Implement a verified low-rise procedure, external/internal pressures, wind directions, code-required cases, roof overhangs and minimum load; distinguish pressure and resultant.
3. C&C pressures: Determine wall/roof zones and effective wind area by component and direction; use verified coefficients for geometry and area.
4. Load mapping: Integrate signed pressures over actual surfaces, project to global axes, transfer reactions to diaphragms, components and uplift connections without double counting MWFRS/C&C.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
