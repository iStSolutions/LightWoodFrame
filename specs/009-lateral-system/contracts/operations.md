# Operations contract: Diaphragms, shear walls, chords & collectors
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Diaphragm classification | Evaluate eligibility for flexible, rigid or semi-rigid modeling; determine boundary supports, openings, shear, chord, splice, collectors and deflection. | A disconnected or re-entrant diaphragm cannot be treated automatically as a rectangle. |
| Shear wall methods | Implement segmented walls first, then perforated and FTAO where verified; evaluate geometry, aspect ratio, sheathing, nailing, boundary conditions and opening effects. | A narrow pier outside method limits is rejected, not credited with unadjusted full strength. |
| Lateral distribution | Distribute compatible story forces and torsion using supported diaphragm assumptions; trace transfer and discontinuities between levels. | Story wall forces and moments reconcile with applied diaphragm actions. |
| Overturning and drift | Calculate end tension/compression, uplift interaction, chord/collector demands, wall/diaphragm drift and stacking; pass demands to connections and foundation. | A garage opening with insufficient lateral wall length fails or requires engineered portal/frame; no automatic capacity credit. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
