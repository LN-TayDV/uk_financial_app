---
name: fn-audit
description: >-
  /fn-audit — read-only UI residual report for uk.fn view paths. Lists
  max-width 2400, max-content forms, label end/right, narrow code headers,
  tall metric cards, missing :width. Use for /fn-audit, "chỉ báo cáo",
  fleet scan before fix. Does not edit unless user says fix.
---

# `/fn-audit` — Residual scan (default read-only)

Read `.claude/LAW.md` first. Do not load FINAL-UI-CONSTITUTION / archive 15 mdc / financial-ui constitution 01–13 unless a step names ONE file.

## Trigger

`/fn-audit` · `/fn-audit view/cf` · NL: «chỉ scan», «báo cáo residual»

## Default mode

**Report only.** Do not edit files unless user explicitly says «fix» / «sửa theo audit».

## Scan patterns (ripgrep)

Under `uk.fn/.../view/`:

| Symptom | Pattern |
|---------|---------|
| Wide Main/SET | `:max-width="2400"` |
| Form overflow | `width:\s*max-content` on detail/form |
| Label right | `justify-self:\s*end` + form-row label |
| Long list header | `headerText:\s*vm\.codeLabel` with `width:\s*(1[0-2]\d\|9\d)` |
| Tall KPI | `min-height:\s*(56\|72)px` near metric-card |
| Uncapped text | `nts-text-editor` + `maxLength` ≥ 40 without `:width` |
| Combo no width | `nts-combo-box` in form-row without `:width` (SET) |

## Output

Write `.claude/fn-run/report.md`:

```markdown
# FN audit · {date}
## Scope
## Findings (screenId | file | symptom | severity)
## Suggested next
- /fn-set …
- /fn-main …
- /fn-fix fleet
```

Optionally fill `queue.yaml` `items[]` with `status: pending` for user approval before `/fn-fix`.

## Stop

No commit. If user asks to fix → hand off to `Skill(fn-fix)` / `fn-set` / `fn-main`.
