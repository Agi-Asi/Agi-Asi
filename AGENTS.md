# AGENTS.md

This file provides guidance to AI coding agents working on the `skills` CLI codebase.

## Project Overview

`skills` is the CLI for the open agent skills ecosystem.

## Commands

| Command                       | Description                                         |
| ----------------------------- | --------------------------------------------------- |
| `skills`                      | Show banner with available commands                 |
| `skills add <pkg>`            | Install skills from git repos, URLs, or local paths |
| `skills use <pkg>@<skill>`    | Use one skill without installing                    |
| `skills remove [skills...]`   | Remove installed skills (aliases: `rm`, `r`)        |
| `skills find [query]`         | Search the skills.sh catalog                        |
| `skills experimental_install` | Restore skills from skills-lock.json                |
| `skills experimental_sync`    | Sync skills from node_modules into agent dirs       |
| `skills list`                 | List installed skills (alias: `ls`)                 |
| `skills update [skills...]`   | Update skills to latest versions (aliases: `check`, `upgrade`) |
| `skills init [name]`          | Create a new SKILL.md template                      |

Aliases: `skills a`, `skills i`, and `skills install` all run `add` (they require a source). Restore from the lock file with `skills experimental_install`. `skills ls` works for `list`. `skills check` is an alias of `update`. Value flags accept both `--flag value` and `--flag=value` (for example `--skill=name`).

## Architecture

```
src/
├── cli.ts            # Main entry point and command routing
├── cli-flags.ts      # Shared --flag and --flag=value option parsing
├── add.ts            # Core add command logic
├── use.ts            # Use command - generate a skill prompt or launch an agent
├── find.ts           # Find/search command
├── list.ts           # List installed skills command
├── remove.ts         # Remove command implementation
├── update.ts         # Update/check command
├── agents.ts         # Agent definitions and detection
├── installer.ts      # Skill installation logic (symlink/copy) + listInstalledSkills
├── skills.ts         # Skill discovery and parsing
├── skill-lock.ts     # Global lock file management (~/.agents/.skill-lock.json)
├── local-lock.ts     # Local lock file management (skills-lock.json, checked in)
├── sync.ts           # experimental_sync - crawl node_modules for skills
├── source-parser.ts  # Parse git URLs, GitHub shorthand, local paths
├── git.ts            # Git clone operations
├── blob.ts           # GitHub tree/blob fast install
├── providers/        # Remote skill providers (well-known, HuggingFace, Mintlify)
└── prompts/          # Interactive prompt helpers

tests/                # Integration and regression tests (mirrors src/*.test.ts)
```

Co-located `*.test.ts` files live next to the modules they cover under `src/`. Broader installer, discovery, and lock-file cases live under `tests/`.

## Update Checking System

### How `skills check` and `skills update` Work

1. Read `~/.agents/.skill-lock.json` for installed skills
2. Filter to GitHub-backed skills that have both `skillFolderHash` and `skillPath`
3. For each skill, call `fetchSkillFolderHash(source, skillPath, token)`. Tree requests start anonymously, then use an explicit `GITHUB_TOKEN`/`GH_TOKEN`, then `gh api` without exporting the GitHub CLI credential.
4. `fetchSkillFolderHash` calls the GitHub Trees API (`/git/trees/<branch>?recursive=1` for `main`, then `master` fallback); update checks fall back to an authenticated Git clone when API access is unavailable.
5. Compare latest folder tree SHA with lock file `skillFolderHash`; mismatch means update available
6. `skills update` reinstalls changed skills by invoking the current CLI entrypoint directly (`node <repo>/bin/cli.mjs add <source-tree-url> -g -y`) to avoid nested npm exec/npx behavior

### Lock File Compatibility

The lock file format is v3. Key field: `skillFolderHash` (GitHub tree SHA for the skill folder).

If reading an older lock file version, it's wiped. Users must reinstall skills to populate the new format.

## Key Integration Points

| Feature                    | Implementation                                                |
| -------------------------- | ------------------------------------------------------------- |
| `skills add`               | `src/add.ts` - full implementation                            |
| `skills experimental_sync` | `src/sync.ts` - crawl node_modules                            |
| `skills check`             | `src/cli.ts` + `fetchSkillFolderHash` in `src/skill-lock.ts`  |
| `skills update`            | `src/update.ts` hash compare + reinstall via `skills add`     |

## Development

```bash
# Install dependencies
pnpm install

# Build
pnpm build

# Test locally
pnpm dev add vercel-labs/agent-skills --list
pnpm dev experimental_sync
pnpm dev check
pnpm dev update
pnpm dev init my-skill

# Run all tests
pnpm test

# Run specific test file(s)
pnpm test tests/sanitize-name.test.ts
pnpm test tests/skill-matching.test.ts tests/source-parser.test.ts

# Type check
pnpm type-check

# Format code
pnpm format

# Check formatting
pnpm format:check

# Validate and sync agent metadata/docs
pnpm run -C scripts validate-agents.ts
pnpm run -C scripts sync-agents.ts
```

## Code Style

This project uses Prettier for code formatting. **Always run `pnpm format` before committing changes** to ensure consistent formatting.

```bash
# Format all files
pnpm format

# Check formatting without fixing
pnpm format:check
```

CI will fail if code is not properly formatted.

## Publishing

```bash
# 1. Bump version in package.json
# 2. Build
pnpm build
# 3. Publish
npm publish
```

## Adding a New Agent

1. Add the agent definition to `src/agents.ts`
2. Run `pnpm run -C scripts validate-agents.ts` to validate
3. Run `pnpm run -C scripts sync-agents.ts` to update README.md and package keywords
