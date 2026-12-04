# Operations contract: Traceable calculation package & engineering review
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Calculation trace | Store inputs, assumptions, clause references, formulas, substitution, intermediate values, result, units, governing case and all applicable checks. | A reviewer can reconstruct a member result from the exported data. |
| Report generation | Generate PDF and structured machine-readable calculation output, summaries, exceptions and linked object IDs. | A failed or outdated result is visibly flagged in all outputs. |
| Review lifecycle | Support reviewer comments, resolution, issue categories, snapshot hashes and approval records; no automatic engineering seal. | Editing any approved design input invalidates approval for affected output. |
| Evidence export | Bundle model snapshot, report, source manifest, calculation trace and review register; prevent secrets and restricted source redistribution. | A report package states whether results are verified, draft or not for construction. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
