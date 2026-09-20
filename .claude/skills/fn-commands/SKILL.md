---
name: fn-commands
description: >-
  FN command router — simple slash/NL entry to Lane C/D/B work.
  Use for /fn, /fn-fix, /fn-set, /fn-main, /fn-audit, or short VN like
  "sửa SET form", "fix Main KPI", "audit fleet". Does not replace FIRDE
  (/firde) or full /fn-ui group reconstruct.
---

# `/fn` — Command router (thin)

Read `.claude/LAW.md` first. Do not load FINAL-UI-CONSTITUTION / archive 15 mdc / financial-ui constitution 01–13 unless a step names ONE file.

> Pattern inspired by Deep-Research skill family: **short trigger → fixed workflow → artifacts → validate**.  
> SoT luật: `fn-router` + `.claude/LAW.md`. Skill này chỉ **điều hướng**.

## Triggers

| User says | Run skill |
|-----------|-----------|
| `/fn` · `/fn-fix <target>` | `Skill(fn-fix)` |
| `/fn-set <screen\|group>` | `Skill(fn-set)` |
| `/fn-main <screen\|group>` | `Skill(fn-main)` |
| `/fn-audit <path>` | `Skill(fn-audit)` |
| `/fn-ui …` (group reconstruct) | existing `Skill(fn-ui-stack)` Phases 1–12 |
| `/firde …` / decision graph | user `firde` · Lane B |
| `/screen <id>` registry | `Skill(screen-agent)` · Lane D |

`<target>` = `view/cf/102/a` · `form/101` · `fleet` · hoặc đọc `.claude/fn-run/queue.yaml`.

## Hard rules

1. Default path `uk.fn/**/view/**` → **Lane C** (không SPA Gate).
2. Không commit trừ khi user hỏi.
3. Không invent ontology/UI ngoài LAW; không đọc mọi `.mdc`.
4. Queue/resume: `.claude/fn-run/` (xem `queue.example.yaml`, `VALIDATE.md`).

## After routing

Đọc `.claude/LAW.md` rồi skill đích — **không** đọc mọi `.mdc` / MAP / FINAL-UI-CONSTITUTION. Follow Workflow end-to-end. Report ngắn: screens touched · residual · validate.
