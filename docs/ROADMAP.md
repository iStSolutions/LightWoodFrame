# Spec of specs — implementation roadmap

All features PLANNED; initial acceptance one/two-story regular wood-frame. Each slice has independent spec, plan, tasks and review checklist. Follow dependencies, not a monolithic implementation. F008 and F007 may proceed in separate worktrees after F005/F002, but shared changes require coordination.

| Feature | Depends on | Scope | Status |
|---|---|---|---|
| [F001 — Core building model, units & persistence](../specs/001-core-model/spec.md) | None | Create, edit, save, reopen and inspect a parametric wood-frame project without losing engineering identity. | PLANNED |
| [F002 — Code profiles, materials & product data](../specs/002-codes-materials/spec.md) | F001 | Select a locally applicable code profile and use only verified design values and product records. | PLANNED |
| [F003 — Parametric geometry & automatic framing](../specs/003-geometry-framing/spec.md) | F001, F002 | Generate an editable structural framing model from architectural geometry for supported residential configurations. | PLANNED |
| [F004 — Gravity loads & load-path graph](../specs/004-gravity-load-path/spec.md) | F003 | Generate gravity loads and trace reactions continuously through roof, floor, wall, beam, post and foundation. | PLANNED |
| [F005 — Structural analysis & load combinations](../specs/005-analysis-combinations/spec.md) | F004, F002 | Compute reproducible signed internal forces, reactions and displacements under applicable combinations. | PLANNED |
| [F006 — Wood member design](../specs/006-wood-members/spec.md) | F005, F002 | Design or check joists, rafters, beams, headers, studs and posts against all applicable strength and serviceability requirements. | PLANNED |
| [F007 — Wind MWFRS & components and cladding](../specs/007-wind/spec.md) | F003, F005, F002 | Generate code-compliant wind demand for supported low-rise geometry and propagate it to lateral and uplift systems. | PLANNED |
| [F008 — Seismic hazard & lateral actions](../specs/008-seismic/spec.md) | F003, F005, F002 | Determine applicable seismic design method, base shear, vertical distribution and required seismic effects. | PLANNED |
| [F009 — Diaphragms, shear walls, chords & collectors](../specs/009-lateral-system/spec.md) | F005, F007, F008 | Design the lateral force-resisting system with explicit diaphragm assumptions and continuous load transfer. | PLANNED |
| [F010 — Connection design & continuous uplift](../specs/010-connections-uplift/spec.md) | F006, F009 | Design connections using verified wood fastener equations or manufacturer capacities and complete load paths. | PLANNED |
| [F011 — Foundation & concrete anchorage](../specs/011-foundation-anchorage/spec.md) | F010, F005 | Design supported foundation types and anchors from concurrent superstructure reactions and confirmed soil conditions. | PLANNED |
| [F012 — Automatic design, optimization & constructability](../specs/012-auto-design/spec.md) | F006, F009, F010, F011 | Generate, check and optimize design alternatives without overriding engineering constraints or user locks. | PLANNED |
| [F013 — Traceable calculation package & engineering review](../specs/013-reports/spec.md) | F012 | Generate independently auditable calculation reports and review logs from validated model snapshots. | PLANNED |
| [F014 — Structural drawings, details & quantity takeoff](../specs/014-drawings-bom/spec.md) | F013, F003 | Generate coordinated structural drawings and BOM from one validated building snapshot. | PLANNED |
| [F015 — Web/Desktop workflow & AI copilot](../specs/015-app-copilot/spec.md) | F014 | Provide a usable end-to-end engineering workspace with shared deterministic engine and bounded AI assistance. | PLANNED |
| [F016 — Benchmarks, independent verification & release](../specs/016-verification-release/spec.md) | F001, F002, F003, F004, F005, F006, F007, F008, F009, F010, F011, F012, F013, F014, F015 | Demonstrate engineering correctness and safe release readiness for a documented supported scope. | PLANNED |
| [F017 — Garage portals and engineered frame transfer](../specs/017-garage-portal-frame/spec.md) | F016 | Design supported garage opening lateral systems and load transfer without assuming narrow wood piers can carry all demand. | PLANNED |
| [F018 — Decks, stairs and guards](../specs/018-decks-stairs-guards/spec.md) | F016 | Extend the validated core to supported exterior decks, stairs, landings and guard systems. | PLANNED |
| [F019 — Complex roofs and irregular diaphragms](../specs/019-advanced-geometry/spec.md) | F016 | Extend modeling and load distribution to validated nonrectangular, multi-level and irregular configurations. | PLANNED |
| [F020 — Proprietary engineered wood and truss integration](../specs/020-proprietary-products-trusses/spec.md) | F016 | Integrate verified engineered wood products and manufacturer-engineered trusses without assuming generic capacities. | PLANNED |
| [F021 — Expanded scope verification and release](../specs/021-expanded-release/spec.md) | F017, F018, F019, F020 | Verify each expansion feature and publish only the engineering capabilities supported by documented evidence. | PLANNED |

## Expansion backlog (separate specs after initial baseline)
- F017–F021 detail garage portals, decks/stairs/guards, irregular/complex geometry, proprietary products/trusses and expanded release. Additional future scope: higher stories, specialized seismic systems, IFC interoperability and cost/availability integration. Each requires a separate source/applicability gate and feature plan.
- F016 is the first baseline release gate; F021 is the expanded gate. Both verify only actually supported capabilities; never treat backlog items as done.
