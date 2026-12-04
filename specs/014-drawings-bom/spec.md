# Feature Specification: Structural drawings, details & quantity takeoff
**Feature Branch**: `014-drawings-bom`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Generate coordinated structural drawings and BOM from one validated building snapshot.  
**Dependencies**: F013, F003

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Drawing generation (Priority: P1)
As an engineering user, I need the system to support drawing generation so that I can generate coordinated structural drawings and BOM from one validated building snapshot.

**Why this priority**: Required for safe and traceable structural drawings, details & quantity takeoff.
**Independent Test**: A two-story model yields floor framing plans per level and links each designed member to its drawing label.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the drawing generation operation, **Then** the behavior satisfies FR-014-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a two-story model yields floor framing plans per level and links each designed member to its drawing label.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Drafting quality (Priority: P1)
As an engineering user, I need the system to support drafting quality so that I can generate coordinated structural drawings and BOM from one validated building snapshot.

**Why this priority**: Required for safe and traceable structural drawings, details & quantity takeoff.
**Independent Test**: Critical notes and dimensions are legible at intended print scale; labels do not silently hide members.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the drafting quality operation, **Then** the behavior satisfies FR-014-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** critical notes and dimensions are legible at intended print scale; labels do not silently hide members.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Exports (Priority: P1)
As an engineering user, I need the system to support exports so that I can generate coordinated structural drawings and BOM from one validated building snapshot.

**Why this priority**: Required for safe and traceable structural drawings, details & quantity takeoff.
**Independent Test**: A changed beam size appears consistently in model, report, schedule and next drawing revision.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the exports operation, **Then** the behavior satisfies FR-014-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a changed beam size appears consistently in model, report, schedule and next drawing revision.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — BOM and costing (Priority: P1)
As an engineering user, I need the system to support bom and costing so that I can generate coordinated structural drawings and BOM from one validated building snapshot.

**Why this priority**: Required for safe and traceable structural drawings, details & quantity takeoff.
**Independent Test**: No duplicates are counted for members repeated across views; unpriced items remain unknown.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the bom and costing operation, **Then** the behavior satisfies FR-014-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** no duplicates are counted for members repeated across views; unpriced items remain unknown.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-014-01**: System MUST produce general notes, foundation, floor and roof framing, shear wall plans, elevations, sections, details and schedules as applicable.
- **FR-014-02**: System MUST manage units, scale, lineweights, layer conventions, dimension styles, symbol/label collision handling, sheet pagination and title block.
- **FR-014-03**: System MUST export PDF and DXF with correct model coordinates and units; add IFC only after mapping and round-trip validation; record snapshot identity.
- **FR-014-04**: System MUST count lumber, engineered products, sheathing, connectors, fasteners, concrete, reinforcement and anchors; distinguish net and purchase quantities, waste and estimated prices.
- **FR-014-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-014-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-014-01**: Drawing geometry, member IDs, sizes, connections and schedules match calculation results.
- **SC-014-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-014-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
