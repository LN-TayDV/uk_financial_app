# Agent notes — financial-app

> Entry: `.claude/governance/fn-router.md` + `.claude/governance/LAW.md` (loaded từ `.claude/CLAUDE.md`).
> Ownership, slash→skill, lanes, conflict resolution: see `fn-router.md` §1–§7. This file owns
> **read policy, runtime SoT, dev commands and hard screen-edit laws** — not routing.

## Routing

- Entry: `.claude/governance/fn-router.md` + `.claude/governance/LAW.md`
- **`/s7-screen-design`** — every screen task (sửa màn / tạo màn / audit màn / reconstruct group).
- **`/s4-investment-architecture`** — nghiệp vụ: entity, quan hệ, lifecycle, data model, XIRR/CAGR/VaR, analytics, API contract, domain→màn nào.
- **`/s12-review-audit`** — audit, review, verification, checklist §36A/B/D.

## Hard boundary (bất di bất dịch)

`Entity` không được sinh từ `Screen`, không được sinh từ `Database`, `Calculation` không được tự tạo `Entity`.
Flow bắt buộc: `DOMAIN → BUSINESS CONCEPT → ENTITY RESEARCH → ENTITY MODEL → DATA → CALCULATION → ANALYTICS → API → SCREEN MAPPING → s7-screen-design`.

Handoff 2 chiều: `s4-investment-architecture` xuống `s7-screen-design` khi đã có API/Screen Mapping;
`s7-screen-design` lên `s4-investment-architecture` khi UI cần business meaning chưa rõ.

## Read policy (chung)

- **Đừng đọc `archive/`** trừ khi skill chỉ định **một** file rõ tên.
  `archive/` = REFERENCE ONLY, không bao giờ override `LAW.md` / `s7-screen-design` / `s4-investment-architecture`.
- **Cascade-read guard:** trước khi mở file thứ 2, hỏi *"file này có materially ảnh hưởng task
  hiện tại không?"* — không thì **STOP**, không đọc. Task nhỏ không kéo full project context.
- **Audit phải chốt target trước** — `audit PFL-002` không tự kéo PFL-001/SEC/ORD/TAX/archive/backend/DB.
  Chỉ mở rộng khi có dependency trực tiếp. `FULL SYSTEM AUDIT` chỉ khi user nói rõ.
- Path-scoped (đọc khi path khớp — Claude Code không có glob auto-attach như Cursor):
  `.claude/governance/fn-uk-constitution.md` (`uk.fn/**/view/**`) · `.claude/governance/fn-be-python-ddd.md`
  (`uk.core/**`, `uk.fn/fn.ctx/**`) · `.claude/governance/fn-formula.md` (formula BE).
- Formula: Python `FormulaCatalog`; VM không nhân bản toán. UK chrome: KO sass SoT; shim = glue.
- Cursor `.mdc` gốc (lịch sử, đã archive) — chỉ tra khi cần hiểu quyết định cũ. Xung đột → LAW thắng.
- **Catalogue component/layout có sẵn (tra trước khi tạo mới):**
  `s7-screen-design/13-financial-layout-systems-library.md` (archetype nghiệp vụ → layout stack, §2),
  `s7-screen-design/15-component-selection-matrix.md` (khi nào chọn component nào),
  `s7-screen-design/12-component-interaction-behavior.md` (hành vi thao tác),
  `s7-screen-design/14-chrome-density-budget.md` (chrome budget/KPI),
  `s7-screen-design/16-uk-classic-viewport.md` (viewport/density desk).
  Chỉ tạo component mới khi catalog không đáp ứng — dừng, hỏi user.
- **Dashboard/overview (KPI · chart · tone màu):** tra archetype `R-fin-L-01 Pulse/Overview` trong
  `s7-screen-design/13-financial-layout-systems-library.md` §2 trước khi code.
- **Đăng ký màn vào menu:** ProgramsManager = Python `uk.core/application/web/navigation/programs/programs_manager.py`; source of truth = `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json` (manifest key `programsRegistry`). Nếu file chưa có → dùng static fallback `_STATIC_TREE`. Tham khảo: `s7-screen-design/09-uk-fn-vue-design-constitution.md` §Menu (dòng 341).
- **`.claude/screens/**` là REFERENCE, KHÔNG phải SSOT.** Khi spec mâu thuẫn code → `uk.fn/**/view/**` thắng (`LAW.md` + s7 catalog 13–16).

## Luật cứng khi sửa màn hình

- Sửa **surgical** — "ổn tại đâu sửa tại đó". Không rewrite, không refactor màn chưa có bug, không dọn tiện tay.
- Không đổi I/O contract (JSON/Blob) của API nếu chưa có BA ghi rõ.
- Không tạo script `.py`/`.cjs`/`.mjs` rải ngoài `uk.vue/.../build/**` (trừ SSOT `finance-formulas/scripts/`).
- Không tạo `.md` one-off mới trong source product — kiến thức agent ghi vào `.claude/skills/s7-screen-design/`
  (UI) hoặc `.claude/skills/s4-investment-architecture/` (business/architecture).
- Chỉ user kết luận "giao hàng"/"xong".
- Sửa code: match style file đang sửa; comment theo ngôn ngữ file xung quanh.
- `view/{module}/{screen}/a/` = riêng màn; `vue-ui/` = shared, diff tối thiểu.
- Hygiene chi tiết: `uk.vue/src/main/webapp/vue-ui/CLAUDE.md` · `uk.vue/src/main/webapp/runtime/CLAUDE.md`.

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

> **Note (2026-11-04):** `.idea/runConfigurations/` và `.vscode/` **không tồn tại** trong repo
> (xác minh trực tiếp `.idea/` và root). Chỉ còn launcher thật:
> `.claude/launch.json` (config `finora-dev` — chạy dev server **prototype**
> `.claude/screens/prototype`, port 5175; read by `mcp__Claude_Browser__preview_start`).

| Muộn hành | Chạy gì | Kill trước (before launch) |
|--|--|--|
| **BE :8082** | `cd uk.core && .venv\Scripts\python manage.py runserver 8082` | `npm run kill:be` (trong webapp uk.vue) |
| **FE gateway :8085** | `cd uk.vue/src/main/webapp && npm run dev` | `npm run kill:fe` (frees gateway :8085 + Vite ports; **giữ BE :8082**) |
| **Full reset thủ công** | — | `npm run kill:all` (gateway + Spring/BE + Vite) |

Không bao giờ `--skip-kill-ports`; không chạy hai `npm run dev` song song (stack sau/chart stack trước → `exit code 1` + browser treo).

## Dev (chạy tay)

Django chỉ có trong `.venv` — `python` hệ thống sẽ lỗi `No module named 'django'`.

| | |
|--|--|
| Tests BE | `.\.venv\Scripts\python -m pytest uk.core` |
| Tests FE | `npm run build` / `npm test` under uk.vue webapp |

No JVM wrapper. Proxy webapi → Python `:8082` only.