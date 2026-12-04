# Implementation Plan: Benchmarks, independent verification & release
**Branch**: `016-verification-release` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Demonstrate engineering correctness and safe release readiness for a documented supported scope. Dependencies: F001, F002, F003, F004, F005, F006, F007, F008, F009, F010, F011, F012, F013, F014, F015. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 24: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/016-verification-release/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Validation/                 # proposed production module
tests/Unit/verification-release/          # proposed tests
tests/Integration/verification-release/
docs/evidence/016-verification-release/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/verification.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Benchmark register: Version reference files and exact code editions, provenance, expected outputs, independent reviewer, tolerances and limitations; use synthetic fixtures until real inputs are verified.
2. End-to-end tests: Verify ADU and Wind House candidates plus synthetic one/two-story models; cover gravity, wind, seismic, lateral, uplift, foundation, drawings and BOM.
3. Regression and adversarial cases: Test boundary values, geometry changes, unsupported topology, units, signs, duplicate loads, mechanisms and stale outputs; reproduce and fix root causes.
4. Release gate: Record version, supported scope, source/data hashes, build/test logs, independent technical review, changelog and limitations; require qualified engineer review for construction use.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
