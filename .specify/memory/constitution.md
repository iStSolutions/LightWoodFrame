# Engineering Constitution — Light Wood-frame Construction

**Version**: 1.1.0 | **Proposed**: 2026-12-04 | **Ratification**: pending project owner and qualified engineering review | **Last amended**: 2026-12-04

<!-- Sync impact: incorporates engineering Rules 01–26 and personalized AI Rules 27–40; all planned features subject to these principles. -->

## Core Principles

### Rule 01 — Code compliance
MUST: Use locally adopted and versioned code profiles; verify applicability, exact clauses and data sources; never invent values, interpolate without permission or mix ASD/LRFD.

### Rule 02 — General model
MUST: Use parametric models for houses, ADUs and supported configurations. No sample-project hard-coding; unsupported geometry/systems remain UNSUPPORTED.

### Rule 03 — Single source of truth
MUST: Persist stable object IDs and one canonical model. Every edit invalidates affected analysis, design, drawings and approval.

### Rule 04 — Continuous load path
MUST: Trace gravity, lateral and uplift through actual supports and connections to soil. Check force and moment equilibrium, reject missing/duplicated loads and fictitious restraints.

### Rule 05 — Framing generation
MUST: Generate structurally meaningful editable framing, openings, bearings and connections; preserve user locks; validate geometry.

### Rule 06 — Load generation
MUST: Maintain separate nominal cases, load provenance, units, tributaries, pattern loads and actual support reactions; self-weight exactly once.

### Rule 07 — Wind
MUST: Separate MWFRS and C&C, all required directions/cases, pressure signs, enclosure, zone/area, uplift and minimum loads; no duplicated factors.

### Rule 08 — Seismic
MUST: Verify hazard, site class, SDC, system/method eligibility, weight, forces, torsion, drift and applicable amplified actions.

### Rule 09 — Combinations
MUST: Use versioned ASD/strength/serviceability combinations; retain concurrent actions, signs and load basis; never mix incompatible envelopes.

### Rule 10 — Analysis
MUST: Select appropriate validated analytical, matrix or FEM methods; document supports, stiffness, releases, stability and convergence; no fake stabilization.

### Rule 11 — Wood members
MUST: Use actual dimensions, verified material/product values and applicable adjustment factors; check strength, bearing, stability, interactions, serviceability and detailing.

### Rule 12 — Shear walls
MUST: Support segmented first; PSW and FTAO only with method eligibility and verified checks; include geometry, capacity, nailing, anchorage, uplift and drift.

### Rule 13 — Diaphragms
MUST: Validate flexibility assumptions, transfer, chord, collector, openings, splice, anchorage and deflection; balance reactions and moments.

### Rule 14 — Connections
MUST: Use verified NDS or manufacturer data, geometry, fasteners, installation, load basis and directions; no fabricated capacity or undocumented interaction.

### Rule 15 — Foundations
MUST: Use concurrent reactions and confirmed soil inputs; check stability, bearing, concrete failure modes, reinforcement and anchorage; no unverified slab resistance.

### Rule 16 — Optimization
MUST: Prioritize safety, serviceability, constructability, standardization and then cost; reanalyze after changes; stop with explicit status if infeasible.

### Rule 17 — Constructability
MUST: Check fit, bearing, fastener clearance, spacing, edges, notches, clashes and installation constraints before finalization.

### Rule 18 — Status integrity
MUST: PASS requires every applicable check valid and satisfied; missing, unsupported, outdated, unreviewed and NOT CHECKED cannot masquerade as PASS.

### Rule 19 — Calculation report
MUST: Expose inputs, assumptions, source/version/clause, formula, substitutions, intermediate results, concurrent demand, capacity, utilization, governing case and conclusion.

### Rule 20 — Drawings
MUST: Generate from validated canonical model with scale, units, layers, IDs and schedules; block stale or unverified construction output.

### Rule 21 — Material takeoff
MUST: Derive BOM from model, separate net/purchase/waste/cost, no duplicate counts or invented prices.

