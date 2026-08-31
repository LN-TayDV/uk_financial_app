# M1 Merge Report — `.claude` → `.cursor`

**Date:** 2026-08-04  
**Status:** DONE — chờ OK trước M2  
**No screen code · no commit**

## Inventory

| Metric | Count |
|--------|------:|
| `.claude` content files | 2606 |
| `.cursor` content files (pre) | 2632 |
| Only `.claude` | **581** |
| Only `.cursor` | 607 |
| Both | 2025 (1994 identical) |
| Claude newer (diff) | 8 |
| Cursor newer (diff) | 23 |

### Only `.claude` by top dir

- `agents/`: 578 (mostly screen packs missing in cursor)
- `fn-sceen/`: 2 (incl. **09** constitution)
- `UniversalK-UI-Design-Constitution.md`: 1

## Actions

| Action | Result |
|--------|--------|
| Copy only-claude → `.cursor/` | **581** copied |
| Replace cursor with claude-newer | **7** (cursor old → `archive/pre-merge/`) |
| Skip overwrite | `settings.local.json` (1) |
| Flatten `.cursor/.cursor/rules` | moved/archived; **removed** nested `.cursor/.cursor` |
| Flatten/remove `.claude/.cursor` | archived → `archive/pre-merge/_nested_claude_dotcursor` · removed |
| Purge `__MACOSX` / `._*` | 0 found |
| Create `rules/fn-uk-constitution.mdc` | **OK** (P1=09, R1–R4/R6/R8/R11) |
| README vue-ui-components | **09 = P1**; 00 = P2; link UniversalK |
| Path rewrite `.claude/` → `.cursor/` | **38 files · 186 hits** (active only; skip `legacy/`/`archive/`) |
| Active docs still with `.claude/` | **0** |
| `.claude/README.md` stub | DEPRECATED → use `.cursor/` |

### Replaced (claude newer)

- `agents/framework/process/bareme.md`
- `agents/framework/process/standard-fix-process.md`
- `agents/framework/README.md`
- `fn-sceen/vue-ui-components/02-forms-va-buttons.md`
- `fn-sceen/vue-ui-components/07-financial-dashboard-visual-patterns.md`
- `skills/screen-ba/SKILL.md`
- `skills/screen-review/SKILL.md`

### Key SSOT now under `.cursor/`

- `.cursor/UniversalK-UI-Design-Constitution.md`
- `.cursor/fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md`
- `.cursor/agents/framework/quality/ui-research-standard.md`
- `.cursor/rules/fn-uk-constitution.mdc`

## Artifacts

- `.cursor/_tools_merge/m1-inventory.json`
- `.cursor/_tools_merge/m1-merge-report.json`
- `.cursor/_tools_merge/m1-path-rewrite.json`
- `.cursor/archive/pre-merge/` (pre-replace + nested rules)

## Not done (M2+)

- Full CONSOLIDATION “UI Constitution” section polish
- Skills order: read **09 before 00** everywhere (partial via README + mdc)
- Delete entire `.claude/` tree (stub only — wait your OK)
- MASTER WAVE đại tu màn

## Gate

**⛔ DỪNG — hỏi OK trước M2.**
