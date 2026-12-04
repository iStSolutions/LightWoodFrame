# Engineering design basis (proposed)

## Jurisdiction and code selection
Select actual jurisdiction, adopted code, effective date, occupancy/risk category, local amendments, design methodology and source license. Publication editions do not prove adoption. Initial US profile candidates: 2024 IRC/IBC; ASCE 7-22; AWC NDS 2024 and NDS Supplement; AWC WFCM 2024; SDPWS 2021; ACI 318 edition referenced by adopted code (candidate 318-19); AISC 360 where steel is used; ANSI/TPI 1 where relevant; approved ESR/catalog editions. Confirm every combination and exception before implementation. Benchmark profiles may include WFCM 2018 / ASCE 7-16 and older CBC separately. Never mix them implicitly.

## Scope of engineering method
Provide a prescriptive applicability evaluator separately from engineered ASD/LRFD methods. Start engineered ASD for validated wood checks; strength design where required for concrete/anchors with consistent demands. Expand only after explicit review. No automatic conversion between a tabulated allowable capacity and nominal/strength value. Roof truss manufacturer engineering, proprietary engineered wood and special frames require product-specific verified inputs or external design records. Wind and seismic both evaluated per applicability.

## Required project inputs
Location, hazard data/source timestamp and edition; risk category; enclosure; terrain/exposure by direction; topography/elevation; snow/rain; seismic site class; soil bearing and lateral resistance; concrete durability/frost, material specifications and product source versions; architectural geometry, levels, openings, roof geometry, structural supports and load usage; design criteria and serviceability limits. Explicitly distinguish confirmed, assumed-for-study and missing. Only confirmed or accepted code-permitted assumptions may support engineering release.

## Load basis and sign convention
US/SI user display; canonical internal quantities (proposed SI typed, double) with explicit dimensions and exact conversion constants. Local member axes defined with orientation and global right-handed X/Y/Z (Z up). Forces/moments signed; surface pressure convention explicitly inward/outward and vector normal. Store nominal load case, combination factors, design basis, reference direction and contributing source IDs. For every design check record concurrent demand vector and capacity basis. C&C component demand and MWFRS system demand must not be added indiscriminately.

## Load path and analysis
Graph of physically valid interfaces transfers reaction forces and moments from source to destination. Use tributary distribution only where structural behavior supports it. Statically indeterminate members require appropriate analysis; classify diaphragm behavior; enforce stability, equilibrium and mesh/convergence as applicable. Use actual section properties; distinguish pin, fixed and semi-rigid conditions. Do not assume composite action or load sharing. Calculate load path separately by case and reject unassigned reactions.

## Reference verification
See `SOURCE_REGISTER.md` and `BENCHMARK_REGISTER.md`. Before implementing any code-derived algorithm, create a clause-level source record with edition, location, verified applicability, license, equations/data provenance, approval and unit tests. No reference values are pre-approved by this package.
