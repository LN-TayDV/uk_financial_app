# Agent notes — financial-app

> Lịch sử consolidation + audit nằm trong `.claude/archive/history/` (**không** đọc trừ khi skill chỉ định).
> Entry: `.claude/fn-router.md` (luôn nạp qua `@.claude/fn-router.md` trong CLAUDE.md pattern) + `.claude/LAW.md`.

## Routing — đọc file này rồi chọn đúng 1 skill
- Entry: `.claude/fn-router.md` (import qua `@.claude/fn-router.md` **trong file này** — luôn nạp,
  thay cho `alwaysApply` của Cursor) + `.claude/LAW.md` (living UI SoT).

**Hai skill, hai miền không chồng nhau:**

| Skill | Sở hữu | Entry |
|---|---|---|
| `uk-design` | UI/UX · screen architecture · layout · component · responsive/viewport · UI impl · UI QA | `.claude/skills/uk-design/SKILL.md` |
| `investment-architecture` | Domain · Entity · Business rule · Data · Calculation · Analytics · API · domain→screen mapping | `.claude/skills/investment-architecture/SKILL.md` |

- **UI task** («sửa màn», /fn-fix, /fn-set, /fn-main, /fn-ui, /fn-audit, /screen) → `uk-design`.
  Lane C mặc định: đọc `LAW.md` rồi `uk-design/workflow/implementation.md`. Reconstruct group → `uk-design/workflow/design.md`.
- **Business/architecture task** (nghiệp vụ, entity, quan hệ, lifecycle, data model, XIRR/CAGR/VaR, analytics, API contract, domain→màn nào) → `investment-architecture`.
  Đọc `SKILL.md` trước; chỉ mở `ARCHITECTURE.md` theo đúng § mà `SKILL.md` §4 chỉ định.
- **Ranh giới bất di bất dịch:** `Entity` không được sinh từ `Screen`, không được sinh từ
  `Database`, `Calculation` không được tự tạo `Entity`. Flow bắt buộc:
  `DOMAIN → BUSINESS CONCEPT → ENTITY RESEARCH → ENTITY MODEL → DATA → CALCULATION → ANALYTICS → API → SCREEN MAPPING → uk-design`.
- **Handoff hai chiều:** `investment-architecture` xuống `uk-design` khi đã có API/Screen Mapping;
  `uk-design` lên `investment-architecture` khi UI cần business meaning chưa rõ. Không đảo thứ tự.

## Read policy (chung)
- **Đừng đọc `archive/`** (history, constitution pack cũ, migration log) trừ khi skill chỉ định **một** file rõ tên.
  `archive/` = REFERENCE ONLY, không bao giờ override `LAW.md` / `uk-design` / `investment-architecture`.
- **Cascade-read guard:** trước khi mở file thứ 2, hỏi *"file này có materially ảnh hưởng task
  hiện tại không?"* — không thì **STOP**, không đọc. Task nhỏ không kéo full project context.
- **Audit phải chốt target trước** — `audit PFL-002` không tự kéo PFL-001/SEC/ORD/TAX/archive/backend/DB.
  Chỉ mở rộng khi có dependency trực tiếp. `FULL SYSTEM AUDIT` chỉ khi user nói rõ.
- Path-scoped (đọc khi path khớp — Claude Code không có glob auto-attach như Cursor):
  `.claude/fn-uk-constitution.md` (`uk.fn/**/view/**`) · `.claude/fn-be-python-ddd.md`
  (`uk.core/**`, `uk.fn/fn.ctx/**`) · `.claude/fn-formula.md` (formula BE).
- Formula: Python `FormulaCatalog`; VM không nhân bản toán. UK chrome: KO sass SoT; shim = glue.
- Cursor `.mdc` gốc (lịch sử, đã archive) — chỉ tra khi cần hiểu quyết định cũ. Xung đột → LAW thắng.
- `/fn-fix` · `/fn-set` · `/fn-main` · `/fn-audit` · `/fn-ui` · `/screen` — xem router. (`/firde` đã **ngừng** — Lane B không active.)
- **Catalogue component/layout có sẵn (tra trước khi tạo mới):**
  `uk-design/implementation/{ui-stack.md,patterns.md,interaction.md}` — `patterns.md` §3 là
  layout-archetype matrix. Chỉ tạo component mới khi catalog không đáp ứng — dừng, hỏi user.
- **Dashboard/overview (KPI · chart · tone màu):** tra `uk-design/screen/dashboard.md` trước khi code.
- **Đăng ký màn vào menu (ProgramsManager, 4 file Java):** `uk-design/screen/navigation.md` §menu.
- **`.claude/screens/**` là REFERENCE, KHÔNG phải SSOT.** Khi spec mâu thuẫn code → `uk.fn/**/view/**` thắng (`uk-design/RULES.md §7 C-11`).

## Luật cứng khi sửa màn hình
- Sửa **surgical** — "hỏng ở đâu sửa ở đó". Không rewrite, không refactor màn chưa có bug, không dọn tiện tay.
- Không đổi I/O contract (JSON/Blob) của API nếu chưa có BA ghi rõ.
- Không tạo script `.py`/`.cjs`/`.mjs` rải ngoài `uk.vue/.../build/**` (trừ SSOT `finance-formulas/scripts/`).
- Không tạo `.md` one-off mới trong source product — kiến thức agent ghi vào `.claude/skills/uk-design/`
  (UI) hoặc `.claude/skills/investment-architecture/` (business/architecture).
- Chỉ user kết luận "giao hàng"/"xong".
- Sửa code: match style file đang sửa; comment theo ngôn ngữ file xung quanh.
- `view/{module}/{screen}/a/` = riêng màn; `vue-ui/` = shared, diff tối thiểu.
- Hygiene chi tiết: `uk.vue/src/main/webapp/vue-ui/CLAUDE.md` · `uk.vue/src/main/webapp/screen-runtime/CLAUDE.md`.

## Runtime SoT
- `uk.core` = common lib (`nts.arc`, `application`) + thin Django host
- `uk.fn/fn.ctx` = feature BE DDD (uses uk.core as library)
- `uk.fn/fn.web` + `uk.vue` = Vue-TS FE
- `uk.fn/shr` = shared
- **Đã gộp:** `uk.com` · `uk.at` không còn tồn tại (đã gộp vào `uk.fn`) — `build/cli/run-view-vm-tests.cjs` chỉ còn `uk.fn`.
- **Forbidden:** `backend/`, `uk.be/`, Gradle/JDK toolchain

## Dev server commands

Kill ports before starting. Run from repo root.

### BE :8082

```shell
cd uk.core && .venv\Scripts\python manage.py runserver 8082
```

### FE :8085

```shell
cd uk.vue/src/main/webapp && npm run dev
```

### Kill ports

```shell
# Inside uk.vue webapp:
npm run kill:be   # kill :8082
npm run kill:fe   # kill :8085
npm run kill:all  # kill both
```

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
