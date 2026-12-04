# Feature Specification: Foundation & concrete anchorage
**Feature Branch**: `011-foundation-anchorage`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Design supported foundation types and anchors from concurrent superstructure reactions and confirmed soil conditions.  
**Dependencies**: F010, F005

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Foundation inputs (Priority: P1)
As an engineering user, I need the system to support foundation inputs so that I can design supported foundation types and anchors from concurrent superstructure reactions and confirmed soil conditions.

**Why this priority**: Required for safe and traceable foundation & concrete anchorage.
**Independent Test**: Unconfirmed soil parameters are flagged and prevent final engineering release.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the foundation inputs operation, **Then** the behavior satisfies FR-011-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** unconfirmed soil parameters are flagged and prevent final engineering release.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Footing design (Priority: P1)
As an engineering user, I need the system to support footing design so that I can design supported foundation types and anchors from concurrent superstructure reactions and confirmed soil conditions.

**Why this priority**: Required for safe and traceable foundation & concrete anchorage.
**Independent Test**: A footing with excessive eccentricity is evaluated for contact/uplift, not full-contact pressure automatically.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the footing design operation, **Then** the behavior satisfies FR-011-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a footing with excessive eccentricity is evaluated for contact/uplift, not full-contact pressure automatically.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Concrete anchorage (Priority: P1)
As an engineering user, I need the system to support concrete anchorage so that I can design supported foundation types and anchors from concurrent superstructure reactions and confirmed soil conditions.

**Why this priority**: Required for safe and traceable foundation & concrete anchorage.
**Independent Test**: A short edge distance is considered in concrete breakout rather than ignored.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the concrete anchorage operation, **Then** the behavior satisfies FR-011-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a short edge distance is considered in concrete breakout rather than ignored.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Foundation handoff (Priority: P1)
As an engineering user, I need the system to support foundation handoff so that I can design supported foundation types and anchors from concurrent superstructure reactions and confirmed soil conditions.

**Why this priority**: Required for safe and traceable foundation & concrete anchorage.
**Independent Test**: No slab-on-grade is assumed to resist holdown uplift without a verified load path.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the foundation handoff operation, **Then** the behavior satisfies FR-011-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** no slab-on-grade is assumed to resist holdown uplift without a verified load path.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-011-01**: System MUST model geometry, concrete/steel, soil bearing basis, lateral resistance, groundwater, frost depth and geotechnical assumptions; identify missing site data.
- **FR-011-02**: System MUST check strip/pad footing, grade beam and foundation wall within verified scope; bearing, eccentricity, uplift, sliding, overturning, shear, flexure and reinforcement.
- **FR-011-03**: System MUST implement applicable ACI anchorage failure modes and interactions or verified listed anchoring system method; include spacing, edges, cracked condition, embedment, reinforcement and installation.
- **FR-011-04**: System MUST transfer concurrent reactions, local anchor forces and load combinations; reconcile anchor/footing geometry and output details.
- **FR-011-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-011-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-011-01**: A supported footing and anchor design includes all required stability and failure-mode checks.
- **SC-011-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-011-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
