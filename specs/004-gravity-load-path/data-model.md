# Data model: Gravity loads & load-path graph
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Load cases | Represent D, L, Lr, S, R and other applicable actions separately; include self-weight, finishes, partitions, equipment and tributary footprints. |
| Tributary distribution | Resolve one-way tributary widths, supported floor and roof areas, point and line loads, edge/cantilever contributions and physical load directions. |
| Load transfer | Build a directed load graph with source IDs, receiving supports, reaction coordinates, load case IDs and transfer records; reject cycles or unknown support. |
| Balance diagnostics | Reconcile local and global force and moment balances by case; report unassigned, duplicated or ambiguous loads. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
