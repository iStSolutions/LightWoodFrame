# Operations contract: Structural analysis & load combinations
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Combination generation | Create code-edition-specific ASD and strength combinations with mutually exclusive cases, wind directions, internal pressure signs, seismic combinations and serviceability cases. | The engine prevents double application of ASD wind scaling and preserves concurrent action sets. |
| Beam and frame solver | Support simply supported and continuous beam, 2D frame, releases, distributed and concentrated loads, and explicitly defined supports; expose convergence and conditioning. | A uniform simply supported beam reproduces wL/2, wL²/8 and 5wL⁴/(384EI). |
| Advanced analysis contract | Provide adapter for validated semi-rigid/3D FEM only when needed; document boundary conditions, stiffness, mesh and convergence; detect mechanisms and singularity. | A mechanism yields UNSUPPORTED or FAIL with a diagnostic, not artificial stiffness or a fabricated solution. |
| Results and equilibrium | Store signed response vectors with case/combination IDs, local axes, location and validity; preserve simultaneous forces for interaction checks. | A combined axial+bending check reads one governing combination, not independently maximized incompatible forces. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
