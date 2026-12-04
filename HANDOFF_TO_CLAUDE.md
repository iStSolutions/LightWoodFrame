# First assignment — paste into Claude Code

Read AGENTS.md, CLAUDE.md, .specify/memory/constitution.md, docs/ROADMAP.md, docs/ENGINEERING-BASIS.md, docs/ARCHITECTURE.md, PROJECT_STATUS.md and specs/001-core-model/{spec.md,plan.md,tasks.md,data-model.md}. Load only relevant scoped AI rules. Inspect the current repository and preserve any existing work.

Act as senior structural engineer and software architect. Start with feature 001 only. Verify the proposed stack and project constraints, produce ADR-001 with alternatives and consequences, review the specification and requirements checklist, and identify blockers. Do not treat the supplied planning documents as engineer-approved. If approval is unavailable, perform reversible scaffolding and synthetic analytical tests only; do not publish a construction design result.

Once the feature and ADR are accepted, implement tasks in dependency order. Use the canonical building model and typed units, not benchmark-specific geometry. Add unit/integration tests and actual evidence alongside implementation. Assign independent-verifier to check numerical behavior from first principles. Run build/test and `python scripts/validate_specs.py`. Update task checkboxes only when verified, record evidence, status, known issues, source/decision logs and regression cases. Prepare a reviewable commit; do not push or merge without explicit user authorization.

At handoff, report changes, actual commands and results, requirements satisfied, evidence paths, assumptions, blockers, review status and recommended next feature. Do not implement all 21 features in one session. If official Spec Kit is not initialized, follow docs/SPECKIT-SETUP.md only when network and installation permissions are available; otherwise use the documents directly.

## Owner update — v1.0.1
Read docs/ADR-002-MODELING.md; Timberframe Studio reference + That Open direction selected. Inspect apps/modeling-preview, verify package installation/build/browser and compliance, then integrate only after F001 canonical contracts. Keep the simple modern workspace and increment the final number of 1.0.# for each DEV update. Do not mark preview geometry as engineered.

## Owner update — v1.0.2
Use preview/index.html as the tested interaction reference (offline Canvas, not production renderer). Preserve the minimal workspace and port smart opening edits, geometric validation and reversible transactions to the canonical model/That Open adapter after F001/F003 gates. Do not duplicate production engineering models. See preview/README.md and PROJECT_STATUS.md for actual test evidence.

## v1.0.4 plan interaction reference
Port the standalone plan editor's wall/opening hit-testing, longitudinal move, endpoint resizing, envelope grips, snap, invalid-drag preview and single-transaction undo/redo to the canonical model adapter. Preserve orbit underside behavior. Do not claim interior/arbitrary wall support or engineered headers. Add browser regression tests as documented in preview/README.md.

## v1.0.5 free-plan handoff
Port independent wall identity, host opening offsets, free-plan conversion, CAD command transactions, endpoint/grid snap and JSON migration from standalone preview through F001 canonical model and F003 geometry to the production That Open adapter. Validate topology, wall intersections, stable identities, load paths and arbitrary floor/roof boundaries before enabling automatic structural framing. Preserve v1.0.4 and v1.0.3 regressions. Do not treat preview as engineering approval.
