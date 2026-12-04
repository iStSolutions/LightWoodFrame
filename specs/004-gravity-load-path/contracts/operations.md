# Operations contract: Gravity loads & load-path graph
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Load cases | Represent D, L, Lr, S, R and other applicable actions separately; include self-weight, finishes, partitions, equipment and tributary footprints. | Self-weight is counted once, and an opening reduces area load only where physically applicable. |
| Tributary distribution | Resolve one-way tributary widths, supported floor and roof areas, point and line loads, edge/cantilever contributions and physical load directions. | Uniformly loaded simply supported joists reproduce analytical support reactions; unsupported two-way cases are identified. |
| Load transfer | Build a directed load graph with source IDs, receiving supports, reaction coordinates, load case IDs and transfer records; reject cycles or unknown support. | A beam reaction becomes a point load on its supporting post with no double count. |
| Balance diagnostics | Reconcile local and global force and moment balances by case; report unassigned, duplicated or ambiguous loads. | Deleting a supporting post causes a blocking load-path diagnostic; no final status is PASS. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
