# Operations contract: Code profiles, materials & product data
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Code profile | Resolve jurisdiction, adopted code edition, amendments, method, applicability and source version; separate publication edition from adopted edition. | Switching profile invalidates dependent results; a missing adopted edition is MISSING INPUT. |
| Engineering data | Model actual lumber dimensions, species, grades, reference design values, adjustment-factor eligibility, sheathing, engineered wood, concrete and steel with provenance and units. | A material without verified reference values cannot produce a capacity or PASS. |
| Product data | Store manufacturer product ID, catalog/ESR version, capacity basis, supported load directions, installation constraints and fastener schedule; support multiple manufacturers. | A connector record with unknown load basis or missing installation data is blocked. |
| Data governance | Provide curated source ingestion, checksum, license/redistribution status, review workflow and immutable versioned snapshots. | A data update cannot silently change an existing calculation; unauthorized tables are not redistributed. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
