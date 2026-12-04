# Implementation Plan: Gravity loads & load-path graph
**Branch**: `004-gravity-load-path` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md) | **Status**: proposed

## Summary
Generate gravity loads and trace reactions continuously through roof, floor, wall, beam, post and foundation. Dependencies: F003. Implement independently after upstream acceptance.

## Technical Context
Language/runtime: pending ADR-001 (proposed C#/.NET 10). Core deterministic, typed quantities, no UI dependencies. Storage: canonical versioned snapshot. Testing: unit, integration, independent benchmark and regression; exact test tools selected in ADR. Target: local Windows and web clients where applicable. Performance budgets require measured representative workloads; no unverified claims. Source/license review mandatory for code-derived calculations.

## Constitution Check
- Rules 01–04: verified code/data as applicable, reusable model, stable IDs and continuous load paths.
- Rule 06: module-specific checks.
- Rules 18, 22–26, 27–40: status integrity, determinism, trace, scoped rules, verification and review.
- Gate: pending owner/spec review; no waived checks. Confirm applicable clauses, dependencies and approved tolerances before implementation.

## Project Structure
```text
specs/004-gravity-load-path/
  spec.md
  plan.md
  tasks.md
  research.md
  data-model.md
  contracts/operations.md
  quickstart.md
  checklists/requirements.md
src/Loads/Gravity/                 # proposed production module
tests/Unit/gravity-load-path/          # proposed tests
tests/Integration/gravity-load-path/
docs/evidence/004-gravity-load-path/
```
Actual project paths may be refined by accepted ADR, not by hidden assumptions.

## Phase 0 — Research & approval
Review `research.md`, verified source clauses (if applicable), eligibility, contracts, dependencies and proposed scope. Load `.ai/rules/00-core.md`, `.ai/rules/gravity.md`, `coding.md` and test/verification rules as relevant. Record choices in ADR/source register. Any unresolved code-derived input blocks affected calculations.

## Phase 1 — Design & contracts
Review canonical model and `data-model.md`; define typed interfaces in `contracts/operations.md`, deterministic error/status policy and independent test inputs. No new parallel model. Document data migrations and invalidation.

## Phase 2 — Implementation
1. Load cases: Represent D, L, Lr, S, R and other applicable actions separately; include self-weight, finishes, partitions, equipment and tributary footprints.
2. Tributary distribution: Resolve one-way tributary widths, supported floor and roof areas, point and line loads, edge/cantilever contributions and physical load directions.
3. Load transfer: Build a directed load graph with source IDs, receiving supports, reaction coordinates, load case IDs and transfer records; reject cycles or unknown support.
4. Balance diagnostics: Reconcile local and global force and moment balances by case; report unassigned, duplicated or ambiguous loads.

## Phase 3 — Verification & integration
Run the feature's independent scenarios, unit/integration/regression tests and dependency checks. Record actual outcomes, numerical residuals/tolerances and reviewer findings; rerun affected upstream tests. Validate calculation/report/drawing snapshot where applicable. No completed status until required evidence and review exist.

## Complexity Tracking
No constitution exceptions authorized. If a justified exception is proposed, record it, impacts and approval before work; no exception may waive safety/code compliance.
