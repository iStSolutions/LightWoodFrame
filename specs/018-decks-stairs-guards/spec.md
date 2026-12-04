# Feature Specification: Decks, stairs and guards
**Feature Branch**: `018-decks-stairs-guards`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Extend the validated core to supported exterior decks, stairs, landings and guard systems.  
**Dependencies**: F016

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Deck framing (Priority: P1)
As an engineering user, I need the system to support deck framing so that I can extend the validated core to supported exterior decks, stairs, landings and guard systems.

**Why this priority**: Required for safe and traceable decks, stairs and guards.
**Independent Test**: A ledger on an unsupported veneer or unverified backing is blocked.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the deck framing operation, **Then** the behavior satisfies FR-018-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a ledger on an unsupported veneer or unverified backing is blocked.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Deck connections (Priority: P1)
As an engineering user, I need the system to support deck connections so that I can extend the validated core to supported exterior decks, stairs, landings and guard systems.

**Why this priority**: Required for safe and traceable decks, stairs and guards.
**Independent Test**: A connector incompatible with treated wood or exposure is rejected pending approved data.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the deck connections operation, **Then** the behavior satisfies FR-018-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a connector incompatible with treated wood or exposure is rejected pending approved data.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Stair framing (Priority: P1)
As an engineering user, I need the system to support stair framing so that I can extend the validated core to supported exterior decks, stairs, landings and guard systems.

**Why this priority**: Required for safe and traceable decks, stairs and guards.
**Independent Test**: A notched stringer is not checked using its gross section if net-section checks apply.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the stair framing operation, **Then** the behavior satisfies FR-018-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a notched stringer is not checked using its gross section if net-section checks apply.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Guards and details (Priority: P1)
As an engineering user, I need the system to support guards and details so that I can extend the validated core to supported exterior decks, stairs, landings and guard systems.

**Why this priority**: Required for safe and traceable decks, stairs and guards.
**Independent Test**: A guard post with insufficient attachment or framing capacity fails even if the post passes.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the guards and details operation, **Then** the behavior satisfies FR-018-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a guard post with insufficient attachment or framing capacity fails even if the post passes.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-018-01**: System MUST generate deck joists, beams, posts, cantilevers, blocking and ledgers; verify environmental, material and loading criteria.
- **FR-018-02**: System MUST design joist hangers, beam/post connections, ledger fasteners, required lateral connections, corrosion resistance and footing/anchor load transfer.
- **FR-018-03**: System MUST model stair stringers, landings, openings, support and connection paths; check applicable structural loading, net section, serviceability and local detailing.
- **FR-018-04**: System MUST check guard post load cases, attachment, supporting framing and required load transfer; flag nonstructural code constraints and generate details.
- **FR-018-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-018-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-018-01**: Every supported deck/stair/guard path is checked for gravity, lateral loads and connection/foundation conditions.
- **SC-018-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-018-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
