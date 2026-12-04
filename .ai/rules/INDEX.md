# Scoped rule routing

Always read `00-core.md` and constitution for engineering tasks. Load `coding.md` for implementation, `unit-tests.md` for unit tests, `integration-tests.md` for integration tests, `verification.md` for numerical evidence and `release.md` for delivery as relevant. Do not load every rule.

| Rule file | Scope |
|---|---|
| `00-core.md` | All engineering tasks |
| `modeling.md` | src/Core, src/Modeling |
| `codes-data.md` | src/Codes, material/product data |
| `gravity.md` | src/Loads/Gravity |
| `analysis.md` | src/Analysis |
| `wood.md` | src/Design/Wood |
| `wind.md` | src/Loads/Wind |
| `seismic.md` | src/Loads/Seismic |
| `lateral.md` | src/Design/Lateral |
| `connections.md` | src/Design/Connections |
| `foundation.md` | src/Design/Foundation |
| `optimization.md` | src/Optimization |
| `outputs.md` | src/Reports, src/Drawings |
| `app.md` | src/App, UI clients |
| `verification.md` | tests/Benchmarks, tests/Regression |
| `coding.md` | All source |
| `unit-tests.md` | tests/Unit |
| `integration-tests.md` | tests/Integration, tests/E2E |
| `release.md` | Git, docs, CI |

For a feature, its plan names the principal rule. Read adjacent rules when interfaces change. If instructions conflict, stop the affected work and record issue. Update rules only when justified by verified project behavior or approved requirements.

- commercial-licensing.md: all dependency, asset, source and release changes.
