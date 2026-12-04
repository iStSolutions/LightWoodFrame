# Repository instructions for AI development agents

## Mission and precedence
Build a general-purpose, deterministic US light wood-frame structural design application. Read `.specify/memory/constitution.md` first. Applicable law/code and engineering safety take priority; approved constitution > approved feature spec > scoped rules > architecture/data contracts > task instructions. Escalate conflicts; never silently resolve safety-critical ambiguities.

## Before any task
Read `PROJECT_STATUS.md`, `docs/ROADMAP.md`, active `.specify/feature.json`, active `spec.md`, `plan.md`, `tasks.md`; inspect relevant existing code and tests. Read `.ai/rules/00-core.md` and only the applicable rule(s) listed in `.ai/rules/INDEX.md`. Check upstream dependencies and open issues. Do not implement a later feature to hide an earlier blocker. If code is absent, begin with F001 and confirm architecture ADR.

## Non-negotiable behavior
- MUST use deterministic engineering code; AI may explain/suggest, never calculate production results by guessing.
- MUST retain units, code edition, source, assumptions, simultaneous load combination and traceable IDs; never hard-code benchmark geometry or values.
- MUST maintain gravity, lateral and uplift paths, force/moment equilibrium and applicable checks. No invented supports, capacities or missing checks marked PASS.
- MUST implement validation with tests and independently verify numerical results; never edit expected output solely to pass tests.
- MUST use consistent project snapshot for report, drawing and BOM. Changes invalidate affected outputs.
- MUST preserve uncommitted user edits, avoid broad rewrites and never push/merge/deploy without explicit authorization.
- MUST report blockers, unsupported cases and actual tests, with evidence. Never claim an action was executed if not run.

## Task loop
Inspect → define requirements and sources → plan → implement minimal coherent slice → test → independent review → update traceability, docs, status and changelog → commit if authorized. New defects require root-cause fix and regression test; update a scoped rule if it prevents recurrence. Keep rule files short and Git-versioned. Do not load all rules for a narrow task.

## First session
Read `HANDOFF_TO_CLAUDE.md`. No feature is approved or implemented yet. Do not change checkboxes until evidence exists. Proposed C#/.NET shared core + web/desktop interfaces is not owner-approved; record the stack decision in ADR-001 before adding production code.

## DEV version and modeling direction
MUST increment final integer in VERSION (1.0.#) and synchronize app package/UI/changelog on every dev update. Read docs/ADR-002-MODELING.md and .ai/rules/commercial-licensing.md before geometry or dependency work. Preview code is reversible and must be replaced by F001 canonical model adapter before production.
