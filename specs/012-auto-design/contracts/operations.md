# Operations contract: Automatic design, optimization & constructability
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Design modes | Support Auto Design, Check Design and Optimize Design with candidate provenance and editable constraints. | Check Design does not silently resize a locked member. |
| Iterative design | Resize or change layouts and connections, regenerate affected loads and recompute analysis until stable; bound iterations and detect oscillation. | A section change that modifies stiffness or self-weight triggers dependent checks. |
| Constructability | Check availability, bearing, fastener collisions, connector access, nailing, cuts, tolerance and trade/geometry conflicts. | A nominally passing connector that cannot fit is rejected. |
| Ranking | Rank feasible candidates by serviceability reserve, constructability, standardization, availability and cost; optional utilization target is not code limit. | An infeasible low-cost candidate cannot outrank a feasible one or be reported PASS. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
