# Feature Specification: Structural analysis & load combinations
**Feature Branch**: `005-analysis-combinations`  
**Created**: 2026-12-04  
**Status**: Draft — pending review  
**Input**: Compute reproducible signed internal forces, reactions and displacements under applicable combinations.  
**Dependencies**: F004, F002

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Combination generation (Priority: P1)
As an engineering user, I need the system to support combination generation so that I can compute reproducible signed internal forces, reactions and displacements under applicable combinations.

**Why this priority**: Required for safe and traceable structural analysis & load combinations.
**Independent Test**: The engine prevents double application of ASD wind scaling and preserves concurrent action sets.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the combination generation operation, **Then** the behavior satisfies FR-005-01 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** the engine prevents double application of ASD wind scaling and preserves concurrent action sets.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 2 — Beam and frame solver (Priority: P1)
As an engineering user, I need the system to support beam and frame solver so that I can compute reproducible signed internal forces, reactions and displacements under applicable combinations.

**Why this priority**: Required for safe and traceable structural analysis & load combinations.
**Independent Test**: A uniform simply supported beam reproduces wL/2, wL²/8 and 5wL⁴/(384EI).

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the beam and frame solver operation, **Then** the behavior satisfies FR-005-02 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a uniform simply supported beam reproduces wL/2, wL²/8 and 5wL⁴/(384EI).
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 3 — Advanced analysis contract (Priority: P1)
As an engineering user, I need the system to support advanced analysis contract so that I can compute reproducible signed internal forces, reactions and displacements under applicable combinations.

**Why this priority**: Required for safe and traceable structural analysis & load combinations.
**Independent Test**: A mechanism yields UNSUPPORTED or FAIL with a diagnostic, not artificial stiffness or a fabricated solution.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the advanced analysis contract operation, **Then** the behavior satisfies FR-005-03 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a mechanism yields UNSUPPORTED or FAIL with a diagnostic, not artificial stiffness or a fabricated solution.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

### User Story 4 — Results and equilibrium (Priority: P1)
As an engineering user, I need the system to support results and equilibrium so that I can compute reproducible signed internal forces, reactions and displacements under applicable combinations.

**Why this priority**: Required for safe and traceable structural analysis & load combinations.
**Independent Test**: A combined axial+bending check reads one governing combination, not independently maximized incompatible forces.

**Acceptance Scenarios**:
1. **Given** a supported valid input and verified required data, **When** I execute the results and equilibrium operation, **Then** the behavior satisfies FR-005-04 and the result is traceable.
2. **Given** the verification scenario, **When** a reviewer executes it, **Then** a combined axial+bending check reads one governing combination, not independently maximized incompatible forces.
3. **Given** missing, incompatible or out-of-scope input, **When** the relevant operation runs, **Then** affected results remain explicitly blocked and no false PASS is reported.

## Edge Cases
- Missing/invalid units or source data, stale snapshot, unsupported geometry or method, numerical limit and failed dependency.
- Preserve unrelated valid results, report blocking object IDs and required corrective action.
- Review any module-specific edge cases above and add reproducible tests before coding.

## Requirements *(mandatory)*
### Functional Requirements
- **FR-005-01**: System MUST create code-edition-specific ASD and strength combinations with mutually exclusive cases, wind directions, internal pressure signs, seismic combinations and serviceability cases.
- **FR-005-02**: System MUST support simply supported and continuous beam, 2D frame, releases, distributed and concentrated loads, and explicitly defined supports; expose convergence and conditioning.
- **FR-005-03**: System MUST provide adapter for validated semi-rigid/3D FEM only when needed; document boundary conditions, stiffness, mesh and convergence; detect mechanisms and singularity.
- **FR-005-04**: System MUST store signed response vectors with case/combination IDs, local axes, location and validity; preserve simultaneous forces for interaction checks.
- **FR-005-05**: System MUST preserve provenance, units, object IDs, status, snapshot version and structured diagnostics for all applicable operations.
- **FR-005-06**: System MUST block unsupported and missing prerequisites, produce independent verification evidence and invalidate stale results.

### Key Entities
See `data-model.md` and `../../docs/DATA-CONTRACTS.md`. Reuse canonical entities; no duplicate source of truth.

## Success Criteria *(mandatory)*
### Measurable Outcomes
- **SC-005-01**: An analytical beam and stable frame reproduce independently derived reactions and deflections.
- **SC-005-02**: All four independent acceptance scenarios pass within documented, approved tolerances where numerical comparison applies.
- **SC-005-03**: 100% of applicable feature requirements are traced to tests/evidence; zero known critical unresolved defects; negative cases never claim PASS.

## Scope and assumptions
Only approved supported configurations and source editions. No benchmark-specific patch. Confirm feature inputs, source data and technical decisions before implementation; further capability becomes a separate spec. See project supported scope and known issues.
