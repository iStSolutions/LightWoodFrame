# Verification quickstart: Connection design & continuous uplift
1. Select feature `010-connections-uplift` with `python scripts/select_feature.py 010-connections-uplift` from repository root; verify dependencies (F006, F009).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - Changing the orientation of a hanger changes the relevant demand direction.
   - Insufficient end distance blocks a connection even with nominal capacity above demand.
   - A product with undocumented combined-load rule cannot claim a combined-load PASS.
   - Every tension link in a known path has its demand, capacity and installation record.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
