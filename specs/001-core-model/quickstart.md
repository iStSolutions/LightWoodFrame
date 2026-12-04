# Verification quickstart: Core building model, units & persistence
1. Select feature `001-core-model` with `python scripts/select_feature.py 001-core-model` from repository root; verify dependencies (None).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - A 12 ft member converts to 3.6576 m and back; a 2×4 nominal section cannot be used as actual section geometry.
   - Creating and moving a member preserves its ID; deleting a referenced support invalidates dependent objects.
   - A zero-length beam, duplicate wall and dangling support produce distinct actionable diagnostics.
   - Save/reopen reproduces canonical inputs; changing a support marks dependent results OUTDATED without erasing prior evidence.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
