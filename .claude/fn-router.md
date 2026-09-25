# FN Router

> Ported from Cursor's `.cursor/rules/fn-router.mdc` (`alwaysApply: true`). Imported by root
> `CLAUDE.md` via `@.claude/fn-router.md` so it loads on every task — same effect as Cursor's
> alwaysApply, using Claude Code's native file-import mechanism instead of `.mdc` frontmatter.

Entry: `.claude/LAW.md` (living UI). UI SoT: **`.claude/skills/uk-design/`** (đừng đọc hết mỗi task).

## Slash → skill

| Lệnh | Đi tới |
|------|--------|
| `/fn` · `/fn-fix` | `uk-design` → `implementation/commands.md` → `workflow/implementation.md` |
| `/fn-set` | `uk-design` → `screen/form.md` |
| `/fn-main` | `uk-design` → `screen/dashboard.md` |
| `/fn-audit` | `uk-design` → `qa/audit.md` |
| `/fn-ui` | `uk-design` → `workflow/design.md` (reconstruct group) |
| UK viewport · "giống UK" | `uk-design` → `responsive/viewport.md` |
| `/screen` | `uk-design` → `workflow/discovery.md` → design → implementation → `qa/review.md` |
| `/firde` | user `firde` · Lane B |
| UK CSS / nts-* / shims | KO sass SoT · shim Vue = glue |
| Formula catalog / WACC / #1–510 | `.claude/fn-formula.md` (**không** thuộc UI skill) |

NL ngắn («sửa màn», «fix SET») → cùng bảng. Artifacts: `.claude/archive/fn-run/`.

## Lane (1 task = 1 lane)

| Lane | Khi | Đọc | Cấm |
|------|-----|-----|-----|
| **A** Product/BA | scope, quyết định, pháp lý | `.claude/archive/fn-sceen/MASTER.md` | Sửa view vì "đẹp" |
| **B** FIRDE | decision graph trước UX nặng | `.claude/rules/09-product-ba/` | `spa.html`; đụng view hàng loạt |
| **C** Vue FE | UI `uk.fn/**/view/**` | **LAW.md** rồi `uk-design` | SPA Gate #0–29 / FIN* |
| **D** Screen Agent | registry BA→coder | `uk-design/workflow/` | Đệ quy spa |
| **E** Archive SPA | «đệ quy» / `fn-screen/**` | `.claude/archive/fn-screen/README.md` | Dùng FIN* làm SoT Vue |

**Default:** path `view/**` hoặc «sửa màn …» → **C**. Reconstruct cả group → `/fn-ui`.

## Conflict

- **LAW.md** thắng `uk-design`; `uk-design` thắng mọi archive/governance pack.
- Cấm đọc hết constitution / `FINAL-UI-CONSTITUTION` trừ khi skill bảo mở **một** file.
- Path FE hard cần đọc trước khi sửa: `.claude/fn-uk-constitution.md` (R1/R2/R3/R6/R8/R11) và `.claude/fn-be-python-ddd.md` (Python BE) — không alwaysApply, chỉ đọc khi path khớp (`uk.fn/**/view/**`, `uk.core/**`, `uk.fn/fn.ctx/**`).
- UI-only → C. Bug có `AGENT.md` → D. Research nghiệp vụ → B rồi mới C/D.
- Cấm Gate SPA trong C hoặc D.

> **2026-09-25:** `.claude/skills/` đã hợp nhất còn **một** skill `uk-design` (UI/UX + screen design + layout + responsive + UI QA).
> Các skill `fn-*` / `screen-*` / `rules/` cũ không còn. Xem `.claude/skills/uk-design/MAP.md`.
