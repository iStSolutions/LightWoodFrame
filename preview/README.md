# LightWoodFrame v1.0.5 DEV — offline interaction prototype

Open index.html in a modern browser (Chrome/Edge), or serve this directory from any static HTTP server. No CDN, installation, API or network needed. The app stores working state in memory; use Save JSON / Open for persistence.

This is a standalone browser Canvas interaction test, not the production That Open/Three.js viewport. The earlier React/That Open spike is retained at apps/modeling-preview. Use this prototype to verify workflows before porting through the canonical F001 model and F003 adapters.

- One/two-story rectangular buildings, dimensions in feet and inches, geometry stored in metres.
- Parametric windows/doors: wall, floor, offset, width, height, sill; regenerate illustrative king/jack/cripple studs, header, sill and split bottom plates at door openings.
- Reject overlaps, insufficient geometric clearance, invalid sizes and upper-level openings when reducing story count.
- 3D orthographic orbit/pan/zoom, plan view, level filter, individual member selection, panel toggles, undo/redo, JSON export/import.
- All members remain NOT CHECKED. No actual load path, roof thrust, bearings, capacity, material verification, CAD kernel or construction-ready details. Nominal header and member sizes are visual placeholders. Geometry is regenerated as a whole, not incremental production identity.

## Evidence
Headless Chromium executed inline HTML using Playwright page.set_content (file navigation blocked by browser policy in the test container). Tested initial 314-member sample, deterministic generation, edit/add/delete opening, undo/redo, overlap rejection, plan/3D switch, geometry update, invalid story rejection, JSON roundtrip, panel toggle, and mobile viewport; no page errors. Native file navigation on a user's machine and production That Open build were not verified. See PROJECT_STATUS.md.

## v1.0.5 camera regression
Orbit elevation now spans -90° to +90°; Bottom preset is available. Actual headless Chromium Playwright set_content checks passed: negative elevation drag, horizontal orbit, positive elevation drag, bottom preset, shift-pan, wheel zoom, fit preserving orientation, plan-to-bottom, reset, no page errors. Production That Open adapter unchanged apart from version metadata.

## v1.0.5 Smart Plan Editor
Plan view now renders an editable architectural schematic on a selected story. Click walls/openings; add door/window by clicking wall; drag opening along its wall, drag endpoint grips to resize opening, or drag envelope width/depth grips. Snap off/1/3/6/12 inches. Preview validation prevents out-of-wall and overlapping openings; commits use existing model transaction/undo history. Rectangular envelope only; no arbitrary walls, CAD solid or verified engineering load path. Tested Chromium via Playwright set_content: initial sample, move/resize opening, undo/redo, invalid overlap rejection, width resize, door/window placement, level isolation, bottom/reset camera; no page errors. That Open production editor remains unchanged except version metadata.

## v1.0.5 Free Plan Editor
Draw independent straight walls on any supported story; choose Free Plan to convert the auto rectangular envelope to independent walls while preserving openings. Wall commands: WALL (W), MOVE (M), COPY (C), TRIM (T), EXTEND (E), OFFSET (O), DELETE (Del), endpoint grip edits, endpoint/grid snap. Trim/extend: select target end then finite boundary segment. Copy duplicates hosted openings; offset creates a parallel wall without openings. All commands share geometry validation, JSON schema preview-only/3 and undo/redo. Free Plan deliberately disables automatic floor/roof generation pending arbitrary-boundary topology, load-path and framing algorithms. Wall intersections are schematic; no resolved joints or structural checks. Browser checks via Chromium Playwright set_content passed initial 314 members, drawing wall, door placement, opening undo/redo, conversion, trim, extend, offset, copy, move, delete, underside view and no page errors. Production That Open editor is not yet integrated; package version synchronized only.
