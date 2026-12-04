# Verification quickstart: Seismic hazard & lateral actions
1. Select feature `008-seismic` with `python scripts/select_feature.py 008-seismic` from repository root; verify dependencies (F003, F005, F002).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - An unknown site class does not silently resolve to an assumed approved value.
   - An out-of-scope irregular structure is REVIEW REQUIRED or UNSUPPORTED.
   - Story forces sum to base shear and mass provenance is traceable.
   - Torsional case requirements are not lost when mapping forces to walls.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
