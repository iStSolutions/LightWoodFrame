# Verification quickstart: Wind MWFRS & components and cladding
1. Select feature `007-wind` with `python scripts/select_feature.py 007-wind` from repository root; verify dependencies (F003, F005, F002).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - Missing exposure or enclosure blocks final design; changing site invalidates wind results.
   - Both internal pressure signs and required wind orientations are retained with unique IDs and no double Kd or 0.6W.
   - Corner and field components receive appropriate distinct zone records; out-of-scope roof geometry is blocked.
   - Force and moment totals agree with independent surface integration; uplift remains a signed reaction.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
