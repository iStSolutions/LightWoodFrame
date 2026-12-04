# Data model: Connection design & continuous uplift
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Connection model | Represent participating members, load basis, directions, concurrent forces, eccentricities, group effects, corrosion and installation constraints. |
| Wood fasteners | Implement verified NDS fastener checks within validated scope; include withdrawal/lateral, geometry, group, splitting and applicable combined effects. |
| Product selection | Filter manufacturer models by material, load direction, basis, fasteners, edge conditions, geometry and published interaction rules; show candidates and rejected reasons. |
| Continuous uplift | Trace roof-to-wall, story-to-story and wall-to-foundation tension, including overturning and applicable stabilizing dead load combinations; avoid duplicate action transfer. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
