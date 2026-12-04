# Feature Specification: Diaphragms, shear walls, chords & collectors
**Feature Branch**: `009-lateral-system`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Design the lateral force-resisting system with explicit diaphragm assumptions and continuous load transfer.  
**Dependencies**: F005, F007, F008

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Diaphragm classification (Priority: P1)
As an engineering user, I need the system to support diaphragm classification so that I can design the lateral force-resisting system with explicit diaphragm assumptions and continuous load transfer.

**Why this priority**: Required for safe and traceable diaphragms, shear walls, chords & collectors.
**Independent Test**: A disconnected or re-entrant diaphragm cannot be treated automatically as a rectangle.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the diaphragm classification operation, **Then** the behavior satisfies FR-009-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a disconnected or re-entrant diaphragm cannot be treated automatically as a rectangle.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Shear wall methods (Priority: P1)
As an engineering user, I need the system to support shear wall methods so that I can design the lateral force-resisting system with explicit diaphragm assumptions and continuous load transfer.

**Why this priority**: Required for safe and traceable diaphragms, shear walls, chords & collectors.
**Independent Test**: A narrow pier outside method limits is rejected, not credited with unadjusted full strength.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the shear wall methods operation, **Then** the behavior satisfies FR-009-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a narrow pier outside method limits is rejected, not credited with unadjusted full strength.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Lateral distribution (Priority: P1)
As an engineering user, I need the system to support lateral distribution so that I can design the lateral force-resisting system with explicit diaphragm assumptions and continuous load transfer.

**Why this priority**: Required for safe and traceable diaphragms, shear walls, chords & collectors.
**Independent Test**: Story wall forces and moments reconcile with applied diaphragm actions.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the lateral distribution operation, **Then** the behavior satisfies FR-009-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** story wall forces and moments reconcile with applied diaphragm actions.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Overturning and drift (Priority: P1)
As an engineering user, I need the system to support overturning and drift so that I can design the lateral force-resisting system with explicit diaphragm assumptions and continuous load transfer.

**Why this priority**: Required for safe and traceable diaphragms, shear walls, chords & collectors.
**Independent Test**: A garage opening with insufficient lateral wall length fails or requires engineered portal/frame; no automatic capacity credit.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the overturning and drift operation, **Then** the behavior satisfies FR-009-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a garage opening with insufficient lateral wall length fails or requires engineered portal/frame; no automatic capacity credit.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-009-01**: System MUST evaluate eligibility for flexible, rigid or semi-rigid modeling; determine boundary supports, openings, shear, chord, splice, collectors and deflection.
- **FR-009-02**: System MUST implement segmented walls first, then perforated and FTAO where verified; evaluate geometry, aspect ratio, sheathing, nailing, boundary conditions and opening effects.
- **FR-009-03**: System MUST distribute compatible story forces and torsion using supported diaphragm assumptions; trace transfer and discontinuities between levels.
- **FR-009-04**: System MUST calculate end tension/compression, uplift interaction, chord/collector demands, wall/diaphragm drift and stacking; pass demands to connections and foundation.
- **FR-009-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-009-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-009-01**: A two-story WSP building has validated wall forces, overturning, drift and diaphragm load balance.
- **SC-009-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-009-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
