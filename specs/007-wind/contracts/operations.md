# Operations contract: Wind MWFRS & components and cladding
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Hazard and eligibility | Record site, edition, risk category, V basis, exposure by direction, Kzt, Ke, enclosure, mean roof height, roof slope and applicable procedure. | Missing exposure or enclosure blocks final design; changing site invalidates wind results. |
| MWFRS cases | Implement a verified low-rise procedure, external/internal pressures, wind directions, code-required cases, roof overhangs and minimum load; distinguish pressure and resultant. | Both internal pressure signs and required wind orientations are retained with unique IDs and no double Kd or 0.6W. |
| C&C pressures | Determine wall/roof zones and effective wind area by component and direction; use verified coefficients for geometry and area. | Corner and field components receive appropriate distinct zone records; out-of-scope roof geometry is blocked. |
| Load mapping | Integrate signed pressures over actual surfaces, project to global axes, transfer reactions to diaphragms, components and uplift connections without double counting MWFRS/C&C. | Force and moment totals agree with independent surface integration; uplift remains a signed reaction. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
