# Data model: Structural drawings, details & quantity takeoff
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Drawing generation | Produce general notes, foundation, floor and roof framing, shear wall plans, elevations, sections, details and schedules as applicable. |
| Drafting quality | Manage units, scale, lineweights, layer conventions, dimension styles, symbol/label collision handling, sheet pagination and title block. |
| Exports | Export PDF and DXF with correct model coordinates and units; add IFC only after mapping and round-trip validation; record snapshot identity. |
| BOM and costing | Count lumber, engineered products, sheathing, connectors, fasteners, concrete, reinforcement and anchors; distinguish net and purchase quantities, waste and estimated prices. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
