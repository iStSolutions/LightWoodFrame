# Data model: Structural analysis & load combinations
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Combination generation | Create code-edition-specific ASD and strength combinations with mutually exclusive cases, wind directions, internal pressure signs, seismic combinations and serviceability cases. |
| Beam and frame solver | Support simply supported and continuous beam, 2D frame, releases, distributed and concentrated loads, and explicitly defined supports; expose convergence and conditioning. |
| Advanced analysis contract | Provide adapter for validated semi-rigid/3D FEM only when needed; document boundary conditions, stiffness, mesh and convergence; detect mechanisms and singularity. |
| Results and equilibrium | Store signed response vectors with case/combination IDs, local axes, location and validity; preserve simultaneous forces for interaction checks. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
