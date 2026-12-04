# Feature Specification: Seismic hazard & lateral actions
**Feature Branch**: `008-seismic`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Determine applicable seismic design method, base shear, vertical distribution and required seismic effects.  
**Dependencies**: F003, F005, F002

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Hazard input (Priority: P1)
As an engineering user, I need the system to support hazard input so that I can determine applicable seismic design method, base shear, vertical distribution and required seismic effects.

**Why this priority**: Required for safe and traceable seismic hazard & lateral actions.
**Independent Test**: An unknown site class does not silently resolve to an assumed approved value.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the hazard input operation, **Then** the behavior satisfies FR-008-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an unknown site class does not silently resolve to an assumed approved value.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — System and method (Priority: P1)
As an engineering user, I need the system to support system and method so that I can determine applicable seismic design method, base shear, vertical distribution and required seismic effects.

**Why this priority**: Required for safe and traceable seismic hazard & lateral actions.
**Independent Test**: An out-of-scope irregular structure is REVIEW REQUIRED or UNSUPPORTED.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the system and method operation, **Then** the behavior satisfies FR-008-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an out-of-scope irregular structure is REVIEW REQUIRED or UNSUPPORTED.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Mass and distribution (Priority: P1)
As an engineering user, I need the system to support mass and distribution so that I can determine applicable seismic design method, base shear, vertical distribution and required seismic effects.

**Why this priority**: Required for safe and traceable seismic hazard & lateral actions.
**Independent Test**: Story forces sum to base shear and mass provenance is traceable.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the mass and distribution operation, **Then** the behavior satisfies FR-008-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** story forces sum to base shear and mass provenance is traceable.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Torsion and drift interfaces (Priority: P1)
As an engineering user, I need the system to support torsion and drift interfaces so that I can determine applicable seismic design method, base shear, vertical distribution and required seismic effects.

**Why this priority**: Required for safe and traceable seismic hazard & lateral actions.
**Independent Test**: Torsional case requirements are not lost when mapping forces to walls.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the torsion and drift interfaces operation, **Then** the behavior satisfies FR-008-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** torsional case requirements are not lost when mapping forces to walls.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-008-01**: System MUST record location, code edition, site class, risk category, spectra and seismic design category; validate source and site assumptions.
- **FR-008-02**: System MUST determine permitted system, R, Ω0, Cd, height and irregularity limits; implement ELF only where applicable.
- **FR-008-03**: System MUST compute effective seismic weight with inclusion rules and elevations, base shear and story force distribution; keep directional effects and vertical terms.
- **FR-008-04**: System MUST provide required torsion, orthogonal effects, diaphragm/collector actions, amplified forces and drift data; hand off to lateral design.
- **FR-008-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-008-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-008-01**: Seismic design cannot be silently skipped even for a one-story house.
- **SC-008-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-008-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
