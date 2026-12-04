# Verification quickstart: Benchmarks, independent verification & release
1. Select feature `016-verification-release` with `python scripts/select_feature.py 016-verification-release` from repository root; verify dependencies (F001, F002, F003, F004, F005, F006, F007, F008, F009, F010, F011, F012, F013, F014, F015).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - AWC 2018 results are not reused as 2024 expected values without reconciliation.
   - Missing reference drawings or unverified inputs remain blocked and do not count as validated benchmarks.
   - A prior bug cannot be marked fixed without a regression test and review evidence.
   - Unresolved critical engineering defects block release; no silent deployment or main-branch bypass.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
