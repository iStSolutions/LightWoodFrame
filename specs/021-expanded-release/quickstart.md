# Verification quickstart: Expanded scope verification and release
1. Select feature `021-expanded-release` with `python scripts/select_feature.py 021-expanded-release` from repository root; verify dependencies (F017, F018, F019, F020).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - Unverified expansion cases remain excluded from supported scope.
   - No commercial reference is treated as verified without matching inputs and code editions.
   - A modified garage portal or deck ledger invalidates all affected calculations and details.
   - Any critical unresolved engineering defect blocks release; no automatic construction approval.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
