# Data model: Core building model, units & persistence
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Typed quantities | Use dimension-safe quantities with explicit US/SI conversion, actual versus nominal lumber dimensions, signed local/global axes and tolerance policy. |
| Canonical model | Represent project, code profile, levels, grids, spaces, wall/roof/floor surfaces, openings, framing members, support interfaces, connections and foundations with persistent IDs. |
| Model validation | Detect degeneracy, duplicates, overlaps, invalid references, unsupported topology, unconnected members and inconsistent elevations; do not silently fix physical geometry. |
| Persistence and dependency tracking | Store versioned project schema, explicit units, revision hash, input provenance and calculation invalidation; provide migration, backup and undo transaction semantics. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
