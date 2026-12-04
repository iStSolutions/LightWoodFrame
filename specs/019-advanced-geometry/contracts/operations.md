# Operations contract: Complex roofs and irregular diaphragms
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Complex geometry | Model L/T/U plans, hip/valley roofs, dormers, overhangs, split levels and discontinuities with actual surfaces and supports. | A valley reaction is not spread uniformly to an unrelated wall. |
| Wind and gravity mapping | Resolve applicable wind pressure zones and roof load tributaries for each supported geometry; propagate reactions and check intersections. | A complex roof outside verified coefficient applicability is blocked. |
| Irregular lateral analysis | Evaluate diaphragm discontinuities, re-entrant corners, offsets, torsion, collectors and stiffness-based/semirigid analysis when required. | A re-entrant corner cannot be ignored or replaced by a filled rectangular diaphragm. |
| Transfer and verification | Trace nonstacked walls, transfer beams, drag paths and multi-level reactions; independently verify geometry and load equilibrium. | An unsupported lateral transfer remains unresolved and prevents final design. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
