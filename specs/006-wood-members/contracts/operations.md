# Operations contract: Wood member design
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Section properties | Calculate properties from verified actual dimensions, built-up assembly behavior and product-specific data. | A rectangular solid section matches independent area, I and S calculations; unsupported composite action is blocked. |
| Bending and shear | Evaluate adjusted design values, bending, shear, bearing, lateral stability, notches/holes and applicable interaction for wood beams. | A short high-reaction member can fail bearing even when bending passes. |
| Axial and interaction | Evaluate compression/tension, column stability, bracing and combined bending/axial actions using consistent design basis. | An unbraced slender stud is evaluated with actual effective length and cannot borrow bracing from visual geometry. |
| Serviceability and special products | Check live/total deflection, applicable creep/vibration, product-specific I-joist/LVL limits and externally engineered truss interface. | Missing manufacturer hole charts or truss design data remain REVIEW REQUIRED or UNSUPPORTED, not extrapolated. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
