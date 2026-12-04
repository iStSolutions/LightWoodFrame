# Feature Specification: Code profiles, materials & product data
**Feature Branch**: `002-codes-materials`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Select a locally applicable code profile and use only verified design values and product records.  
**Dependencies**: F001

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Code profile (Priority: P1)
As an engineering user, I need the system to support code profile so that I can select a locally applicable code profile and use only verified design values and product records.

**Why this priority**: Required for safe and traceable code profiles, materials & product data.
**Independent Test**: Switching profile invalidates dependent results; a missing adopted edition is MISSING INPUT.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the code profile operation, **Then** the behavior satisfies FR-002-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** switching profile invalidates dependent results; a missing adopted edition is MISSING INPUT.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Engineering data (Priority: P1)
As an engineering user, I need the system to support engineering data so that I can select a locally applicable code profile and use only verified design values and product records.

**Why this priority**: Required for safe and traceable code profiles, materials & product data.
**Independent Test**: A material without verified reference values cannot produce a capacity or PASS.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the engineering data operation, **Then** the behavior satisfies FR-002-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a material without verified reference values cannot produce a capacity or PASS.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Product data (Priority: P1)
As an engineering user, I need the system to support product data so that I can select a locally applicable code profile and use only verified design values and product records.

**Why this priority**: Required for safe and traceable code profiles, materials & product data.
**Independent Test**: A connector record with unknown load basis or missing installation data is blocked.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the product data operation, **Then** the behavior satisfies FR-002-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a connector record with unknown load basis or missing installation data is blocked.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Data governance (Priority: P1)
As an engineering user, I need the system to support data governance so that I can select a locally applicable code profile and use only verified design values and product records.

**Why this priority**: Required for safe and traceable code profiles, materials & product data.
**Independent Test**: A data update cannot silently change an existing calculation; unauthorized tables are not redistributed.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the data governance operation, **Then** the behavior satisfies FR-002-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a data update cannot silently change an existing calculation; unauthorized tables are not redistributed.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-002-01**: System MUST resolve jurisdiction, adopted code edition, amendments, method, applicability and source version; separate publication edition from adopted edition.
- **FR-002-02**: System MUST model actual lumber dimensions, species, grades, reference design values, adjustment-factor eligibility, sheathing, engineered wood, concrete and steel with provenance and units.
- **FR-002-03**: System MUST store manufacturer product ID, catalog/ESR version, capacity basis, supported load directions, installation constraints and fastener schedule; support multiple manufacturers.
- **FR-002-04**: System MUST provide curated source ingestion, checksum, license/redistribution status, review workflow and immutable versioned snapshots.
- **FR-002-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-002-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-002-01**: A project cannot produce validated design results with missing or incompatible code/material data.
- **SC-002-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-002-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
