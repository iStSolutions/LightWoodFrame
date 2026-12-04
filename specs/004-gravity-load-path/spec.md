# Feature Specification: Gravity loads & load-path graph
**Feature Branch**: `004-gravity-load-path`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Generate gravity loads and trace reactions continuously through roof, floor, wall, beam, post and foundation.  
**Dependencies**: F003

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Load cases (Priority: P1)
As an engineering user, I need the system to support load cases so that I can generate gravity loads and trace reactions continuously through roof, floor, wall, beam, post and foundation.

**Why this priority**: Required for safe and traceable gravity loads & load-path graph.
**Independent Test**: Self-weight is counted once, and an opening reduces area load only where physically applicable.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the load cases operation, **Then** the behavior satisfies FR-004-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** self-weight is counted once, and an opening reduces area load only where physically applicable.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Tributary distribution (Priority: P1)
As an engineering user, I need the system to support tributary distribution so that I can generate gravity loads and trace reactions continuously through roof, floor, wall, beam, post and foundation.

**Why this priority**: Required for safe and traceable gravity loads & load-path graph.
**Independent Test**: Uniformly loaded simply supported joists reproduce analytical support reactions; unsupported two-way cases are identified.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the tributary distribution operation, **Then** the behavior satisfies FR-004-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** uniformly loaded simply supported joists reproduce analytical support reactions; unsupported two-way cases are identified.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Load transfer (Priority: P1)
As an engineering user, I need the system to support load transfer so that I can generate gravity loads and trace reactions continuously through roof, floor, wall, beam, post and foundation.

**Why this priority**: Required for safe and traceable gravity loads & load-path graph.
**Independent Test**: A beam reaction becomes a point load on its supporting post with no double count.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the load transfer operation, **Then** the behavior satisfies FR-004-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a beam reaction becomes a point load on its supporting post with no double count.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Balance diagnostics (Priority: P1)
As an engineering user, I need the system to support balance diagnostics so that I can generate gravity loads and trace reactions continuously through roof, floor, wall, beam, post and foundation.

**Why this priority**: Required for safe and traceable gravity loads & load-path graph.
**Independent Test**: Deleting a supporting post causes a blocking load-path diagnostic; no final status is PASS.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the balance diagnostics operation, **Then** the behavior satisfies FR-004-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** deleting a supporting post causes a blocking load-path diagnostic; no final status is PASS.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-004-01**: System MUST represent D, L, Lr, S, R and other applicable actions separately; include self-weight, finishes, partitions, equipment and tributary footprints.
- **FR-004-02**: System MUST resolve one-way tributary widths, supported floor and roof areas, point and line loads, edge/cantilever contributions and physical load directions.
- **FR-004-03**: System MUST build a directed load graph with source IDs, receiving supports, reaction coordinates, load case IDs and transfer records; reject cycles or unknown support.
- **FR-004-04**: System MUST reconcile local and global force and moment balances by case; report unassigned, duplicated or ambiguous loads.
- **FR-004-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-004-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-004-01**: All applied forces and moments reconcile with reactions for each supported load case.
- **SC-004-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-004-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
