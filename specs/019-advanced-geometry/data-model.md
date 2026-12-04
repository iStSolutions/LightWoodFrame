# Data model: Complex roofs and irregular diaphragms
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Complex geometry | Model L/T/U plans, hip/valley roofs, dormers, overhangs, split levels and discontinuities with actual surfaces and supports. |
| Wind and gravity mapping | Resolve applicable wind pressure zones and roof load tributaries for each supported geometry; propagate reactions and check intersections. |
| Irregular lateral analysis | Evaluate diaphragm discontinuities, re-entrant corners, offsets, torsion, collectors and stiffness-based/semirigid analysis when required. |
| Transfer and verification | Trace nonstacked walls, transfer beams, drag paths and multi-level reactions; independently verify geometry and load equilibrium. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
