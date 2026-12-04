# Operations contract: Core building model, units & persistence
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Typed quantities | Use dimension-safe quantities with explicit US/SI conversion, actual versus nominal lumber dimensions, signed local/global axes and tolerance policy. | A 12 ft member converts to 3.6576 m and back; a 2×4 nominal section cannot be used as actual section geometry. |
| Canonical model | Represent project, code profile, levels, grids, spaces, wall/roof/floor surfaces, openings, framing members, support interfaces, connections and foundations with persistent IDs. | Creating and moving a member preserves its ID; deleting a referenced support invalidates dependent objects. |
| Model validation | Detect degeneracy, duplicates, overlaps, invalid references, unsupported topology, unconnected members and inconsistent elevations; do not silently fix physical geometry. | A zero-length beam, duplicate wall and dangling support produce distinct actionable diagnostics. |
| Persistence and dependency tracking | Store versioned project schema, explicit units, revision hash, input provenance and calculation invalidation; provide migration, backup and undo transaction semantics. | Save/reopen reproduces canonical inputs; changing a support marks dependent results OUTDATED without erasing prior evidence. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
