# Benchmark register

| ID | Candidate | Purpose | Status / blocker |
|---|---|---|---|
| BM-001 | Synthetic one/two-story regular rectangle | Unit/geometry, tributary/load equilibrium, independent analytical cases | seed calculations in calculation contract; full model not implemented |
| BM-002 | AWC 2018 WFCM Workbook | Legacy gravity, lateral, holdown and prescriptive/engineered comparison | source lead; obtain workbook and matching licensed WFCM; no verified fixture |
| BM-003 | Stanislaus County 798 SF two-story ADU over garage | Two-story framing, lateral/holdown, foundation and transfer | source lead; missing complete drawings and verified inputs |
| BM-004 | Wind House A (Standard) | Baseline wind and full-building load path | source lead; confirm project version, geometry, inputs and access permission |
| BM-005 | Wind House B (High Wind) | Wind/uplift, product selection, independent design comparison | same as BM-004; not validated |
| BM-006 | Published NDS/SDPWS/manufacturer and ACI examples | Component-level checks | obtain authorized sources and independent expectations |

## Reference leads (do not assume current content or access)
- AWC workbook: https://web-media.awc.org/wp-content/uploads/2021/12/17210707/AWC-WFCM2018-Workbook-181128.pdf
- Stanislaus calculation package: https://www.riverbank.org/DocumentCenter/View/3823/Stan-Co-ADU---798-SF---Structural-Calcs---2022-Codes
- Stanislaus architectural public set: https://www.ceres.gov/DocumentCenter/View/5696
- Wind House: https://planset.baffico.me/plans/engineering-review ; https://planset.baffico.me/plans/eor-calculations ; https://planset.baffico.me/plans/site-summary

## Required benchmark evidence
Record authorized source file and SHA-256, exact edition/profile, all geometry/load/material assumptions, calculation IDs, expected results with independent derivation and allowed numerical tolerance per metric, actual results, discrepancy analysis, reviewer, approval, limitations. Do not use older code expected values for newer profiles without documented reconciliation. Store restricted material outside Git. No benchmark is marked PASS in this starter.
