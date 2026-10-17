# Kilo Execution Workspace — Finora (2026-10-17)

> **Authoritative orchestrator**: Claude (this session).
> **Executor**: Kilo.
> **Source of truth**: this README + `STATUS.md` + individual task files in `tasks/`.

## Layout

```
.claude/work/tasks/kilo-tasks/
├── README.md           ← this file (orientation, status legend)
├── STATUS.md           ← live status of all tasks (Kilo updates after each task)
├── tasks/              ← one .md file per task; ID is the filename
│   ├── FIN-001.md
│   ├── FIN-002.md
│   └── ...
├── evidence/           ← per-task evidence (logs, screenshots, transcripts)
└── ARCHIVE/            ← superseded task files
```

## Task ID convention

`FIN-NNN` (no domain prefix; concise). Old `FIN-{DOMAIN}-{NNN}` IDs are folded into FIN-NNN for execution simplicity.

| Old ID | New ID | Reason |
|---|---|---|
| FIN-AUDIT-001 | FIN-001 | refresh gap matrix |
| FIN-INTERACT-001 | FIN-002 | 17 console.log |
| FIN-INTERACT-002 | FIN-003 | 41 alerts |
| FIN-I18N-001 | FIN-004 | 205+ hardcoded strings |
| FIN-LAYOUT-001 | FIN-005 | ECharts migration |
| FIN-DATA-001 | FIN-006 | mock centralization |
| FIN-TEST-001 | FIN-007 | 8 high-risk test files |
| FIN-ARCH-001 | FIN-008 | setLang lint rule |
| FIN-NAV-001/002/003/004 | FIN-009 | 4 nav decisions |
| FIN-LAYOUT-002 | FIN-010 | aria-label pass |
| FIN-LAYOUT-003 | FIN-011 | null/ dirs |
| FIN-I18N-003 | FIN-012 | parity script |
| FIN-FKB-001 | FIN-013 | FKB DataSourceClass badges on CFN-101 |
| FIN-FKB-002 | FIN-014 | Metrics Explorer (read-only) |
| FIN-FKB-003 | FIN-015 | Formula Explorer (read-only) |
| FIN-FKB-004 | FIN-016 | WACC live recompute on CFN-101 |
| FIN-FKB-005 | FIN-017 | Country/Industry Reference Browser (CRP, β_U) |
| FIN-LAYOUT-004 | FIN-018 | Action Toolbar / Filter / Table standard for SEC/ORD/APA |
| FIN-LAYOUT-005 | FIN-019 | Checkbox + bulk actions on ORD-001 |

## Status legend (used in STATUS.md)

- `TODO` — not started
- `IN_PROGRESS` — Kilo actively working
- `BLOCKED` — Kilo hit a blocker; Claude must resolve
- `FIXED_NOT_E2E_VERIFIED` — code change applied; unit/type-check pass; runtime not yet confirmed
- `VERIFIED` — code change + runtime / evidence confirms behavior
- `REJECTED` — fix applied but acceptance criteria not met; needs rework
- `DEFERRED` — explicit scope deferral, not a failure

## Rule of execution

1. **Kilo only reads its assigned task file** plus the files explicitly listed in
   the "Inputs" section. Do not scan the repository.
2. **Kilo writes evidence to `evidence/FIN-NNN-*.md`** (log + summary) when done.
3. **Kilo updates `STATUS.md`** with the new status and a 1-line summary.
4. **Kilo stops on any blocker** and escalates per task's "Escalation" rule.
5. **Multiple Kilo tasks may run in parallel ONLY if their "Files modified" do
   not overlap**. The STATUS.md tracks the running task set.
6. **Claude reviews evidence per task** before marking `VERIFIED`. The review
   is a 1-3 line check against acceptance criteria; not a full re-audit.
