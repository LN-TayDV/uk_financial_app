# `.claude/archive/` — Reference only, NOT source of truth

> **This directory is historical record and reference data. Do not load
> by default.** Per `.claude/governance/fn-router.md` §6, the rule is:
> "Trước khi mở file thứ 2: file này có materially ảnh hưởng task
> không? → không thì **STOP**."

## Contents

```
archive/
├── README.md                    this file
├── history/                     13 historical records from prior consolidations
│   ├── CLAUDE.md                2026-09-25 — top-level agent notes (historical)
│   ├── CLAUDE_RULE_SKILL_REGISTRY.md   2026-09-25 — skill registry (historical)
│   ├── CONSOLIDATION.md         2026-09-25 — Round 1 consolidation record
│   ├── DESIGN_CLEANUP_MAP.md    2026-09-26 — design cleanup
│   ├── MAP.md                   2026-09-25 — skill migration map
│   ├── PHASE_D_*.{md,csv}       2026-09-26 — Phase D integrity audit (before/after)
│   └── RUNTIME_CONTEXT_AUDIT.md 2026-09-25 — runtime context audit
├── docs/                        29 MiB — reference corpus
│   ├── architecture/            1 file — UK_SCREEN_SYSTEM.md
│   ├── ddd/                     3.9 MiB — DDD reference book + framework
│   ├── excel/                   1.7 MiB — Damodaran analysis reports + extractors
│   │   ├── extracted/           per-workbook JSON snapshots (v1)
│   │   ├── extracted_v2/        per-workbook JSON snapshots (v2)
│   │   ├── damodaran/           37 Damodaran workbooks
│   │   └── cbm/                 CBM workbook JSON snapshots
│   ├── policy/                  152 KiB — policy registry + TT 91/2014
│   └── ui-excel/                1.4 MiB — CBM source + Damodaran Excel catalog
└── skills-superseded/           skills retired in operating-system migration
    └── step-5/                  2026-10-14 — duplicate of uk-code
```

## What is NOT here anymore

The `archive/docs/ui-reference/` directory was moved to
`.claude/knowledge/references/ui/old/` in the 2026-10-14 operating-system
migration. The `archive/CONSOLIDATION.md` referenced deleted files
(`uk-design/RULES.md`, `uk-design/MAP.md`, `archive/fn-sceen/`) and was
the source of the misleading "see fn-sceen/MASTER.md" pointer in the
old `archive/README.md`. Both are corrected here.
