# FN Router

> Ported from Cursor's `.cursor/rules/fn-router.mdc` (`alwaysApply: true`). Imported by root
> `AGENTS.md` via `@.claude/fn-router.md` so it loads on every task — same effect as Cursor's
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
| `/firde` | **KHÔNG ACTIVE** (Lane B) — user `firde` · corpus đã archive |
| UK CSS / nts-* / shims | KO sass SoT · shim Vue = glue |
| Formula catalog / WACC / #1–510 | `.claude/fn-formula.md` (**không** thuộc UI skill) |

NL ngắn («sửa màn», «fix SET») → cùng bảng. Artifacts: .

## Lane (1 task = 1 lane)

| Lane | Khi | Đọc | Cấm |
|------|-----|-----|-----|
| **A** Product/BA | scope, quyết định, pháp lý | Lane B đã **ngừng** (xem dưới) | Sửa view vì "đẹp" |
| **B** FIRDE | **KHÔNG ACTIVE** — không còn skill/command/code nào gọi | — (corpus đã archive) | Được cho là active |
| **C** Vue FE | UI `uk.fn/**/view/**` | **LAW.md** rồi `uk-design` | SPA Gate #0–29 / FIN* |
| **D** Screen Agent | registry BA→coder | `uk-design/workflow/` | Đệ quy spa |
| **E** Archive SPA | «đệ quy» / `fn-screen/**` | *corpus Lane E đã archive* (chỉ khi được hỏi, không tự mở) | Dùng FIN* làm SoT Vue |

**Default:** path `view/**` hoặc «sửa màn …» → **C**. Reconstruct cả group → `/fn-ui`.

## Conflict

- **LAW.md** thắng `uk-design`; `uk-design` thắng mọi archive/governance pack.
- Cấm đọc hết constitution / `FINAL-UI-CONSTITUTION` trừ khi skill bảo mở **một** file.
- Path FE hard cần đọc trước khi sửa: `.claude/fn-uk-constitution.md` (R1/R2/R3/R6/R8/R11) và `.claude/fn-be-python-ddd.md` (Python BE) — không alwaysApply, chỉ đọc khi path khớp (`uk.fn/**/view/**`, `uk.core/**`, `uk.fn/fn.ctx/**`).
- UI-only → C. Bug có `AGENT.md` → D. Research nghiệp vụ → B rồi mới C/D.
- Cấm Gate SPA trong C hoặc D.

> **2026-09-25 — Round 6 (cleanup):** `.claude/skills/` còn **một** skill `uk-design`. Corpus `.claude/rules/`
> (50 file, FIRDE/SPA Lane B·E) **đã archive** vào `.claude/archive/`. Lane B không còn active.
> Nhật ký consolidation + bản ghi audit nằm trong `archive/history/` — **không** tự mở
> (xem `AGENTS.md` §"Đừng đọc `archive/`").
