# Data model: Seismic hazard & lateral actions
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Hazard input | Record location, code edition, site class, risk category, spectra and seismic design category; validate source and site assumptions. |
| System and method | Determine permitted system, R, Ω0, Cd, height and irregularity limits; implement ELF only where applicable. |
| Mass and distribution | Compute effective seismic weight with inclusion rules and elevations, base shear and story force distribution; keep directional effects and vertical terms. |
| Torsion and drift interfaces | Provide required torsion, orthogonal effects, diaphragm/collector actions, amplified forces and drift data; hand off to lateral design. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
