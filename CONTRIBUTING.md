# Contributing

Thank you for contributing to this `skills` CLI clone of
[vercel-labs/skills](https://github.com/vercel-labs/skills).

Please read [AGENTS.md](./AGENTS.md) for architecture and command details.

## Requirements

- Node.js **22.20** or newer
- [pnpm](https://pnpm.io/) **10.17.1** (`packageManager` in `package.json`)

```bash
corepack enable
corepack prepare pnpm@10.17.1 --activate
pnpm install
```

## Development

```bash
pnpm dev add vercel-labs/agent-skills --list
pnpm test
pnpm type-check
pnpm format
pnpm format:check
pnpm build
```

## Before you open a pull request

Target **`main`**. Keep the change focused. Run the full local CI gate:

```bash
pnpm run ci:check
```

That runs, in order:

1. `pnpm format:check` — Prettier must be clean (`src/**/*.ts`, `scripts/**/*.ts`)
2. `pnpm type-check` — `tsc --noEmit`
3. `pnpm test --run` — Vitest, non-watch

Husky + lint-staged format staged TypeScript on commit. If you skip hooks, run
`pnpm format` yourself. CI-equivalent checks fail on unformatted code.

### Pull request checklist

- [ ] `pnpm run ci:check` passes locally
- [ ] Tests cover the bug or feature
- [ ] Public flags still accept both `--flag value` and `--flag=value`
- [ ] Unknown flags error instead of being ignored
- [ ] `AGENTS.md` is updated if commands or layout change
- [ ] Commits include a `Signed-off-by:` trailer (DCO)

## Adding an agent

1. Add the definition to `src/agents.ts`
2. `node scripts/validate-agents.ts`
3. `pnpm exec node scripts/sync-agents.ts` (updates README keywords)

## Code style

Prettier config is in `.prettierrc` (semicolons, single quotes, trailing commas,
print width 100). Do not mix unrelated refactors into a behavior change.

## License

Contributions are under the [MIT License](./LICENSE).
