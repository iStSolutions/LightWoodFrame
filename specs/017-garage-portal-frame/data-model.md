# Data model: Garage portals and engineered frame transfer
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| System selection | Identify applicable IRC portal provisions or engineered wood/steel frame methods, opening width, height, gravity loads and lateral system compatibility. |
| Frame analysis | Analyze explicit member stiffness, connection fixity, load combinations, P-delta where applicable and force transfer from diaphragm and upper story. |
| Member and joint checks | Check portal header, jambs/posts, sheathing, straps, fasteners, frame joints, steel components and drift using verified design basis. |
| Foundation transfer | Resolve frame-base reactions, overturning, anchorage, footing and collector compatibility; output a coordinated detail and installation requirements. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
