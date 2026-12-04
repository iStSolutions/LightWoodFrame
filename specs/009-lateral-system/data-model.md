# Data model: Diaphragms, shear walls, chords & collectors
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Diaphragm classification | Evaluate eligibility for flexible, rigid or semi-rigid modeling; determine boundary supports, openings, shear, chord, splice, collectors and deflection. |
| Shear wall methods | Implement segmented walls first, then perforated and FTAO where verified; evaluate geometry, aspect ratio, sheathing, nailing, boundary conditions and opening effects. |
| Lateral distribution | Distribute compatible story forces and torsion using supported diaphragm assumptions; trace transfer and discontinuities between levels. |
| Overturning and drift | Calculate end tension/compression, uplift interaction, chord/collector demands, wall/diaphragm drift and stacking; pass demands to connections and foundation. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
