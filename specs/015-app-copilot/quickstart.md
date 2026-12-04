# Verification quickstart: Web/Desktop workflow & AI copilot
1. Select feature `015-app-copilot` with `python scripts/select_feature.py 015-app-copilot` from repository root; verify dependencies (F014).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - User can select a failed member, inspect calculation trace and navigate to location.
   - Identical inputs and data version produce identical deterministic results in both clients.
   - AI cannot mutate approved results, invent capacities or mark an unchecked design PASS.
   - A project can use deterministic design with AI disabled; sensitive files are not sent by default.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