### Rule 22 — Determinism
MUST: AI is not the production calculation engine. Same inputs, engine and data snapshot reproduce results; record numerical tolerances.

### Rule 23 — Modularity
MUST: Keep engineering core isolated from UI, storage and external services. Web and desktop share one core and data contracts.

### Rule 24 — Verification
MUST: Independent hand/analytical and reference benchmarks, boundary/unit/integration/regression tests and explicit acceptance tolerances; test with matching editions.

### Rule 25 — Human review
MUST: AI can explain, suggest and flag; it cannot self-authorize engineering design, silently mutate data, sign or seal. Qualified human review before construction.

### Rule 26 — Versioning
MUST: Version model, code, material, engine, calculations and drawings; preserve history, migrate safely, maintain changelog and regression evidence.

### Rule 27 — Personalized AI rules
MUST: Tailor instructions to structural engineering risk and actual repository conventions; no generic boilerplate that conflicts with engineering.

### Rule 28 — Scoped rules
MUST: Keep one responsibility per rule; load core plus only relevant module rules. Avoid large overlapping context.

### Rule 29 — Rule organization
MUST: Maintain AGENTS.md, CLAUDE.md, .ai/rules/INDEX.md and scoped modules under Git; no duplicate conflicting sources of authority.

### Rule 30 — Context routing
MUST: Determine active feature and affected modules before coding. Read its spec, plan, tasks, contracts and test rules.

### Rule 31 — Explicit language
MUST: MUST/MUST NOT/ALWAYS/NEVER are mandatory; SHOULD is advisory; mark uncertain or unsupported data explicitly.

### Rule 32 — Conflict resolution
MUST: Safety and adopted code first, then approved constitution, spec, scoped rules and approved contracts. Escalate unresolved conflicts before affected work.

### Rule 33 — Existing codebase
MUST: Inspect existing validated implementations and patterns before adding features; record decisions and do not invent conventions or unnecessary dependencies.

### Rule 34 — Root cause
MUST: Fix general underlying algorithms, not one sample or hard-coded expected value. Add regression case and update relevant rule if needed.

### Rule 35 — Task protocol
MUST: Inspect, define, plan, implement, verify, test, review, document and deliver actual evidence; no completion by build alone.

### Rule 36 — Tool honesty
MUST: Run only authorized tools; distinguish executed from proposed tests; do not claim remote push, browser verification or review without evidence.

### Rule 37 — Rule improvement
MUST: Evolve scoped rules from recurring defects and actual validated code. Remove contradictions, preserve revision history and review changes.

### Rule 38 — Persistent context
MUST: Store status, decisions, issues, benchmarks, supported scope and next tasks in the repository. Do not depend on chat history.

### Rule 39 — Independent review
MUST: Separate developer from numerical verifier/reviewer; use original sources and independent methods. AI reviewer is not an EOR.

### Rule 40 — Definition of done
MUST: Require verified sources, implemented checks, passing applicable tests, evidence, documented limits and required human review. Distinguish implemented from validated.

## Additional Constraints
The initial acceptance scope is documented in docs/SUPPORTED_SCOPE.md. No licensed standard table or manufacturer data may be redistributed without rights. All engineering calculations must refer to the locally adopted code; baseline editions in the design basis are proposals, not automatic legal determinations. Unknown values block affected checks.

## Development Workflow
Use feature slices and requirements traceability. Every plan includes a constitution check, verified source gate, deterministic calculation tests and an independent review. Separate nominal loads from design demands and calculation PASS from document release.

## Governance
This constitution governs all repository work once ratified. Until then use it as a conservative planning baseline, not approval for construction. Amend by reviewed pull request: state motivation, impacted rule IDs/features/tests, migration and version bump (major: breaking principle; minor: new or material expansion; patch: clarification). No amendment may waive applicable code or safety requirements. Owner and engineering reviewer approve changes; record in CHANGELOG.md and update dependent specs.
