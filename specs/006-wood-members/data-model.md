# Data model: Wood member design
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Section properties | Calculate properties from verified actual dimensions, built-up assembly behavior and product-specific data. |
| Bending and shear | Evaluate adjusted design values, bending, shear, bearing, lateral stability, notches/holes and applicable interaction for wood beams. |
| Axial and interaction | Evaluate compression/tension, column stability, bracing and combined bending/axial actions using consistent design basis. |
| Serviceability and special products | Check live/total deflection, applicable creep/vibration, product-specific I-joist/LVL limits and externally engineered truss interface. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
