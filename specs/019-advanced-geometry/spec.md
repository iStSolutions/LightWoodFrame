# Feature Specification: Complex roofs and irregular diaphragms
**Feature Branch**: `019-advanced-geometry`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Extend modeling and load distribution to validated nonrectangular, multi-level and irregular configurations.  
**Dependencies**: F016

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Complex geometry (Priority: P1)
As an engineering user, I need the system to support complex geometry so that I can extend modeling and load distribution to validated nonrectangular, multi-level and irregular configurations.

**Why this priority**: Required for safe and traceable complex roofs and irregular diaphragms.
**Independent Test**: A valley reaction is not spread uniformly to an unrelated wall.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the complex geometry operation, **Then** the behavior satisfies FR-019-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a valley reaction is not spread uniformly to an unrelated wall.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Wind and gravity mapping (Priority: P1)
As an engineering user, I need the system to support wind and gravity mapping so that I can extend modeling and load distribution to validated nonrectangular, multi-level and irregular configurations.

**Why this priority**: Required for safe and traceable complex roofs and irregular diaphragms.
**Independent Test**: A complex roof outside verified coefficient applicability is blocked.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the wind and gravity mapping operation, **Then** the behavior satisfies FR-019-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a complex roof outside verified coefficient applicability is blocked.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Irregular lateral analysis (Priority: P1)
As an engineering user, I need the system to support irregular lateral analysis so that I can extend modeling and load distribution to validated nonrectangular, multi-level and irregular configurations.

**Why this priority**: Required for safe and traceable complex roofs and irregular diaphragms.
**Independent Test**: A re-entrant corner cannot be ignored or replaced by a filled rectangular diaphragm.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the irregular lateral analysis operation, **Then** the behavior satisfies FR-019-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a re-entrant corner cannot be ignored or replaced by a filled rectangular diaphragm.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Transfer and verification (Priority: P1)
As an engineering user, I need the system to support transfer and verification so that I can extend modeling and load distribution to validated nonrectangular, multi-level and irregular configurations.

**Why this priority**: Required for safe and traceable complex roofs and irregular diaphragms.
**Independent Test**: An unsupported lateral transfer remains unresolved and prevents final design.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the transfer and verification operation, **Then** the behavior satisfies FR-019-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an unsupported lateral transfer remains unresolved and prevents final design.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-019-01**: System MUST model L/T/U plans, hip/valley roofs, dormers, overhangs, split levels and discontinuities with actual surfaces and supports.
- **FR-019-02**: System MUST resolve applicable wind pressure zones and roof load tributaries for each supported geometry; propagate reactions and check intersections.
- **FR-019-03**: System MUST evaluate diaphragm discontinuities, re-entrant corners, offsets, torsion, collectors and stiffness-based/semirigid analysis when required.
- **FR-019-04**: System MUST trace nonstacked walls, transfer beams, drag paths and multi-level reactions; independently verify geometry and load equilibrium.
- **FR-019-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-019-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-019-01**: An irregular supported configuration retains physical load paths and demonstrable force/moment equilibrium.
- **SC-019-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-019-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
