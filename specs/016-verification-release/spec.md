# Feature Specification: Benchmarks, independent verification & release
**Feature Branch**: `016-verification-release`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Demonstrate engineering correctness and safe release readiness for a documented supported scope.  
**Dependencies**: F001, F002, F003, F004, F005, F006, F007, F008, F009, F010, F011, F012, F013, F014, F015

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Benchmark register (Priority: P1)
As an engineering user, I need the system to support benchmark register so that I can demonstrate engineering correctness and safe release readiness for a documented supported scope.

**Why this priority**: Required for safe and traceable benchmarks, independent verification & release.
**Independent Test**: AWC 2018 results are not reused as 2024 expected values without reconciliation.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the benchmark register operation, **Then** the behavior satisfies FR-016-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** aWC 2018 results are not reused as 2024 expected values without reconciliation.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — End-to-end tests (Priority: P1)
As an engineering user, I need the system to support end-to-end tests so that I can demonstrate engineering correctness and safe release readiness for a documented supported scope.

**Why this priority**: Required for safe and traceable benchmarks, independent verification & release.
**Independent Test**: Missing reference drawings or unverified inputs remain blocked and do not count as validated benchmarks.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the end-to-end tests operation, **Then** the behavior satisfies FR-016-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** missing reference drawings or unverified inputs remain blocked and do not count as validated benchmarks.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Regression and adversarial cases (Priority: P1)
As an engineering user, I need the system to support regression and adversarial cases so that I can demonstrate engineering correctness and safe release readiness for a documented supported scope.

**Why this priority**: Required for safe and traceable benchmarks, independent verification & release.
**Independent Test**: A prior bug cannot be marked fixed without a regression test and review evidence.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the regression and adversarial cases operation, **Then** the behavior satisfies FR-016-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a prior bug cannot be marked fixed without a regression test and review evidence.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Release gate (Priority: P1)
As an engineering user, I need the system to support release gate so that I can demonstrate engineering correctness and safe release readiness for a documented supported scope.

**Why this priority**: Required for safe and traceable benchmarks, independent verification & release.
**Independent Test**: Unresolved critical engineering defects block release; no silent deployment or main-branch bypass.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the release gate operation, **Then** the behavior satisfies FR-016-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** unresolved critical engineering defects block release; no silent deployment or main-branch bypass.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-016-01**: System MUST version reference files and exact code editions, provenance, expected outputs, independent reviewer, tolerances and limitations; use synthetic fixtures until real inputs are verified.
- **FR-016-02**: System MUST verify ADU and Wind House candidates plus synthetic one/two-story models; cover gravity, wind, seismic, lateral, uplift, foundation, drawings and BOM.
- **FR-016-03**: System MUST test boundary values, geometry changes, unsupported topology, units, signs, duplicate loads, mechanisms and stale outputs; reproduce and fix root causes.
- **FR-016-04**: System MUST record version, supported scope, source/data hashes, build/test logs, independent technical review, changelog and limitations; require qualified engineer review for construction use.
- **FR-016-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-016-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-016-01**: A release candidate is blocked until mandatory evidence, tests and human review gates are satisfied.
- **SC-016-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-016-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
