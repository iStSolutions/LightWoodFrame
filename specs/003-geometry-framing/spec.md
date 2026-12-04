# Feature Specification: Parametric geometry & automatic framing
**Feature Branch**: `003-geometry-framing`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Generate an editable structural framing model from architectural geometry for supported residential configurations.  
**Dependencies**: F001, F002

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Geometry input (Priority: P1)
As an engineering user, I need the system to support geometry input so that I can generate an editable structural framing model from architectural geometry for supported residential configurations.

**Why this priority**: Required for safe and traceable parametric geometry & automatic framing.
**Independent Test**: An invalid self-intersecting polygon or opening outside its wall is rejected.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the geometry input operation, **Then** the behavior satisfies FR-003-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an invalid self-intersecting polygon or opening outside its wall is rejected.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Framing generation (Priority: P1)
As an engineering user, I need the system to support framing generation so that I can generate an editable structural framing model from architectural geometry for supported residential configurations.

**Why this priority**: Required for safe and traceable parametric geometry & automatic framing.
**Independent Test**: An opening generates header/support candidates without deleting adjacent bearing members.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the framing generation operation, **Then** the behavior satisfies FR-003-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an opening generates header/support candidates without deleting adjacent bearing members.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Support connectivity (Priority: P1)
As an engineering user, I need the system to support support connectivity so that I can generate an editable structural framing model from architectural geometry for supported residential configurations.

**Why this priority**: Required for safe and traceable parametric geometry & automatic framing.
**Independent Test**: An offset bearing wall without transfer support is blocked; no fabricated support is inserted.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the support connectivity operation, **Then** the behavior satisfies FR-003-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an offset bearing wall without transfer support is blocked; no fabricated support is inserted.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Geometry editing (Priority: P1)
As an engineering user, I need the system to support geometry editing so that I can generate an editable structural framing model from architectural geometry for supported residential configurations.

**Why this priority**: Required for safe and traceable parametric geometry & automatic framing.
**Independent Test**: Editing joist direction regenerates only affected framing and invalidates its loads and drawings.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the geometry editing operation, **Then** the behavior satisfies FR-003-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** editing joist direction regenerates only affected framing and invalidates its loads and drawings.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-003-01**: System MUST create levels, polygons, roof slopes, walls, openings and bearing hints; import geometry through adapter with validation and unit selection.
- **FR-003-02**: System MUST generate floor joists, rim boards, beams, posts, wall studs, plates, headers, jack/king/cripple studs, rafters or externally supplied truss layouts; preserve user locks.
- **FR-003-03**: System MUST resolve bearing locations, support lengths, member direction, wall stacking, offsets and transfer candidates from geometry and explicit support definitions.
- **FR-003-04**: System MUST offer 2D plans, elevations and 3D preview through view-independent model, controlled editing, conflict diagnostics and change tracking.
- **FR-003-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-003-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-003-01**: A rectangular two-story house can generate a coherent framing model and expose unresolved supports.
- **SC-003-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-003-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
