# Architecture proposal — ADR-001 pending

**Suggested stack:** C#/.NET 10 LTS class libraries for deterministic engineering, ASP.NET Core API and a browser UI (Blazor/TypeScript choice in ADR), Windows WPF desktop client or shared web host as appropriate. Python standard library for spec checks and independent numerical verification (Python never the production source of truth unless ADR explicitly changes strategy). Select CAD/3D, PDF, DXF and FEM dependencies only after capability/license validation. Use local project files first; optional service/storage later. No cloud service required for the calculation engine. AI optional.

## Proposed repo layout
`src/Core`, `src/Codes`, `src/Modeling`, `src/Loads`, `src/Analysis`, `src/Design`, `src/Optimization`, `src/Reports`, `src/Drawings`, `src/App`, `src/Validation`, `tests/Unit`, `tests/Integration`, `tests/Benchmarks`, `tests/Regression`, `tests/E2E`. Each feature plan lists suggested paths; ADR can refine names before code creation. Core must not reference UI. Calculation libraries take immutable input snapshots and return results/diagnostics, never network requests, hidden state or UI callbacks. Data providers resolved before calculation. External API, storage, CAD and AI through adapters. Use deterministic ordering and invariant serialization. No database until justified.

## Application layers
UI -> use cases -> domain/model -> loads/analysis/design -> results/validation -> output adapters. Dependencies flow toward core. Web and desktop use same source, code profile and data. Asynchronous UI jobs support cancellation, progress, stale result rejection, structured diagnostics and recovery. File schema migration with backups. Unit-safe math, no rounded intermediate values except where standard requires.

## Quality and release
CI: documentation check now; actual build/unit/integration/benchmark/regression workflows added in F001 and expanded per feature. CI cannot substitute for independent technical review. Store release manifest with commit, schema, solver and material-data versions, tests/evidence and limits. No credentials in repository. Keep customer/benchmark restricted files outside public Git history. Choose private repository initially.

## Owner-selected modeling direction
See ADR-002-MODELING.md. Timberframe Studio is the reference for framing organization; React/Three.js/That Open for shared editor. The preview DTO is temporary and never authoritative for engineering. WebView2 desktop host follows later.
