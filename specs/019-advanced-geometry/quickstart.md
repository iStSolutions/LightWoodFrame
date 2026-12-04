# Verification quickstart: Complex roofs and irregular diaphragms
1. Select feature `019-advanced-geometry` with `python scripts/select_feature.py 019-advanced-geometry` from repository root; verify dependencies (F016).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - A valley reaction is not spread uniformly to an unrelated wall.
   - A complex roof outside verified coefficient applicability is blocked.
   - A re-entrant corner cannot be ignored or replaced by a filled rectangular diaphragm.
   - An unsupported lateral transfer remains unresolved and prevents final design.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
