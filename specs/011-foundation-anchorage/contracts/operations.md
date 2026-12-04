# Operations contract: Foundation & concrete anchorage
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Foundation inputs | Model geometry, concrete/steel, soil bearing basis, lateral resistance, groundwater, frost depth and geotechnical assumptions; identify missing site data. | Unconfirmed soil parameters are flagged and prevent final engineering release. |
| Footing design | Check strip/pad footing, grade beam and foundation wall within verified scope; bearing, eccentricity, uplift, sliding, overturning, shear, flexure and reinforcement. | A footing with excessive eccentricity is evaluated for contact/uplift, not full-contact pressure automatically. |
| Concrete anchorage | Implement applicable ACI anchorage failure modes and interactions or verified listed anchoring system method; include spacing, edges, cracked condition, embedment, reinforcement and installation. | A short edge distance is considered in concrete breakout rather than ignored. |
| Foundation handoff | Transfer concurrent reactions, local anchor forces and load combinations; reconcile anchor/footing geometry and output details. | No slab-on-grade is assumed to resist holdown uplift without a verified load path. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
