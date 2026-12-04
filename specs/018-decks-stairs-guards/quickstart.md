# Verification quickstart: Decks, stairs and guards
1. Select feature `018-decks-stairs-guards` with `python scripts/select_feature.py 018-decks-stairs-guards` from repository root; verify dependencies (F016).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - A ledger on an unsupported veneer or unverified backing is blocked.
   - A connector incompatible with treated wood or exposure is rejected pending approved data.
   - A notched stringer is not checked using its gross section if net-section checks apply.
   - A guard post with insufficient attachment or framing capacity fails even if the post passes.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
