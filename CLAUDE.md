# Claude Code — LightWoodFrame

@AGENTS.md

Use `docs/ROADMAP.md` and active feature to choose work. Do not expand scope without an approved spec. Follow `.ai/rules/INDEX.md` for file-specific rules; do not import all rules into this global context.

Delegate where useful: `engineering-spec` for code/data provenance and applicability; `calculation-developer` for deterministic implementation; `geometry-loadpath` for model/solver; `independent-verifier` for separate numerical checks; `qa-release` for regression and release evidence; `drawing-review` for report/drawing coordination. Reviewers do not approve their own implementation and cannot grant professional engineering approval. Use subagents sequentially where they share files; avoid simultaneous edits to feature state.

If installed, official Spec Kit skills use `/speckit-*`. The supplied project documents can be used without those skills. First read `HANDOFF_TO_CLAUDE.md`; run the documentation validator before beginning. No real project data may be transmitted to external services without authorization.
