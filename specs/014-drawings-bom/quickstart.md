# Verification quickstart: Structural drawings, details & quantity takeoff
1. Select feature `014-drawings-bom` with `python scripts/select_feature.py 014-drawings-bom` from repository root; verify dependencies (F013, F003).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - A two-story model yields floor framing plans per level and links each designed member to its drawing label.
   - Critical notes and dimensions are legible at intended print scale; labels do not silently hide members.
   - A changed beam size appears consistently in model, report, schedule and next drawing revision.
   - No duplicates are counted for members repeated across views; unpriced items remain unknown.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
