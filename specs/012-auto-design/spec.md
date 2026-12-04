# Feature Specification: Automatic design, optimization & constructability
**Feature Branch**: `012-auto-design`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Generate, check and optimize design alternatives without overriding engineering constraints or user locks.  
**Dependencies**: F006, F009, F010, F011

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Design modes (Priority: P1)
As an engineering user, I need the system to support design modes so that I can generate, check and optimize design alternatives without overriding engineering constraints or user locks.

**Why this priority**: Required for safe and traceable automatic design, optimization & constructability.
**Independent Test**: Check Design does not silently resize a locked member.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the design modes operation, **Then** the behavior satisfies FR-012-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** check Design does not silently resize a locked member.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Iterative design (Priority: P1)
As an engineering user, I need the system to support iterative design so that I can generate, check and optimize design alternatives without overriding engineering constraints or user locks.

**Why this priority**: Required for safe and traceable automatic design, optimization & constructability.
**Independent Test**: A section change that modifies stiffness or self-weight triggers dependent checks.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the iterative design operation, **Then** the behavior satisfies FR-012-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a section change that modifies stiffness or self-weight triggers dependent checks.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Constructability (Priority: P1)
As an engineering user, I need the system to support constructability so that I can generate, check and optimize design alternatives without overriding engineering constraints or user locks.

**Why this priority**: Required for safe and traceable automatic design, optimization & constructability.
**Independent Test**: A nominally passing connector that cannot fit is rejected.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the constructability operation, **Then** the behavior satisfies FR-012-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a nominally passing connector that cannot fit is rejected.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Ranking (Priority: P1)
As an engineering user, I need the system to support ranking so that I can generate, check and optimize design alternatives without overriding engineering constraints or user locks.

**Why this priority**: Required for safe and traceable automatic design, optimization & constructability.
**Independent Test**: An infeasible low-cost candidate cannot outrank a feasible one or be reported PASS.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the ranking operation, **Then** the behavior satisfies FR-012-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** an infeasible low-cost candidate cannot outrank a feasible one or be reported PASS.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-012-01**: System MUST support Auto Design, Check Design and Optimize Design with candidate provenance and editable constraints.
- **FR-012-02**: System MUST resize or change layouts and connections, regenerate affected loads and recompute analysis until stable; bound iterations and detect oscillation.
- **FR-012-03**: System MUST check availability, bearing, fastener collisions, connector access, nailing, cuts, tolerance and trade/geometry conflicts.
- **FR-012-04**: System MUST rank feasible candidates by serviceability reserve, constructability, standardization, availability and cost; optional utilization target is not code limit.
- **FR-012-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-012-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-012-01**: A candidate is retained only when all applicable checks are valid and satisfied.
- **SC-012-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-012-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
