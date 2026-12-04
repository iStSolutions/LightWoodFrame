# Canonical data contracts (language-independent draft)

| Entity | Required concepts |
|---|---|
| ProjectSnapshot | projectId, schemaVersion, revision, modelHash, unitDisplay, codeProfileId, dataSnapshotId, geometry, assumptions, createdAt |
| CodeProfile | jurisdiction, adoptedEdition, amendments, effectiveDate, designMethod, sourceRefs, eligibility |
| SourceRef | sourceId, issuer, title, edition, clause/table, URL or restricted location, checksum if available, verification status, license |
| Quantity | numeric value, unit/dimension, canonical conversion; reject NaN/infinity and invalid dimensions |
| StructuralObject | id, type, levelId, geometry, orientation, materialId, sectionId, designRole, locked, dependencies |
| SupportInterface | id, from/to object IDs, coordinates, local axes, DOF/release, bearing geometry, load transfer type, provenance |
| LoadCase | id, category, basis, direction, signed load vector, location/area, sourceRef, exclusions |
| Combination | id, method/basis, factors by case ID, concurrent directional/sign conditions, sourceRef |
| TransferRecord | source case, source and target IDs, point/line/area, signed force/moment, parent action IDs, residual |
| AnalysisResult | snapshotHash, solverVersion, case/combination, objectId, location, concurrent signed actions/displacements, convergence and balance |
| DesignCheck | id, objectId, snapshotHash, checkType, sourceRefs, demand/capacity + basis, unit, formula trace, applicability, governingCombination, status |
| Drawing/BOM | snapshotHash, generatorVersion, linked object IDs, quantities/units, revisions, status |
| ReviewRecord | snapshotHash, reviewer, role, time, disposition, unresolved issues, evidence refs |

IDs are stable opaque strings, not display labels. Each derived artifact records input hash and engine/data version; edits invalidate dependency graph. Result status enum PASS, FAIL, WARNING, NOT_CHECKED, UNSUPPORTED, MISSING_INPUT, OUTDATED, REVIEW_REQUIRED, N/A. PASS is numerical/check-level only; separate release status DRAFT, REVIEW_REQUIRED, APPROVED, RELEASED; no automatic professional approval. For N/A record reason. For WARNING classify blocking/non-blocking with review evidence. A failed prerequisite propagates to affected results, not unrelated independently valid calculations. Never sum utilization ratios unless governing method explicitly requires it. Persist assumptions and source references, no secrets.

## Result aggregation
A design is not PASS if any required check is missing, outdated, unsupported, failing, blocked or unreviewed when review is required. Explicitly distinguish numerical checks from engineering-release gate. All data contracts shall be validated at boundaries; schema migration and forward compatibility documented in F001.
