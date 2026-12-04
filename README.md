# Light Wood-frame Construction — Spec Kit starter

**Version:** 1.0.5 DEV / Constitution 1.1.0 · 2026-12-04  
**Status:** geometry-only Web preview plus Spec Kit; no validated engineering implementation or capacity data yet.

End-to-end structural design of US light wood-frame buildings: ADUs, houses, attached garages, decks and supported low-rise wood buildings. One parametric building model drives gravity, wind, seismic, analysis, member design, lateral system, connections, foundation, optimization, calculations, drawings and BOM. Engineering review remains mandatory.

## Start here (Claude Code or Codex)
1. Read `CLAUDE.md` or `AGENTS.md`, `.specify/memory/constitution.md`, `docs/ROADMAP.md`, `docs/ENGINEERING-BASIS.md`, `PROJECT_STATUS.md`.
2. Use the active feature `specs/001-core-model/`; review its `spec.md`, `plan.md`, `tasks.md`, `data-model.md` and checklist. Do not start all features together.
3. Use `HANDOFF_TO_CLAUDE.md` as the first message. No Spec Kit CLI is needed just to read or implement the supplied documents.
4. For official commands, see `docs/SPECKIT-SETUP.md`. The official CLI/skills are not bundled; they must be initialized in the target environment.
5. Run `python scripts/validate_specs.py` (Python 3 standard library only). This checks document structure, not engineering accuracy.

## GitHub import without terminal
Create a **private** empty repository (suggested name `LightWoodFrame`), extract this ZIP, and add the extracted folder with GitHub Desktop (File > Add local repository, create repository if needed). Commit the starter and publish privately. Alternatively initialize/push with Git CLI. Include dot-directories `.specify`, `.claude`, `.github`, `.ai`; uploading only visible Markdown files loses agent rules. Do not upload restricted engineering reference PDFs, licensed tables, customer data or secrets without permission.

## Scope and approvals
Initial target: one- and two-story, regular, platform-framed light wood buildings, verified US code profiles, WSP shear walls and conventional gravity systems. Start with a synthetic rectangular structure. Complex roofs, garage portals, PSW/FTAO, proprietary products, irregular diaphragms, decks and stairs are later gated capabilities, not claimed support. No construction-ready output until all required checks and qualified review are complete. Proposed stack and feature scope require owner confirmation through ADR before implementation. See `docs/SUPPORTED_SCOPE.md`.

## Repository contents
- `.specify/memory/constitution.md`: binding engineering and AI development principles.
- `specs/001-*` through `specs/021-*`: 16 baseline and 5 expansion feature specs, plans, tasks, checklists and acceptance scenarios.
- `.ai/rules/`: focused engineering/software rules, loaded by task.
- `.claude/agents/`: scoped specialist instructions for Claude Code.
- `docs/`: roadmap, code basis, contracts, verification, references, review and release governance.
- `scripts/`: feature selector, document validator. `.github/`: optional documentation CI and PR template.

A geometry-only preview is included; no production engineering engine, licensed design tables, or reference PDFs are included. All engineering requirements are proposed until accepted by the project owner and technical reviewer. This repository is a starter, not a certified design program.

## Modeling preview (DEV)
See [apps/modeling-preview](apps/modeling-preview/README.md) and [ADR-002](docs/ADR-002-MODELING.md). Version convention: v1.0.1, v1.0.5, …; bump the final integer for every dev update. Preview is NOT FOR CONSTRUCTION.

## Standalone HTML interaction test
Open [preview/index.html](preview/index.html) locally (no npm/CDN required). The v1.0.5 offline preview tests smart opening edits, plan/3D, undo/redo, and JSON. Its Canvas renderer is a temporary interaction adapter; the production direction is still That Open/Three.js. No engineering calculation is approved.

Smart Plan Editor: see preview/README.md. This is the standalone interaction prototype, not the production CAD adapter.

Free Plan Editor: see preview/README.md for direct wall drawing and CAD commands, validation, and limitations.
