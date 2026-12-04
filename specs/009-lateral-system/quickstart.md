# Verification quickstart: Diaphragms, shear walls, chords & collectors
1. Select feature `009-lateral-system` with `python scripts/select_feature.py 009-lateral-system` from repository root; verify dependencies (F005, F007, F008).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - A disconnected or re-entrant diaphragm cannot be treated automatically as a rectangle.
   - A narrow pier outside method limits is rejected, not credited with unadjusted full strength.
   - Story wall forces and moments reconcile with applied diaphragm actions.
   - A garage opening with insufficient lateral wall length fails or requires engineered portal/frame; no automatic capacity credit.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
