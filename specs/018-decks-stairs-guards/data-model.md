# Data model: Decks, stairs and guards
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Deck framing | Generate deck joists, beams, posts, cantilevers, blocking and ledgers; verify environmental, material and loading criteria. |
| Deck connections | Design joist hangers, beam/post connections, ledger fasteners, required lateral connections, corrosion resistance and footing/anchor load transfer. |
| Stair framing | Model stair stringers, landings, openings, support and connection paths; check applicable structural loading, net section, serviceability and local detailing. |
| Guards and details | Check guard post load cases, attachment, supporting framing and required load transfer; flag nonstructural code constraints and generate details. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
