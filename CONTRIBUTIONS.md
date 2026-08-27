# Contributions

This repository is a working clone of [vercel-labs/skills](https://github.com/vercel-labs/skills) at v1.5.23, plus the following independent, test-covered fixes.

These would each be a separate upstream PR. The GitHub App in this environment cannot fork `vercel-labs/skills`, so they ship together here.

## 1. Honor `--flag=value` CLI forms

Fixes [vercel-labs/skills#2039](https://github.com/vercel-labs/skills/issues/2039).

`skills add repo --skill=name` previously dropped the token (it only matched `--skill` exactly) and installed every skill. The same gap existed for `--agent`, `--subagent`, `--metadata`, `use`, `remove`, `list`, and `experimental_sync`.

Shared parser: `src/cli-flags.ts`.

## 2. Reject unknown flags

Fixes the class of [vercel-labs/skills#1393](https://github.com/vercel-labs/skills/issues/1393).

`skills update --dry-run -g` used to update global skills. `skills add --dry-run` used to ignore the flag. Unknown options now error with a non-zero exit.

## 3. Stop creating stray `agent/skills/` on project update

Fixes [vercel-labs/skills#2058](https://github.com/vercel-labs/skills/issues/2058).

On a bare `$HOME` (CI), `skills add -y` with no detected agents targeted every agent, including Eve, which materializes `agent/skills/` copies. Bare `-y` now installs to universal agents (or global-capable agents with `-g`). `--all` / `--agent '*'` still mean every agent. Project `update` also pins reinstalls with `--agent universal`.

## 4. Skip agents that cannot install globally

Fixes [vercel-labs/skills#1424](https://github.com/vercel-labs/skills/issues/1424).

`skills add --global --all` aborted on PromptScript (`globalSkillsDir` is undefined). Those agents are now skipped instead of failing the whole install.

## 5. AGENTS.md accuracy

`skills i` / `skills install` are `add` aliases, not lock restore. `skills check` is an alias of `update`. Architecture listing matches the current tree. Value flags document `--flag=value`.
