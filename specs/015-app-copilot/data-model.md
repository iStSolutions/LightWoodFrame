# Data model: Web/Desktop workflow & AI copilot
Status: draft. Extend canonical contracts in `../../docs/DATA-CONTRACTS.md`; maintain persistent IDs and snapshot references.

| Operation / record | Inputs and output responsibilities |
|---|---|
| Workflow UI | Provide project setup, CAD-style 2D/3D editing, properties, loads, analysis, design, optimization, review, drawings and export with stable IDs. |
| Shared engine | Expose same versioned engine and results across web and desktop; choose an ADR-approved client strategy, background jobs, progress, cancellation and recovery. |
| AI copilot | Explain verified calculations, suggest changes and review missing inputs with source links; route modifications through user-confirmed model commands. |
| Security and accessibility | Keep project files local or authorized storage; explicit consent for external AI/network transfer, no secret logging; keyboard navigation, accessible status and error handling. |

All records carry project/revision, code/data source and units as applicable. No numerical defaults for missing engineering input. Derived records are immutable by snapshot. Validate links, geometry and dependency invalidation. Confirm exact types/cardinality and migration before implementation. Result contract uses explicit status, diagnostic IDs and trace evidence.
