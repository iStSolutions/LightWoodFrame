# Data model: Parametric geometry & automatic framing
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Geometry input | Create levels, polygons, roof slopes, walls, openings and bearing hints; import geometry through adapter with validation and unit selection. |
| Framing generation | Generate floor joists, rim boards, beams, posts, wall studs, plates, headers, jack/king/cripple studs, rafters or externally supplied truss layouts; preserve user locks. |
| Support connectivity | Resolve bearing locations, support lengths, member direction, wall stacking, offsets and transfer candidates from geometry and explicit support definitions. |
| Geometry editing | Offer 2D plans, elevations and 3D preview through view-independent model, controlled editing, conflict diagnostics and change tracking. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
