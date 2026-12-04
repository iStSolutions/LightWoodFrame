# Verification quickstart: Wood member design
1. Select feature `006-wood-members` with `python scripts/select_feature.py 006-wood-members` from repository root; verify dependencies (F005, F002).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - A rectangular solid section matches independent area, I and S calculations; unsupported composite action is blocked.
   - A short high-reaction member can fail bearing even when bending passes.
   - An unbraced slender stud is evaluated with actual effective length and cannot borrow bracing from visual geometry.
   - Missing manufacturer hole charts or truss design data remain REVIEW REQUIRED or UNSUPPORTED, not extrapolated.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
