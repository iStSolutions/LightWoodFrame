# Verification quickstart: Proprietary engineered wood and truss integration
1. Select feature `020-proprietary-products-trusses` with `python scripts/select_feature.py 020-proprietary-products-trusses` from repository root; verify dependencies (F016).
2. Review spec, plan, source eligibility and checklist; obtain necessary data/approval. Implement tests before numerical logic.
3. Execute these independent scenarios after implementation:
   - Two products of equal nominal size but different capacity are not treated as interchangeable.
   - An unverified I-joist web hole produces REVIEW REQUIRED, not a generic solid-wood check.
   - Missing truss reaction cases block downstream design; no metal-plate capacity is invented.
   - Replacing an engineered beam product changes applicable capacity and triggers recalculation.
4. Run build, feature tests and affected regression tests using approved toolchain. Save actual commands, outputs and tolerances in feature evidence folder. Run documentation validator.
5. Review and update status only after evidence. No current executable engineering feature exists.
