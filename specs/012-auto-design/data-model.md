# Data model: Automatic design, optimization & constructability
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Design modes | Support Auto Design, Check Design and Optimize Design with candidate provenance and editable constraints. |
| Iterative design | Resize or change layouts and connections, regenerate affected loads and recompute analysis until stable; bound iterations and detect oscillation. |
| Constructability | Check availability, bearing, fastener collisions, connector access, nailing, cuts, tolerance and trade/geometry conflicts. |
| Ranking | Rank feasible candidates by serviceability reserve, constructability, standardization, availability and cost; optional utilization target is not code limit. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
