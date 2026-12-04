# Feature Specification: Connection design & continuous uplift
**Feature Branch**: `010-connections-uplift`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Design connections using verified wood fastener equations or manufacturer capacities and complete load paths.  
**Dependencies**: F006, F009

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Connection model (Priority: P1)
As an engineering user, I need the system to support connection model so that I can design connections using verified wood fastener equations or manufacturer capacities and complete load paths.

**Why this priority**: Required for safe and traceable connection design & continuous uplift.
**Independent Test**: Changing the orientation of a hanger changes the relevant demand direction.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the connection model operation, **Then** the behavior satisfies FR-010-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** changing the orientation of a hanger changes the relevant demand direction.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Wood fasteners (Priority: P1)
As an engineering user, I need the system to support wood fasteners so that I can design connections using verified wood fastener equations or manufacturer capacities and complete load paths.

**Why this priority**: Required for safe and traceable connection design & continuous uplift.
**Independent Test**: Insufficient end distance blocks a connection even with nominal capacity above demand.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the wood fasteners operation, **Then** the behavior satisfies FR-010-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** insufficient end distance blocks a connection even with nominal capacity above demand.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Product selection (Priority: P1)
As an engineering user, I need the system to support product selection so that I can design connections using verified wood fastener equations or manufacturer capacities and complete load paths.

**Why this priority**: Required for safe and traceable connection design & continuous uplift.
**Independent Test**: A product with undocumented combined-load rule cannot claim a combined-load PASS.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the product selection operation, **Then** the behavior satisfies FR-010-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a product with undocumented combined-load rule cannot claim a combined-load PASS.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Continuous uplift (Priority: P1)
As an engineering user, I need the system to support continuous uplift so that I can design connections using verified wood fastener equations or manufacturer capacities and complete load paths.

**Why this priority**: Required for safe and traceable connection design & continuous uplift.
**Independent Test**: Every tension link in a known path has its demand, capacity and installation record.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the continuous uplift operation, **Then** the behavior satisfies FR-010-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** every tension link in a known path has its demand, capacity and installation record.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-010-01**: System MUST represent participating members, load basis, directions, concurrent forces, eccentricities, group effects, corrosion and installation constraints.
- **FR-010-02**: System MUST implement verified NDS fastener checks within validated scope; include withdrawal/lateral, geometry, group, splitting and applicable combined effects.
- **FR-010-03**: System MUST filter manufacturer models by material, load direction, basis, fasteners, edge conditions, geometry and published interaction rules; show candidates and rejected reasons.
- **FR-010-04**: System MUST trace roof-to-wall, story-to-story and wall-to-foundation tension, including overturning and applicable stabilizing dead load combinations; avoid duplicate action transfer.
- **FR-010-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-010-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-010-01**: Every required gravity, lateral and uplift transfer has a checked connection or explicit unresolved status.
- **SC-010-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-010-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
