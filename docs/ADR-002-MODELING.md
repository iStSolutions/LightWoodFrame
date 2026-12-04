# ADR-002 — Timberframe Studio direction + That Open

Status: direction selected by owner 2026-12-04; integration validation pending. F001 canonical model and F003 production geometry remain gated.

- Adopt Timberframe Studio (https://github.com/takzen/timberframe-studio) as framing architecture reference; reuse selected MIT source only after exact commit/license audit, attribution and tests. Its metric defaults, generated IDs and Eurocode calculations are not US-code validation.
- Shared web editor: React, Three.js and @thatopen/components; desktop later via WebView2 host. Renderer and optional IFC/Fragments are adapters, never canonical engineering data. No dependency on commercial CAD.
- Proposed C#/.NET deterministic core unchanged pending ADR-001. Preview uses disposable geometry DTO only until F001 integration.
- Prefer MIT/BSD/Apache; web-ifc MPL obligations require review even as indirect dependency. No commercial release without lockfile, SBOM, notices and rights review.
- Next: F001 typed units, IDs, transactions and snapshot schema; explicit coordinate/orientation adapter tests. Install packages, generate lockfile, verify peer compatibility and browser. Check upstream bundling issue https://github.com/ThatOpen/engine_fragment/issues/350. F003 robust walls/openings, jack/king/cripple studs, bearings, lock preservation, floors, roofs and diagnostics. Desktop/IFC after validated web core. No engineering PASS before verified calculations.
