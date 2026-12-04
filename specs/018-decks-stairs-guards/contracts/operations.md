# Operations contract: Decks, stairs and guards
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Deck framing | Generate deck joists, beams, posts, cantilevers, blocking and ledgers; verify environmental, material and loading criteria. | A ledger on an unsupported veneer or unverified backing is blocked. |
| Deck connections | Design joist hangers, beam/post connections, ledger fasteners, required lateral connections, corrosion resistance and footing/anchor load transfer. | A connector incompatible with treated wood or exposure is rejected pending approved data. |
| Stair framing | Model stair stringers, landings, openings, support and connection paths; check applicable structural loading, net section, serviceability and local detailing. | A notched stringer is not checked using its gross section if net-section checks apply. |
| Guards and details | Check guard post load cases, attachment, supporting framing and required load transfer; flag nonstructural code constraints and generate details. | A guard post with insufficient attachment or framing capacity fails even if the post passes. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
