# Feature Specification: Web/Desktop workflow & AI copilot
**Feature Branch**: `015-app-copilot`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Provide a usable end-to-end engineering workspace with shared deterministic engine and bounded AI assistance.  
**Dependencies**: F014

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Workflow UI (Priority: P1)
As an engineering user, I need the system to support workflow ui so that I can provide a usable end-to-end engineering workspace with shared deterministic engine and bounded AI assistance.

**Why this priority**: Required for safe and traceable web/desktop workflow & ai copilot.
**Independent Test**: User can select a failed member, inspect calculation trace and navigate to location.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the workflow ui operation, **Then** the behavior satisfies FR-015-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** user can select a failed member, inspect calculation trace and navigate to location.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Shared engine (Priority: P1)
As an engineering user, I need the system to support shared engine so that I can provide a usable end-to-end engineering workspace with shared deterministic engine and bounded AI assistance.

**Why this priority**: Required for safe and traceable web/desktop workflow & ai copilot.
**Independent Test**: Identical inputs and data version produce identical deterministic results in both clients.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the shared engine operation, **Then** the behavior satisfies FR-015-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** identical inputs and data version produce identical deterministic results in both clients.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — AI copilot (Priority: P1)
As an engineering user, I need the system to support ai copilot so that I can provide a usable end-to-end engineering workspace with shared deterministic engine and bounded AI assistance.

**Why this priority**: Required for safe and traceable web/desktop workflow & ai copilot.
**Independent Test**: AI cannot mutate approved results, invent capacities or mark an unchecked design PASS.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the ai copilot operation, **Then** the behavior satisfies FR-015-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** aI cannot mutate approved results, invent capacities or mark an unchecked design PASS.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Security and accessibility (Priority: P1)
As an engineering user, I need the system to support security and accessibility so that I can provide a usable end-to-end engineering workspace with shared deterministic engine and bounded AI assistance.

**Why this priority**: Required for safe and traceable web/desktop workflow & ai copilot.
**Independent Test**: A project can use deterministic design with AI disabled; sensitive files are not sent by default.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the security and accessibility operation, **Then** the behavior satisfies FR-015-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a project can use deterministic design with AI disabled; sensitive files are not sent by default.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-015-01**: System MUST provide project setup, CAD-style 2D/3D editing, properties, loads, analysis, design, optimization, review, drawings and export with stable IDs.
- **FR-015-02**: System MUST expose same versioned engine and results across web and desktop; choose an ADR-approved client strategy, background jobs, progress, cancellation and recovery.
- **FR-015-03**: System MUST explain verified calculations, suggest changes and review missing inputs with source links; route modifications through user-confirmed model commands.
- **FR-015-04**: System MUST keep project files local or authorized storage; explicit consent for external AI/network transfer, no secret logging; keyboard navigation, accessible status and error handling.
- **FR-015-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-015-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-015-01**: A user can progress through supported workflow and see every blocking issue in both clients.
- **SC-015-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-015-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
