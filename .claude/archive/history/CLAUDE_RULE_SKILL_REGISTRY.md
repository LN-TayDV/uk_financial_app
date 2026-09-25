# CLAUDE_RULE_SKILL_REGISTRY

> **2026-09-25 — CONSOLIDATION:** `.claude/skills/` đã gộp còn **một** skill `uk-design`.
> 15 skill `fn-*` / `screen-*` + `rules/` đã được hợp nhất hoặc relocate. Chi tiết: `.claude/skills/uk-design/MAP.md`.

| File | Type | Purpose | Status | Action | Reason |
|------|------|---------|--------|--------|--------|
| .claude/fn-router.md | router | Lane routing A-E | KEEP | None | SSOT; imported by CLAUDE.md |
| .claude/LAW.md | law | Living UI SoT | KEEP | None | **SSOT tuyệt đối cho UI (Lane C)** |
| .claude/CONSOLIDATION.md | doc | Consolidation entry | KEEP | None | Entry point |
| .claude/GUIDE.md | doc | "Tôi cần X → đọc file này" | KEEP | Updated | Cập nhật sau consolidation |
| **.claude/skills/uk-design/SKILL.md** | **skill** | **Entry point duy nhất — UI/UX + screen + layout** | **KEEP** | **NEW** | Skill duy nhất trong `skills/` |
| **.claude/skills/uk-design/RULES.md** | **rules** | **Canonical rule source (M/R/O + conflict register)** | **KEEP** | **NEW** | Thay `.claude/skills/RULES.md` cũ |
| **.claude/skills/uk-design/MAP.md** | **map** | **Migration map + trạng thái** | **KEEP** | **NEW** | Thay `.claude/skills/MAP.md` cũ |
| .claude/skills/uk-design/{design,screen,responsive,workflow,implementation,qa}/ | doc | 24 section file | KEEP | NEW | Nội dung hợp nhất từ 14 skill cũ |
| .claude/fn-formula.md | doc | Formula catalog (Python BE) | KEEP | Relocated | Từ `skills/fn-formula/`; không có UI content |
| .claude/rules/ (01-10) | corpus | FIRDE/SPA rules Lane B·E | KEEP | Relocated | Từ `skills/rules/`; **không phải UI authority** |
| .claude/rules/01-constitution/02_recursive-deployment/SKILL.md | rule | Recursive R0-R26 | KEEP | Relocated | Lane E |
| .claude/rules/08-validation/01_gate/SKILL.md | rule | SPA Gate #0-29 | KEEP | Relocated | Lane E only |
| .claude/rules/08-validation/06_agent-skills/01_spa-recursive-ux/SKILL.md | rule | SPA recursive UX | KEEP | Relocated | Lane E only |
| .claude/rules/08-validation/06_agent-skills/05_firde/SKILL.md | rule | FIRDE thin skill | KEEP | Relocated | Lane B |
| .claude/rules/09-product-ba/04_firde-research/SKILL.md | rule | FIRDE research | KEEP | Relocated | Lane B |
| .claude/archive/fn-screen/README.md | doc | SPA archive | KEEP | None | Lane E only |
| .claude/archive/fn-run/ | artifacts | /fn-* artifacts | KEEP | Relocated | Active |
| .claude/archive/fn-sceen/MASTER.md | doc | Product BA SSOT | KEEP | Relocated | Lane A |
| .claude/archive/fn-sceen/ARCHITECTURE.md | doc | Architecture SSOT | KEEP | Relocated | Lane A |
| .claude/archive/fn-sceen/financial-screens/ | doc | 42 screen specs | KEEP | Relocated | Lane A |
| .claude/archive/fn-sceen/vue-ui-components/ | doc | UI component catalog (U0/U1) | KEEP | Relocated | Lane C |
| .claude/fn-be-python-ddd.md | law | Python BE DDD | KEEP | Updated | Path-scoped |
| .claude/fn-uk-constitution.md | law | UK constitution | KEEP | None | Path-scoped |
| .claude/UniversalK-UI-Design-Constitution.md | doc | JSF evidence | KEEP | None | Reference |
| .claude/screens/REGISTRY.md | doc | Screen registry | KEEP | None | Active |
| .claude/screens/_MASTER_SCREEN_INDEX.md | doc | Screen index | KEEP | None | Active |
| .claude/screens/UK-HTML/*.html | prototype | 13 UK pattern HTML | KEEP | None | Reference only |
| .claude/archive/docs/ui-governance/ | doc | UI governance | KEEP | Relocated | **Reference only — không phải SoT** |
| .claude/archive/docs/ui-grammar/ | doc | UI grammar | KEEP | Relocated | Reference |
| .claude/archive/ | archive | Historical | KEEP | None | Archive only |
| .claude/worktrees/ | config | Kilo worktrees | KEEP | None | Tooling — **branch riêng, ngoài phạm vi** |
| .claude/archive/fn-run/FORMULA-W3.md | artifact | Formula wave 3 | KEEP | Relocated | Active |
| .claude/archive/fn-run/FORMULA-W4-ADR.md | artifact | Formula wave 4 ADR | KEEP | Relocated | Active |

---

## ĐÃ XOÁ (đã hợp nhất vào `uk-design`)

| Skill cũ | → Đích trong `uk-design` |
|----------|--------------------------|
| `fn-ui-stack` (51 file) | `design/` · `screen/` · `implementation/` · `qa/` |
| `fn-set` | `screen/form.md` |
| `fn-main` | `screen/dashboard.md` |
| `fn-fix` | `workflow/implementation.md` |
| `fn-commands` | `implementation/commands.md` |
| `fn-audit` | `qa/audit.md` |
| `screen-agent` | `workflow/*.md` + `implementation/ui-stack.md` §8 |
| `screen-ba` | `workflow/discovery.md` |
| `screen-coder` | `workflow/implementation.md` |
| `screen-design` | `screen/architecture.md` |
| `screen-discovery` | `workflow/discovery.md` |
| `screen-review` | `workflow/review.md` + `qa/review.md` |
| `screen-unit-test` | `qa/testing.md` |
| `uk-viewport-upgrade` | `responsive/viewport.md` |
| `skills/RULES.md` · `skills/MAP.md` | `uk-design/RULES.md` + `uk-design/MAP.md` + `implementation/commands.md` |
