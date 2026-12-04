# Operations contract: Benchmarks, independent verification & release
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Benchmark register | Version reference files and exact code editions, provenance, expected outputs, independent reviewer, tolerances and limitations; use synthetic fixtures until real inputs are verified. | AWC 2018 results are not reused as 2024 expected values without reconciliation. |
| End-to-end tests | Verify ADU and Wind House candidates plus synthetic one/two-story models; cover gravity, wind, seismic, lateral, uplift, foundation, drawings and BOM. | Missing reference drawings or unverified inputs remain blocked and do not count as validated benchmarks. |
| Regression and adversarial cases | Test boundary values, geometry changes, unsupported topology, units, signs, duplicate loads, mechanisms and stale outputs; reproduce and fix root causes. | A prior bug cannot be marked fixed without a regression test and review evidence. |
| Release gate | Record version, supported scope, source/data hashes, build/test logs, independent technical review, changelog and limitations; require qualified engineer review for construction use. | Unresolved critical engineering defects block release; no silent deployment or main-branch bypass. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
