# ADR-001 — Shared engineering engine and clients
Status: PROPOSED; owner approval pending.

Context: Windows engineering workflow and browser access; identical results across clients, durable offline project files and potential CAD/PDF/DXF integrations.

Proposal: C#/.NET shared engineering core; ASP.NET Core for web adapter; WPF desktop candidate; choose browser rendering and geometry/CAD libraries based on evaluated licensing and performance. Alternative: Rust core with WASM/native bindings (more integration effort; potential performance benefit); TypeScript-only core (simpler browser deployment, evaluate numerical tooling). Decide after a small reproducible unit/geometry prototype and dependency-license assessment. Do not commit a production stack without recording owner decision. Keep language-independent domain contracts.

Acceptance: documented comparison, verified dependencies/versions/license, both-client deployment story, deterministic numerical validation strategy, migration approach and owner decision. Record date, owner/reviewer and final choice here.
