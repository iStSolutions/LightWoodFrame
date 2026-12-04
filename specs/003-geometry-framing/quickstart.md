# Verification quickstart: Parametric geometry & automatic framing
1. Select feature `003-geometry-framing` with `python scripts/select_feature.py 003-geometry-framing` from repository root; verify dependencies (F001, F002).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - An invalid self-intersecting polygon or opening outside its wall is rejected.
   - An opening generates header/support candidates without deleting adjacent bearing members.
   - An offset bearing wall without transfer support is blocked; no fabricated support is inserted.
   - Editing joist direction regenerates only affected framing and invalidates its loads and drawings.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
