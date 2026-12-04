# Operations contract: Structural drawings, details & quantity takeoff
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Drawing generation | Produce general notes, foundation, floor and roof framing, shear wall plans, elevations, sections, details and schedules as applicable. | A two-story model yields floor framing plans per level and links each designed member to its drawing label. |
| Drafting quality | Manage units, scale, lineweights, layer conventions, dimension styles, symbol/label collision handling, sheet pagination and title block. | Critical notes and dimensions are legible at intended print scale; labels do not silently hide members. |
| Exports | Export PDF and DXF with correct model coordinates and units; add IFC only after mapping and round-trip validation; record snapshot identity. | A changed beam size appears consistently in model, report, schedule and next drawing revision. |
| BOM and costing | Count lumber, engineered products, sheathing, connectors, fasteners, concrete, reinforcement and anchors; distinguish net and purchase quantities, waste and estimated prices. | No duplicates are counted for members repeated across views; unpriced items remain unknown. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
