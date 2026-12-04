# Official GitHub Spec Kit setup for Claude Code

This starter uses the official artifact convention but does not vendor upstream CLI, templates, scripts or skills. The package can be read by Claude without installation. Official docs checked 2026-12-04: https://github.github.io/spec-kit/quickstart.html and https://github.github.io/spec-kit/integrations/claude.html. Upstream commands may evolve; pin and record the approved version in the target repository.

## Install on a machine with network access
Install Git, uv, Claude Code. Make a reviewable commit/backup of this starter first. From the extracted repository root, run:

```sh
uv tool install specify-cli
specify init --here --force --integration claude
```

`--force` can overwrite managed files: review `git diff` immediately; preserve the authored constitution, feature specs/plans/tasks, feature state, custom AGENTS/CLAUDE and `.claude/agents` rules, restoring only unintended changes from the baseline commit. Do not overwrite official generated skill files with project-authored substitutes. Record `specify --version` or the CLI version command supported by installed release. Check official docs if syntax differs. No initialization was executed here because GitHub network access was unavailable.

## Work by feature
The starter includes authored feature artifacts and an active pointer `.specify/feature.json`. Set it with `python scripts/select_feature.py 001-core-model` (or edit JSON). In the installed Claude Code chat, not terminal, use `/speckit-clarify`, `/speckit-plan`, `/speckit-checklist`, `/speckit-tasks`, `/speckit-analyze`, `/speckit-implement`, `/speckit-converge` as available. Since spec/plan/tasks are already authored, review them first; do not run `/speckit-specify` over them blindly. Use it for a new subfeature when needed. Use `/speckit-constitution` for reviewed amendments only. Keep generated changes under review; never mark unchecked reviewer gates complete automatically. `SPECIFY_FEATURE_DIRECTORY` can override feature state for parallel isolated worktrees. Switching branches alone may not switch feature state.

## Git CLI alternative (optional)
```sh
git init -b main
git add .
git commit -m "docs: initialize LightWoodFrame engineering Spec Kit"
git remote add origin <your-private-repository-url>
git push -u origin main
```
Replace the placeholder with your actual private repository URL. GitHub Desktop can do this without terminal. Do not run force-push. No GitHub repository is assumed or created by this package.
