# Data model: Proprietary engineered wood and truss integration
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Product identity | Version manufacturer, product series, grade, dimensions, span/condition limits, design values, installation and license/source data. |
| Engineered wood checks | Implement approved LVL, PSL, LSL, Glulam and I-joist checks including bearing, stability, web stiffeners, holes and manufacturer limits. |
| Truss interface | Import verified manufacturer reactions, geometry, load cases, bearing, uplift, bracing and design status; design supporting structure and connections. |
| Coordination | Validate product substitutions, available stock, connector compatibility, reaction updates and drawings/BOM; invalidate dependent results after product change. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
