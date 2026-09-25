# Agent notes — financial-app

## UI / formula / FIRDE
- Entry: `.claude/fn-router.md` (import qua `@.claude/fn-router.md` trong `CLAUDE.md` — luôn nạp,
  thay cho `alwaysApply` của Cursor) + `.claude/LAW.md` (living UI SoT).
- **Skill duy nhất** cho UI/UX + screen design + layout + responsive + UI QA:
  `.claude/skills/uk-design/` → đọc `uk-design/SKILL.md` (entry point) + `uk-design/RULES.md`.
- Lane C mặc định: đọc LAW rồi `uk-design/workflow/implementation.md`. Reconstruct group → `uk-design/workflow/design.md`.
- Đừng đọc `uk-design/MAP.md` / `.claude/archive/docs/ui-governance/FINAL-UI-CONSTITUTION.md` trừ khi skill chỉ định **một** file.
- Path-scoped (đọc khi path khớp — Claude Code không có glob auto-attach như Cursor):
  `.claude/fn-uk-constitution.md` (`uk.fn/**/view/**`) · `.claude/fn-be-python-ddd.md`
  (`uk.core/**`, `uk.fn/fn.ctx/**`) · `.claude/fn-formula.md` (formula BE) ·
  `.claude/archive/fn-sceen/vue-ui-components/README.md` § "Đệ quy → SPA" (Lane E).
- Cursor `.mdc` gốc (lịch sử) = `.claude/archive/cursor-rules-mdc-source/`. Xung đột → LAW thắng.
- Formula: Python `FormulaCatalog`; VM không nhân bản toán. UK chrome: KO sass SoT; shim = glue.
- `/fn-fix` · `/fn-set` · `/fn-main` · `/fn-audit` · `/fn-ui` · `/firde` · `/screen` — xem router.

## Runtime SoT
- `uk.core` = common lib (`nts.arc`, `application`) + thin Django host
- `uk.fn/fn.ctx` = feature BE DDD (uses uk.core as library)
- `uk.fn/fn.web` + `uk.vue` = Vue-TS FE
- **Forbidden:** `backend/`, `uk.be/`, Gradle/JDK toolchain

## Button run — bấm ▶ ở góc phải mỗi khối
Mọi khối đều kill port trước khi start. Chạy từ repo root.

### BE :8082

```shell
_tools\dev-be.cmd
```

### FE :8085

```shell
_tools\dev-fe.cmd
```

### Kill hết port dev

```shell
_tools\dev-kill-all.cmd
```

Script: `_tools/dev-be.cmd` · `_tools/dev-fe.cmd` · `_tools/dev-kill-all.cmd`.

## Nút Play trên toolbar (run configuration)
SoT: `.idea/runConfigurations/*.xml` (JetBrains) — dropdown cạnh ▶.
Muốn thành button riêng: mở dropdown → chuột phải config → **Pin**.

| Run config | Chạy gì | Kill trước (before launch) |
|--|--|--|
| **BE :8082** | `uk.core/manage.py runserver 127.0.0.1:8082` | `kill BE port` → `npm run kill:be` |
| **FE :8085** | `npm run dev` (`uk.vue/src/main/webapp`) | `kill FE ports` → `npm run kill:fe` |
| **BE + FE** | compound cả hai | mỗi nhánh tự kill |

Cursor/VSCode: `.vscode/launch.json` + `.vscode/tasks.json` (cùng semantics).

Không bao giờ `--skip-kill-ports`; không chạy hai `npm run dev` song song (stack sau giết stack trước → `exit code 1` + browser treo).

## Dev (chạy tay)
| | |
|--|--|
| BE | `.\.venv\Scripts\python manage.py runserver 8082` (repo root; `manage.py` shim → `uk.core`) |
| FE | `cd uk.vue/src/main/webapp` → `npm run dev` (~:8085) |
| Kill port | `npm run kill:be` / `npm run kill:fe` / `npm run kill:all` (trong uk.vue webapp) |
| Tests BE | `.\.venv\Scripts\python -m pytest uk.core` |
| Tests FE | `npm run build` / `npm test` under uk.vue webapp |

Django chỉ có trong `.venv` — `python` hệ thống sẽ lỗi `No module named 'django'`.

No JVM wrapper. Proxy webapi → Python `:8082` only.
