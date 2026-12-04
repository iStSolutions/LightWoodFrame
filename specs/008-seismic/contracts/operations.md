# Operations contract: Seismic hazard & lateral actions
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Hazard input | Record location, code edition, site class, risk category, spectra and seismic design category; validate source and site assumptions. | An unknown site class does not silently resolve to an assumed approved value. |
| System and method | Determine permitted system, R, Ω0, Cd, height and irregularity limits; implement ELF only where applicable. | An out-of-scope irregular structure is REVIEW REQUIRED or UNSUPPORTED. |
| Mass and distribution | Compute effective seismic weight with inclusion rules and elevations, base shear and story force distribution; keep directional effects and vertical terms. | Story forces sum to base shear and mass provenance is traceable. |
| Torsion and drift interfaces | Provide required torsion, orthogonal effects, diaphragm/collector actions, amplified forces and drift data; hand off to lateral design. | Torsional case requirements are not lost when mapping forces to walls. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
