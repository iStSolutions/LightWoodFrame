# Operations contract: Web/Desktop workflow & AI copilot
Language-neutral draft. Each operation receives a validated project snapshot, code/data profile and explicit request/options. Returns structured result, object IDs, status, diagnostics, dependencies and provenance; numerical operations include trace and balance evidence. No hidden defaults or AI-generated engineering values.

| Operation | Required behavior | Acceptance |
|---|---|---|
| Workflow UI | Provide project setup, CAD-style 2D/3D editing, properties, loads, analysis, design, optimization, review, drawings and export with stable IDs. | User can select a failed member, inspect calculation trace and navigate to location. |
| Shared engine | Expose same versioned engine and results across web and desktop; choose an ADR-approved client strategy, background jobs, progress, cancellation and recovery. | Identical inputs and data version produce identical deterministic results in both clients. |
| AI copilot | Explain verified calculations, suggest changes and review missing inputs with source links; route modifications through user-confirmed model commands. | AI cannot mutate approved results, invent capacities or mark an unchecked design PASS. |
| Security and accessibility | Keep project files local or authorized storage; explicit consent for external AI/network transfer, no secret logging; keyboard navigation, accessible status and error handling. | A project can use deterministic design with AI disabled; sensitive files are not sent by default. |

Invalid inputs: return diagnostic with affected object and required action; no fabricated output. Cancellation/stale revision: do not publish previous result as current. Implementation must record exact types and method/source constraints in accepted design; this is not an executable API contract yet.
