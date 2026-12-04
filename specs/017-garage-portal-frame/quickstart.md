# Verification quickstart: Garage portals and engineered frame transfer
1. Select feature `017-garage-portal-frame` with `python scripts/select_feature.py 017-garage-portal-frame` from repository root; verify dependencies (F016).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - A portal outside prescriptive limits requires engineered analysis or is unsupported.
   - An unsupported upper-story shear wall above a garage is flagged; no arbitrary rigid joint is assumed.
   - A frame with adequate bending resistance but inadequate connection or drift fails.
   - Concurrent base actions reconcile with diaphragm demand and support reactions.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
