# Feature Specification: Wind MWFRS & components and cladding
**Feature Branch**: `007-wind`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Generate code-compliant wind demand for supported low-rise geometry and propagate it to lateral and uplift systems.  
**Dependencies**: F003, F005, F002

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Hazard and eligibility (Priority: P1)
As an engineering user, I need the system to support hazard and eligibility so that I can generate code-compliant wind demand for supported low-rise geometry and propagate it to lateral and uplift systems.

**Why this priority**: Required for safe and traceable wind mwfrs & components and cladding.
**Independent Test**: Missing exposure or enclosure blocks final design; changing site invalidates wind results.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the hazard and eligibility operation, **Then** the behavior satisfies FR-007-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** missing exposure or enclosure blocks final design; changing site invalidates wind results.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — MWFRS cases (Priority: P1)
As an engineering user, I need the system to support mwfrs cases so that I can generate code-compliant wind demand for supported low-rise geometry and propagate it to lateral and uplift systems.

**Why this priority**: Required for safe and traceable wind mwfrs & components and cladding.
**Independent Test**: Both internal pressure signs and required wind orientations are retained with unique IDs and no double Kd or 0.6W.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the mwfrs cases operation, **Then** the behavior satisfies FR-007-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** both internal pressure signs and required wind orientations are retained with unique IDs and no double Kd or 0.6W.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — C&C pressures (Priority: P1)
As an engineering user, I need the system to support c&c pressures so that I can generate code-compliant wind demand for supported low-rise geometry and propagate it to lateral and uplift systems.

**Why this priority**: Required for safe and traceable wind mwfrs & components and cladding.
**Independent Test**: Corner and field components receive appropriate distinct zone records; out-of-scope roof geometry is blocked.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the c&c pressures operation, **Then** the behavior satisfies FR-007-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** corner and field components receive appropriate distinct zone records; out-of-scope roof geometry is blocked.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Load mapping (Priority: P1)
As an engineering user, I need the system to support load mapping so that I can generate code-compliant wind demand for supported low-rise geometry and propagate it to lateral and uplift systems.

**Why this priority**: Required for safe and traceable wind mwfrs & components and cladding.
**Independent Test**: Force and moment totals agree with independent surface integration; uplift remains a signed reaction.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the load mapping operation, **Then** the behavior satisfies FR-007-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** force and moment totals agree with independent surface integration; uplift remains a signed reaction.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-007-01**: System MUST record site, edition, risk category, V basis, exposure by direction, Kzt, Ke, enclosure, mean roof height, roof slope and applicable procedure.
- **FR-007-02**: System MUST implement a verified low-rise procedure, external/internal pressures, wind directions, code-required cases, roof overhangs and minimum load; distinguish pressure and resultant.
- **FR-007-03**: System MUST determine wall/roof zones and effective wind area by component and direction; use verified coefficients for geometry and area.
- **FR-007-04**: System MUST integrate signed pressures over actual surfaces, project to global axes, transfer reactions to diaphragms, components and uplift connections without double counting MWFRS/C&C.
- **FR-007-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-007-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-007-01**: Wind House A and B can be evaluated once verified hazard and coefficient records are available.
- **SC-007-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-007-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
