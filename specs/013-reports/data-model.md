# Data model: Traceable calculation package & engineering review
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Calculation trace | Store inputs, assumptions, clause references, formulas, substitution, intermediate values, result, units, governing case and all applicable checks. |
| Report generation | Generate PDF and structured machine-readable calculation output, summaries, exceptions and linked object IDs. |
| Review lifecycle | Support reviewer comments, resolution, issue categories, snapshot hashes and approval records; no automatic engineering seal. |
| Evidence export | Bundle model snapshot, report, source manifest, calculation trace and review register; prevent secrets and restricted source redistribution. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
