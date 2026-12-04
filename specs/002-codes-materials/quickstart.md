# Verification quickstart: Code profiles, materials & product data
1. Select feature `002-codes-materials` with `python scripts/select_feature.py 002-codes-materials` from repository root; verify dependencies (F001).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - Switching profile invalidates dependent results; a missing adopted edition is MISSING INPUT.
   - A material without verified reference values cannot produce a capacity or PASS.
   - A connector record with unknown load basis or missing installation data is blocked.
   - A data update cannot silently change an existing calculation; unauthorized tables are not redistributed.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
