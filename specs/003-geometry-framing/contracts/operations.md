# Operations contract: Parametric geometry & automatic framing
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Geometry input | Create levels, polygons, roof slopes, walls, openings and bearing hints; import geometry through adapter with validation and unit selection. | An invalid self-intersecting polygon or opening outside its wall is rejected. |
| Framing generation | Generate floor joists, rim boards, beams, posts, wall studs, plates, headers, jack/king/cripple studs, rafters or externally supplied truss layouts; preserve user locks. | An opening generates header/support candidates without deleting adjacent bearing members. |
| Support connectivity | Resolve bearing locations, support lengths, member direction, wall stacking, offsets and transfer candidates from geometry and explicit support definitions. | An offset bearing wall without transfer support is blocked; no fabricated support is inserted. |
| Geometry editing | Offer 2D plans, elevations and 3D preview through view-independent model, controlled editing, conflict diagnostics and change tracking. | Editing joist direction regenerates only affected framing and invalidates its loads and drawings. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
