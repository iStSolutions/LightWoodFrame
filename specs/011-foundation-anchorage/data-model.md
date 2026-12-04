# Data model: Foundation & concrete anchorage
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Foundation inputs | Model geometry, concrete/steel, soil bearing basis, lateral resistance, groundwater, frost depth and geotechnical assumptions; identify missing site data. |
| Footing design | Check strip/pad footing, grade beam and foundation wall within verified scope; bearing, eccentricity, uplift, sliding, overturning, shear, flexure and reinforcement. |
| Concrete anchorage | Implement applicable ACI anchorage failure modes and interactions or verified listed anchoring system method; include spacing, edges, cracked condition, embedment, reinforcement and installation. |
| Foundation handoff | Transfer concurrent reactions, local anchor forces and load combinations; reconcile anchor/footing geometry and output details. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
