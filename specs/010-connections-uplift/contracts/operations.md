# Operations contract: Connection design & continuous uplift
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Connection model | Represent participating members, load basis, directions, concurrent forces, eccentricities, group effects, corrosion and installation constraints. | Changing the orientation of a hanger changes the relevant demand direction. |
| Wood fasteners | Implement verified NDS fastener checks within validated scope; include withdrawal/lateral, geometry, group, splitting and applicable combined effects. | Insufficient end distance blocks a connection even with nominal capacity above demand. |
| Product selection | Filter manufacturer models by material, load direction, basis, fasteners, edge conditions, geometry and published interaction rules; show candidates and rejected reasons. | A product with undocumented combined-load rule cannot claim a combined-load PASS. |
| Continuous uplift | Trace roof-to-wall, story-to-story and wall-to-foundation tension, including overturning and applicable stabilizing dead load combinations; avoid duplicate action transfer. | Every tension link in a known path has its demand, capacity and installation record. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
