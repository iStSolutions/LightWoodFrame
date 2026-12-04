# Verification quickstart: Structural analysis & load combinations
1. Select feature `005-analysis-combinations` with `python scripts/select_feature.py 005-analysis-combinations` from repository root; verify dependencies (F004, F002).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - The engine prevents double application of ASD wind scaling and preserves concurrent action sets.
   - A uniform simply supported beam reproduces wL/2, wL²/8 and 5wL⁴/(384EI).
   - A mechanism yields UNSUPPORTED or FAIL with a diagnostic, not artificial stiffness or a fabricated solution.
   - A combined axial+bending check reads one governing combination, not independently maximized incompatible forces.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
