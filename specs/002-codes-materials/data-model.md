# Data model: Code profiles, materials & product data
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Code profile | Resolve jurisdiction, adopted code edition, amendments, method, applicability and source version; separate publication edition from adopted edition. |
| Engineering data | Model actual lumber dimensions, species, grades, reference design values, adjustment-factor eligibility, sheathing, engineered wood, concrete and steel with provenance and units. |
| Product data | Store manufacturer product ID, catalog/ESR version, capacity basis, supported load directions, installation constraints and fastener schedule; support multiple manufacturers. |
| Data governance | Provide curated source ingestion, checksum, license/redistribution status, review workflow and immutable versioned snapshots. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
