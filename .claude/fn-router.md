# FN Router

> Ported from Cursor's `.cursor/rules/fn-router.mdc` (`alwaysApply: true`). Imported by root
> `CLAUDE.md` via `@.claude/fn-router.md` so it loads on every task — same effect as Cursor's
> alwaysApply, using Claude Code's native file-import mechanism instead of `.mdc` frontmatter.

Entry: `.claude/LAW.md` (living UI). Ops index: `.claude/skills/RULES.md` (đừng đọc hết MAP mỗi task).

## Slash → skill

| Lệnh | Skill |
|------|-------|
| `/fn` · `/fn-fix` | `fn-commands` → `fn-fix` |
| `/fn-set` | `fn-set` |
| `/fn-main` | `fn-main` |
| `/fn-audit` | `fn-audit` |
| `/fn-ui` | `fn-ui` (reconstruct group) |
| `/firde` | user `firde` · Lane B |
| `/screen` | `screen-agent` · Lane D |
| UK CSS / nts-* / shims | `fn-uk-css` |
| Formula catalog / WACC / #1–510 | `fn-formula` |

NL ngắn («sửa màn», «fix SET») → cùng bảng. Artifacts: `.claude/fn-run/`.

## Lane (1 task = 1 lane)

| Lane | Khi | Đọc | Cấm |
|------|-----|-----|-----|
| **A** Product/BA | scope, quyết định, pháp lý | `fn-sceen/MASTER.md` | Sửa view vì "đẹp" |
| **B** FIRDE | decision graph trước UX nặng | skill `firde` khi user `/firde` | `spa.html`; đụng view hàng loạt |
| **C** Vue FE | UI `uk.fn/**/view/**` | **LAW.md** rồi `Skill(fn-fix)` | SPA Gate #0–29 / FIN* |
| **D** Screen Agent | registry BA→coder | `screen-agent` | Đệ quy spa |
| **E** Archive SPA | «đệ quy» / `fn-screen/**` | `Skill(fn-screen)` § Đệ quy → SPA | Dùng FIN* làm SoT Vue |

**Default:** path `view/**` hoặc «sửa màn …» → **C**. Reconstruct cả group → `fn-ui` (vẫn LAW trước). Research UI grammar → `financial-ui` chỉ khi `/fn-ui` hoặc user bảo research.

## Conflict

- **LAW.md** thắng archive và `docs/ui-governance`.
- Cấm đọc 15 constitution / `FINAL-UI-CONSTITUTION` / `MAP.md` trừ khi skill bảo mở **một** file.
- Path FE hard cần đọc trước khi sửa: `.claude/fn-uk-constitution.md` (R1/R2/R3/R6/R8/R11) và `.claude/fn-be-python-ddd.md` (Python BE) — không alwaysApply, chỉ đọc khi path khớp (`uk.fn/**/view/**`, `uk.core/**`, `uk.fn/fn.ctx/**`).
- UI-only → C. Bug có `AGENT.md` → D. Research nghiệp vụ → B rồi mới C/D.
- Cấm Gate SPA trong C hoặc D.
