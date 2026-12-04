# Verification quickstart: Traceable calculation package & engineering review
1. Select feature `013-reports` with `python scripts/select_feature.py 013-reports` from repository root; verify dependencies (F012).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - A reviewer can reconstruct a member result from the exported data.
   - A failed or outdated result is visibly flagged in all outputs.
   - Editing any approved design input invalidates approval for affected output.
   - A report package states whether results are verified, draft or not for construction.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
