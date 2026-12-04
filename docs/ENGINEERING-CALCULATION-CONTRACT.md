# Engineering calculation contract

For every algorithm, document: problem definition; supported conditions; code edition and exact clause; required inputs/units; assumptions; formula and branch logic; dimensional and sign checks; intermediate and final values; load basis; applicability; output/status; verification cases and review evidence. Formula references below are elementary mechanics examples, not a substitute for adopted code.

## Independent synthetic seed checks
- Unit conversion: 1 ft = 0.3048 m, 1 in = 0.0254 m, 1 lbf = 4.4482216152605 N (document rounding policy). Reject area vs line load mixing.
- Simply supported linear elastic beam, full-span uniform w, constant EI, no shear deformation: reactions wL/2, Mmax=wL²/8, |delta|max=5wL⁴/(384EI). For w=100 lbf/ft and L=12 ft, reactions 600 lbf each, Mmax 1800 lbf-ft. These are analysis verification values only, not design capacities.
- Tributary load: 40 psf × 2 ft = 80 plf for a one-way member, if tributary width valid. Do not add self weight twice.
- Rectangular actual section b×d: A=bd; I=bd³/12, S=bd²/6 about relevant axis. For verified 1.5×3.5 in actual size: A=5.25 in², I=5.359375 in⁴, S=3.0625 in³. Nominal values must not be substituted.
- Uniform pressure on a planar rectangle: resultant pA normal to the surface at centroid; check moment about selected datum. This is integration only, not an ASCE wind pressure formula.
- For two equal compatible simply supported lines under uniform load with no other support or torsion, verify equal reactions. Do not generalize to all diaphragms.

## Design checks
D/C ratio only for compatible positive scalar demand/capacity; signed actions and interactions must follow applicable method. No rounding to force PASS. Store tolerances separately for geometry, numerical comparison, solver residual, and code limit decisions. Safety-critical threshold is governed by standard, not a test tolerance. Define numerical equilibrium residual as abs(R) <= absTol + relTol*referenceMagnitude with approved per-problem tolerances; include moments and cancellation-aware scales. Record reason for every N/A.

## Engineering evidence
Source clause, equations, example, independent reviewer, reference inputs/outputs, tolerances and observed differences are required before algorithm is validated. A failed test is investigated, not bypassed. Data not yet verified is quarantined; no production lookup from unverified draft values.
