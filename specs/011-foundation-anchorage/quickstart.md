# Verification quickstart: Foundation & concrete anchorage
1. Select feature `011-foundation-anchorage` with `python scripts/select_feature.py 011-foundation-anchorage` from repository root; verify dependencies (F010, F005).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - Unconfirmed soil parameters are flagged and prevent final engineering release.
   - A footing with excessive eccentricity is evaluated for contact/uplift, not full-contact pressure automatically.
   - A short edge distance is considered in concrete breakout rather than ignored.
   - No slab-on-grade is assumed to resist holdown uplift without a verified load path.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
