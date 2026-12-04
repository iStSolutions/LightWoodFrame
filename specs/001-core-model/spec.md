# Feature Specification: Core building model, units & persistence
**Feature Branch**: `001-core-model`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Create, edit, save, reopen and inspect a parametric wood-frame project without losing engineering identity.  
**Dependencies**: None

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Typed quantities (Priority: P1)
As an engineering user, I need the system to support typed quantities so that I can create, edit, save, reopen and inspect a parametric wood-frame project without losing engineering identity.

**Why this priority**: Required for safe and traceable core building model, units & persistence.
**Independent Test**: A 12 ft member converts to 3.6576 m and back; a 2×4 nominal section cannot be used as actual section geometry.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the typed quantities operation, **Then** the behavior satisfies FR-001-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a 12 ft member converts to 3.6576 m and back; a 2×4 nominal section cannot be used as actual section geometry.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Canonical model (Priority: P1)
As an engineering user, I need the system to support canonical model so that I can create, edit, save, reopen and inspect a parametric wood-frame project without losing engineering identity.

**Why this priority**: Required for safe and traceable core building model, units & persistence.
**Independent Test**: Creating and moving a member preserves its ID; deleting a referenced support invalidates dependent objects.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the canonical model operation, **Then** the behavior satisfies FR-001-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** creating and moving a member preserves its ID; deleting a referenced support invalidates dependent objects.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Model validation (Priority: P1)
As an engineering user, I need the system to support model validation so that I can create, edit, save, reopen and inspect a parametric wood-frame project without losing engineering identity.

**Why this priority**: Required for safe and traceable core building model, units & persistence.
**Independent Test**: A zero-length beam, duplicate wall and dangling support produce distinct actionable diagnostics.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the model validation operation, **Then** the behavior satisfies FR-001-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a zero-length beam, duplicate wall and dangling support produce distinct actionable diagnostics.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Persistence and dependency tracking (Priority: P1)
As an engineering user, I need the system to support persistence and dependency tracking so that I can create, edit, save, reopen and inspect a parametric wood-frame project without losing engineering identity.

**Why this priority**: Required for safe and traceable core building model, units & persistence.
**Independent Test**: Save/reopen reproduces canonical inputs; changing a support marks dependent results OUTDATED without erasing prior evidence.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the persistence and dependency tracking operation, **Then** the behavior satisfies FR-001-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** save/reopen reproduces canonical inputs; changing a support marks dependent results OUTDATED without erasing prior evidence.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-001-01**: System MUST use dimension-safe quantities with explicit US/SI conversion, actual versus nominal lumber dimensions, signed local/global axes and tolerance policy.
- **FR-001-02**: System MUST represent project, code profile, levels, grids, spaces, wall/roof/floor surfaces, openings, framing members, support interfaces, connections and foundations with persistent IDs.
- **FR-001-03**: System MUST detect degeneracy, duplicates, overlaps, invalid references, unsupported topology, unconnected members and inconsistent elevations; do not silently fix physical geometry.
- **FR-001-04**: System MUST store versioned project schema, explicit units, revision hash, input provenance and calculation invalidation; provide migration, backup and undo transaction semantics.
- **FR-001-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-001-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-001-01**: A valid two-story model round-trips with stable IDs and geometry; invalid or overlapping objects are flagged before analysis.
- **SC-001-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-001-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
