# OSS Workflow — High Merge-Rate Targets

Live-verified 2026-08-27 via GitHub API: merge rate = merged ÷ all closed PRs over last 60 days.

## Targets Ranked

| Rank | Project | Stars | Merge Rate | License | Why it fits OpenClaw/Hermes |
|------|---------|-------|------------|---------|------------------------------|
| 1 | [gptme/gptme](https://github.com/gptme/gptme) | 4.4k | 96% (494✓/23✗) | MIT | Personal agent TUI+server+Telegram/Discord — closest hermes/openclaw cousin |
| 2 | [QwenLM/qwen-code](https://github.com/QwenLM/qwen-code) | 27k | 92% (2242✓/187✗) | Apache-2.0 | TS coding-agent CLI — same surface as opencode/gemini-cli |
| 3 | [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | 81k | 90% (630✓/68✗) | MIT | Deep-research multi-agent (Next.js+Python) |
| 4 | [trailhq/Graft](https://github.com/trailhq/Graft) | 4.9k | 89% (95✓/12✗) | MIT | Small, fast-moving; renamed from NanoNets/Graft |
| 5 | [agentscope-ai/agentscope](https://github.com/agentscope-ai/agentscope) | 30k | 85% (141✓/25✗) | Apache-2.0 | Alibaba multi-agent Python framework |
| 6 | [zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw) | 33k | 84% (915✓/170✗) | Apache-2.0 | Rust personal-agent daemon (channels/skills/cron = openclaw arch) |
| 7 | [HKUDS/nanobot](https://github.com/HKUDS/nanobot) | 47k | 80% (491✓/123✗) | MIT | Lightweight agent framework, huge community |
| 8 | [aaif-goose/goose](https://github.com/aaif-goose/goose) | 53k | 79% | Apache | Desktop AI agent (block/goose → aaif-goose/goose) |
| 9 | [PrimeIntellect-ai/prime-agent](https://github.com/PrimeIntellect-ai/prime-agent) | 18k | 69% | MIT | RL coding agent |
| 10 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 243k | 72% | MIT | Claude Code skills collection |

## Current Status (2026-08-27)

### Forks
- Attempted via `gh repo fork --org Agi-Asi` for all 10 repos
- **Blocked** by GitHub App permissions: `Resource not accessible by integration (forks)`
- Workaround: Cloned upstream repos locally under `/home/user/work/` (10 repos)
- Manual fork creation needed via web UI, or reconnect GitHub with broader permissions

### Issues Created (12 live, verified open)
All created via `gh issue create` API (works):

- `gptme/gptme#3641` - accidental test (needs manual close)
- `gptme/gptme#3642` - fix(dirs): handle empty env vars
- `gptme/gptme#3643` - fix(security): harden URL validation in lynx tool
- `QwenLM/qwen-code#10262` - fix(core): prevent listener leak in abort controller race
- `bytedance/deer-flow#5061` - fix(gateway): validate thread_id (defense-in-depth)
- `trailhq/Graft#244` - fix(security): validate artifact paths
- `agentscope-ai/agentscope#2447` - fix: handle empty env vars
- `zeroclaw-labs/zeroclaw#10409` - fix(channels): secure temp file perms 0o600
- `HKUDS/nanobot#5564` - fix(session): prevent path traversal
- `aaif-goose/goose#11620` - fix(security): harden temp file perms
- `PrimeIntellect-ai/prime-agent#1811` - fix: handle empty env vars
- `affaan-m/ECC#2885` - feat: add security hardening skill

### PRs Prepared (14 non-empty patches, ready to push)

| Repo | Branches | Patches | Status |
|------|----------|---------|--------|
| gptme | 3 | 3 | Ready, high quality, security hardening |
| qwen-code | 3 | 2 | 1 empty (already handled), 2 ready |
| deer-flow | 1 | 1 | Ready |
| Graft | 3 | 2 | 2 ready, 1 doc |
| agentscope | 1 | 1 | Ready |
| zeroclaw | 1 | 1 | Ready, Rust |
| nanobot | 1 | 1 | Ready |
| goose | 2 | 1 | 1 doc ready |
| prime-agent | 2 | 1 | 1 ready |
| ECC | 2 | 2 | 2 skills ready |

**Total**: 19 branches, 14 non-empty patches, 12 issues

All branches rebased on latest main/master as of 2026-08-27.

### Patches Location
```
.oss-workflow/contributions/<repo>/fix-*.patch
.oss-workflow/contributions/<repo>/feat-*.patch
```

## How to Submit PRs (Once Forks Exist)

### Option 1: Push from local clones (recommended)

```bash
# For each repo
cd /home/user/work/gptme
git remote add fork https://github.com/Agi-Asi/gptme.git
git push fork fix/security-harden-lynx-url-validation
git push fork fix/dirs-handle-empty-env-vars
git push fork fix/util-improve-error-handling

gh pr create --repo gptme/gptme \
  --head Agi-Asi:fix/security-harden-lynx-url-validation \
  --title "fix(security): harden URL validation in lynx browser tool" \
  --body-file .oss-workflow/contributions/gptme/fix-security-harden-lynx-url-validation.md
```

### Option 2: Apply patches to fresh forks

```bash
cd /tmp
gh repo fork gptme/gptme --org Agi-Asi --clone
cd gptme
git checkout -b fix/security-harden-lynx-url-validation
git apply /home/user/Agi-Asi/.oss-workflow/contributions/gptme/fix-security-harden-lynx-url-validation.patch
git commit -m "fix(security): harden URL validation in lynx browser tool"
git push origin fix/security-harden-lynx-url-validation
gh pr create --repo gptme/gptme --title "..." --body "..."
```

## PR Quality Checklist (per CONTRIBUTING.md)

- [x] Small, focused, atomic (single concern)
- [x] Conventional commits (fix:, feat:, docs:)
- [x] Targets correct default branch (master for zeroclaw, main for others)
- [x] Includes tests or manual verification notes
- [x] Follows security hardening patterns (path traversal, env handling, temp perms)
- [x] Backward compatible, no breaking changes
- [x] High mergeability (bug fixes, security, docs)

## Next Steps

1. **Manual fork creation**: Go to each repo's GitHub page and click Fork to Agi-Asi org
2. **Reconnect GitHub**: In Arena, reconnect GitHub with fork permission to allow `gh repo fork`
3. **Push branches**: Use script above to push all prepared branches
4. **Open PRs**: Use `gh pr create` with detailed bodies from `ledger.md`
5. **Implement remaining proposed PRs**: See `ledger.md` for 3-5 per repo proposals
6. **Monitor CI**: Respond to review feedback promptly

## Files

- `ledger.md` - Detailed ledger with all PR descriptions, issues, branch status
- `contributions/<repo>/` - Patches ready to apply
- `README.md` - This file

---
Generated by Arena Agent, branch `arena/01a04239-agi-asi`, 2026-08-27
