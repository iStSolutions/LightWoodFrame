# Feature Specification: Garage portals and engineered frame transfer
**Feature Branch**: `017-garage-portal-frame`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Design supported garage opening lateral systems and load transfer without assuming narrow wood piers can carry all demand.  
**Dependencies**: F016

## User Scenarios & Testing *(mandatory)*

### User Story 1 — System selection (Priority: P1)
As an engineering user, I need the system to support system selection so that I can design supported garage opening lateral systems and load transfer without assuming narrow wood piers can carry all demand.

**Why this priority**: Required for safe and traceable garage portals and engineered frame transfer.
**Independent Test**: A portal outside prescriptive limits requires engineered analysis or is unsupported.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the system selection operation, **Then** the behavior satisfies FR-017-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a portal outside prescriptive limits requires engineered analysis or is unsupported.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Frame analysis (Priority: P1)
As an engineering user, I need the system to support frame analysis so that I can design supported garage opening lateral systems and load transfer without assuming narrow wood piers can carry all demand.

**Why this priority**: Required for safe and traceable garage portals and engineered frame transfer.
**Independent Test**: An unsupported upper-story shear wall above a garage is flagged; no arbitrary rigid joint is assumed.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the frame analysis operation, **Then** the behavior satisfies FR-017-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an unsupported upper-story shear wall above a garage is flagged; no arbitrary rigid joint is assumed.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Member and joint checks (Priority: P1)
As an engineering user, I need the system to support member and joint checks so that I can design supported garage opening lateral systems and load transfer without assuming narrow wood piers can carry all demand.

**Why this priority**: Required for safe and traceable garage portals and engineered frame transfer.
**Independent Test**: A frame with adequate bending resistance but inadequate connection or drift fails.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the member and joint checks operation, **Then** the behavior satisfies FR-017-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a frame with adequate bending resistance but inadequate connection or drift fails.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Foundation transfer (Priority: P1)
As an engineering user, I need the system to support foundation transfer so that I can design supported garage opening lateral systems and load transfer without assuming narrow wood piers can carry all demand.

**Why this priority**: Required for safe and traceable garage portals and engineered frame transfer.
**Independent Test**: Concurrent base actions reconcile with diaphragm demand and support reactions.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the foundation transfer operation, **Then** the behavior satisfies FR-017-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** concurrent base actions reconcile with diaphragm demand and support reactions.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-017-01**: System MUST identify applicable IRC portal provisions or engineered wood/steel frame methods, opening width, height, gravity loads and lateral system compatibility.
- **FR-017-02**: System MUST analyze explicit member stiffness, connection fixity, load combinations, P-delta where applicable and force transfer from diaphragm and upper story.
- **FR-017-03**: System MUST check portal header, jambs/posts, sheathing, straps, fasteners, frame joints, steel components and drift using verified design basis.
- **FR-017-04**: System MUST resolve frame-base reactions, overturning, anchorage, footing and collector compatibility; output a coordinated detail and installation requirements.
- **FR-017-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-017-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-017-01**: A garage opening with compatible portal/frame details has a complete, verified force and moment path.
- **SC-017-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-017-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
