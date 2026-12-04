# Operations contract: Garage portals and engineered frame transfer
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| System selection | Identify applicable IRC portal provisions or engineered wood/steel frame methods, opening width, height, gravity loads and lateral system compatibility. | A portal outside prescriptive limits requires engineered analysis or is unsupported. |
| Frame analysis | Analyze explicit member stiffness, connection fixity, load combinations, P-delta where applicable and force transfer from diaphragm and upper story. | An unsupported upper-story shear wall above a garage is flagged; no arbitrary rigid joint is assumed. |
| Member and joint checks | Check portal header, jambs/posts, sheathing, straps, fasteners, frame joints, steel components and drift using verified design basis. | A frame with adequate bending resistance but inadequate connection or drift fails. |
| Foundation transfer | Resolve frame-base reactions, overturning, anchorage, footing and collector compatibility; output a coordinated detail and installation requirements. | Concurrent base actions reconcile with diaphragm demand and support reactions. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
