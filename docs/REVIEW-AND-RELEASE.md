# Review and release policy

Feature statuses: PLANNED → APPROVED → IMPLEMENTED_NOT_VALIDATED → VALIDATED_WITHIN_SCOPE → RELEASE_CANDIDATE. Each transition requires evidence and named reviewer. Calculation status and feature/release status are distinct. Release requires owner acceptance and qualified engineering review appropriate to the intended use. No auto-stamping or certification.

Use small feature branches (e.g., `001-core-model`) and reviewable commits. Do not overwrite user changes. Prefer feature PRs; no force-push, secret upload, automatic deployment or merge without permission. Record changes, code/source versions, actual test evidence, open issues, applicability limits, regression risks and next tasks. For a correction, reproduce root cause, fix general logic, add regression and document whether rule changes are needed.

Before release: approved scope and code profiles; reviewed sources; test and benchmark coverage; build and reproducibility; calculation/drawing/BOM synchronization; audit log; privacy/license checks; known limitations; reviewer disposition; version and changelog. Never label incomplete outputs as construction-ready.
