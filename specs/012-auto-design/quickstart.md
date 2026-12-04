# Verification quickstart: Automatic design, optimization & constructability
1. Select feature `012-auto-design` with `python scripts/select_feature.py 012-auto-design` from repository root; verify dependencies (F006, F009, F010, F011).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - Check Design does not silently resize a locked member.
   - A section change that modifies stiffness or self-weight triggers dependent checks.
   - A nominally passing connector that cannot fit is rejected.
   - An infeasible low-cost candidate cannot outrank a feasible one or be reported PASS.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
