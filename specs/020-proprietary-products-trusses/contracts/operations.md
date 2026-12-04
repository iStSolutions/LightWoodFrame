# Operations contract: Proprietary engineered wood and truss integration
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Product identity | Version manufacturer, product series, grade, dimensions, span/condition limits, design values, installation and license/source data. | Two products of equal nominal size but different capacity are not treated as interchangeable. |
| Engineered wood checks | Implement approved LVL, PSL, LSL, Glulam and I-joist checks including bearing, stability, web stiffeners, holes and manufacturer limits. | An unverified I-joist web hole produces REVIEW REQUIRED, not a generic solid-wood check. |
| Truss interface | Import verified manufacturer reactions, geometry, load cases, bearing, uplift, bracing and design status; design supporting structure and connections. | Missing truss reaction cases block downstream design; no metal-plate capacity is invented. |
| Coordination | Validate product substitutions, available stock, connector compatibility, reaction updates and drawings/BOM; invalidate dependent results after product change. | Replacing an engineered beam product changes applicable capacity and triggers recalculation. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
