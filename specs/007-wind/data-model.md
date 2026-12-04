# Data model: Wind MWFRS & components and cladding
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Hazard and eligibility | Record site, edition, risk category, V basis, exposure by direction, Kzt, Ke, enclosure, mean roof height, roof slope and applicable procedure. |
| MWFRS cases | Implement a verified low-rise procedure, external/internal pressures, wind directions, code-required cases, roof overhangs and minimum load; distinguish pressure and resultant. |
| C&C pressures | Determine wall/roof zones and effective wind area by component and direction; use verified coefficients for geometry and area. |
| Load mapping | Integrate signed pressures over actual surfaces, project to global axes, transfer reactions to diaphragms, components and uplift connections without double counting MWFRS/C&C. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
