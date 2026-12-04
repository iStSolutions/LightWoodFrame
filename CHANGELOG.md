# Changelog
## 1.0.5 DEV — 2026-12-04
- Added independent walls, free plan conversion, wall draw/move/copy/trim/extend/offset/delete, endpoint grips, endpoint/grid snap, hosted openings and schema migration.
- Browser checks passed for the principal CAD command sequence, opening placement/undo-redo, underside camera; no page errors. Free plan disables automatic floors and roof pending topology and engineering validation. Production That Open integration remains pending.

## 1.0.4 DEV — 2026-12-04
- Added direct plan selection, wall-click door/window placement, drag opening move/resize and rectangular envelope dimension grips with configurable snap.
- Geometry validation and undo/redo share the existing model transaction. Headless Chromium checks passed for move, resize, overlap rejection, width change, placement, level selection, undo/redo, bottom/reset; no page errors.
- Production That Open integration and engineering validation remain pending.

## 1.0.3 DEV — 2026-12-04
- Fixed standalone Canvas orbit elevation clamp to allow underside viewing and added Bottom preset.
- Verified above/below orbit, pan, zoom, fit, plan switch and reset in headless Chromium via Playwright. No page errors. No production engineering validation.

## 1.0.2 DEV — 2026-12-04
- Added standalone offline HTML interaction preview with parameter-driven opening framing, validation, edit/delete, undo/redo, 3D/plan, level filters, member inspection and JSON roundtrip.
- Tested generated HTML in headless Chromium via Playwright; all listed interaction scenarios passed, no page errors. The browser policy blocked file:// navigation in the container; used set_content for testing. Not an engineering validation or That Open build.
- Retained React/That Open baseline, synchronized version metadata. Production integration is gated by F001/F003.
## 1.0.1 DEV — 2026-12-04
- Added compact React/That Open modeling workspace and independent Timberframe-inspired geometry generator; parameter editing, floor filtering, member inspection, JSON export.
- Owner selected modeling direction; added ADR-002, licensing rules and register. Existing 21 feature specs retained; F001/F003 not completed.
- Inline geometry assertions executed successfully; package install/build/browser tests and engineering validation pending.
## 0.1.0-spec — 2026-12-04
- Proposed 40-rule Engineering Constitution v1.1.0, 21 feature slices (16 baseline, 5 expansion), scoped AI rules, engineering contracts, benchmark register and Claude handoff.
- No production engineering code, design tables, validated benchmarks or deployment included.
