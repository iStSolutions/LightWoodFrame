# Verification quickstart: Gravity loads & load-path graph
1. Select feature `004-gravity-load-path` with `python scripts/select_feature.py 004-gravity-load-path` from repository root; verify dependencies (F003).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - Self-weight is counted once, and an opening reduces area load only where physically applicable.
   - Uniformly loaded simply supported joists reproduce analytical support reactions; unsupported two-way cases are identified.
   - A beam reaction becomes a point load on its supporting post with no double count.
   - Deleting a supporting post causes a blocking load-path diagnostic; no final status is PASS.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
