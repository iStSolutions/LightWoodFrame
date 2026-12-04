# Data model: Benchmarks, independent verification & release
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Benchmark register | Version reference files and exact code editions, provenance, expected outputs, independent reviewer, tolerances and limitations; use synthetic fixtures until real inputs are verified. |
| End-to-end tests | Verify ADU and Wind House candidates plus synthetic one/two-story models; cover gravity, wind, seismic, lateral, uplift, foundation, drawings and BOM. |
| Regression and adversarial cases | Test boundary values, geometry changes, unsupported topology, units, signs, duplicate loads, mechanisms and stale outputs; reproduce and fix root causes. |
| Release gate | Record version, supported scope, source/data hashes, build/test logs, independent technical review, changelog and limitations; require qualified engineer review for construction use. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
