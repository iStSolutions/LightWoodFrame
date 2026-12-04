# Feature Specification: Proprietary engineered wood and truss integration
**Feature Branch**: `020-proprietary-products-trusses`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Integrate verified engineered wood products and manufacturer-engineered trusses without assuming generic capacities.  
**Dependencies**: F016

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Product identity (Priority: P1)
As an engineering user, I need the system to support product identity so that I can integrate verified engineered wood products and manufacturer-engineered trusses without assuming generic capacities.

**Why this priority**: Required for safe and traceable proprietary engineered wood and truss integration.
**Independent Test**: Two products of equal nominal size but different capacity are not treated as interchangeable.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the product identity operation, **Then** the behavior satisfies FR-020-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** two products of equal nominal size but different capacity are not treated as interchangeable.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Engineered wood checks (Priority: P1)
As an engineering user, I need the system to support engineered wood checks so that I can integrate verified engineered wood products and manufacturer-engineered trusses without assuming generic capacities.

**Why this priority**: Required for safe and traceable proprietary engineered wood and truss integration.
**Independent Test**: An unverified I-joist web hole produces REVIEW REQUIRED, not a generic solid-wood check.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the engineered wood checks operation, **Then** the behavior satisfies FR-020-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an unverified I-joist web hole produces REVIEW REQUIRED, not a generic solid-wood check.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Truss interface (Priority: P1)
As an engineering user, I need the system to support truss interface so that I can integrate verified engineered wood products and manufacturer-engineered trusses without assuming generic capacities.

**Why this priority**: Required for safe and traceable proprietary engineered wood and truss integration.
**Independent Test**: Missing truss reaction cases block downstream design; no metal-plate capacity is invented.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the truss interface operation, **Then** the behavior satisfies FR-020-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** missing truss reaction cases block downstream design; no metal-plate capacity is invented.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Coordination (Priority: P1)
As an engineering user, I need the system to support coordination so that I can integrate verified engineered wood products and manufacturer-engineered trusses without assuming generic capacities.

**Why this priority**: Required for safe and traceable proprietary engineered wood and truss integration.
**Independent Test**: Replacing an engineered beam product changes applicable capacity and triggers recalculation.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the coordination operation, **Then** the behavior satisfies FR-020-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** replacing an engineered beam product changes applicable capacity and triggers recalculation.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-020-01**: System MUST version manufacturer, product series, grade, dimensions, span/condition limits, design values, installation and license/source data.
- **FR-020-02**: System MUST implement approved LVL, PSL, LSL, Glulam and I-joist checks including bearing, stability, web stiffeners, holes and manufacturer limits.
- **FR-020-03**: System MUST import verified manufacturer reactions, geometry, load cases, bearing, uplift, bracing and design status; design supporting structure and connections.
- **FR-020-04**: System MUST validate product substitutions, available stock, connector compatibility, reaction updates and drawings/BOM; invalidate dependent results after product change.
- **FR-020-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-020-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-020-01**: A proprietary member or truss is accepted only within its verified product and installation scope.
- **SC-020-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-020-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
