# Feature Specification: Wood member design
**Feature Branch**: `006-wood-members`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Design or check joists, rafters, beams, headers, studs and posts against all applicable strength and serviceability requirements.  
**Dependencies**: F005, F002

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Section properties (Priority: P1)
As an engineering user, I need the system to support section properties so that I can design or check joists, rafters, beams, headers, studs and posts against all applicable strength and serviceability requirements.

**Why this priority**: Required for safe and traceable wood member design.
**Independent Test**: A rectangular solid section matches independent area, I and S calculations; unsupported composite action is blocked.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the section properties operation, **Then** the behavior satisfies FR-006-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a rectangular solid section matches independent area, I and S calculations; unsupported composite action is blocked.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Bending and shear (Priority: P1)
As an engineering user, I need the system to support bending and shear so that I can design or check joists, rafters, beams, headers, studs and posts against all applicable strength and serviceability requirements.

**Why this priority**: Required for safe and traceable wood member design.
**Independent Test**: A short high-reaction member can fail bearing even when bending passes.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the bending and shear operation, **Then** the behavior satisfies FR-006-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a short high-reaction member can fail bearing even when bending passes.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Axial and interaction (Priority: P1)
As an engineering user, I need the system to support axial and interaction so that I can design or check joists, rafters, beams, headers, studs and posts against all applicable strength and serviceability requirements.

**Why this priority**: Required for safe and traceable wood member design.
**Independent Test**: An unbraced slender stud is evaluated with actual effective length and cannot borrow bracing from visual geometry.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the axial and interaction operation, **Then** the behavior satisfies FR-006-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an unbraced slender stud is evaluated with actual effective length and cannot borrow bracing from visual geometry.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Serviceability and special products (Priority: P1)
As an engineering user, I need the system to support serviceability and special products so that I can design or check joists, rafters, beams, headers, studs and posts against all applicable strength and serviceability requirements.

**Why this priority**: Required for safe and traceable wood member design.
**Independent Test**: Missing manufacturer hole charts or truss design data remain REVIEW REQUIRED or UNSUPPORTED, not extrapolated.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the serviceability and special products operation, **Then** the behavior satisfies FR-006-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** missing manufacturer hole charts or truss design data remain REVIEW REQUIRED or UNSUPPORTED, not extrapolated.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-006-01**: System MUST calculate properties from verified actual dimensions, built-up assembly behavior and product-specific data.
- **FR-006-02**: System MUST evaluate adjusted design values, bending, shear, bearing, lateral stability, notches/holes and applicable interaction for wood beams.
- **FR-006-03**: System MUST evaluate compression/tension, column stability, bracing and combined bending/axial actions using consistent design basis.
- **FR-006-04**: System MUST check live/total deflection, applicable creep/vibration, product-specific I-joist/LVL limits and externally engineered truss interface.
- **FR-006-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-006-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-006-01**: A supported member has traceable governing checks, including non-bending failure modes.
- **SC-006-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-006-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
