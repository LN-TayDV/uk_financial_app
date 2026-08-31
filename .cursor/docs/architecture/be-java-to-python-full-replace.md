# ADR — Java BE → Python: cùng tổ chức module/package (DDD layers)

**Status:** Accepted — Mandate B3 Java BE deleted 2026-08-09 (Python SoT = `backend/src/`)
**Goal:** Port runtime Java → Python — **chỉ đổi ngôn ngữ; mọi thứ khác giữ nguyên.**  
**SSOT nguyên tắc:** [`java-to-python-parity-principle.md`](./java-to-python-parity-principle.md)

---

## 1. Intent (chốt lại)

| Đúng | Sai (đã sửa hướng) |
|------|---------------------|
| `uk.core` / `nts.arc` → framework common Python **cùng package tree** | Xóa `uk.core` rồi viết Django apps phẳng |
| `nts.uk.ctx.*.{dom,app,infra,ws,…}` → Python **y hệt tên** | Gom hết vào `contexts/` hoặc app Django tùy tiện |
| Xóa Java **chỉ khi** từng package đã parity trên Python | Xóa Java trước khi mirror xong |

Java `uk.core` + `uk.fn/fn.ctx` **đã xóa** (Mandate B3). Reference = git history + MODULE_MAP + parity docs only.

## 2. Layout SoT (user)

```
uk.core/                        # LIB + Django composition host
  src/main/python/nts/arc/**
  src/main/python/application/**
  manage.py · config/ · pathsetup.py
uk.fn/fn.ctx/**/src/main/python/  # FN DDD (depends on uk.core)
uk.vue/  docs/  .cursor/
```

Chi tiết: [`uk-be-and-fn-ctx-python.md`](./uk-be-and-fn-ctx-python.md) · [`MODULE_MAP.md`](../../uk.core/docs/MODULE_MAP.md)

**CẤM** `backend/` · `uk.be/` · nhét uk.core trùng chỗ khác.

## 3. Stack

| Concern | Choice |
|---------|--------|
| Runtime | Django 5 + Ninja (OpenAPI) |
| Package root | `backend/src` on `PYTHONPATH` (via `backend/pathsetup.py` only) |
| DB | PostgreSQL (prod) / SQLite (dev-test) |
| Auth | Session + JWT stub; `AppContextFilter` headers |
| Async | `nts.arc.task` + RQ/Redis |
| Layers | dom → ws; app → dom; ws → app |

## 4. Dependency rules (copy ArchUnit)

1. `nts.uk.ctx.*.dom` không import `ws` / Django / Ninja  
2. `*.ws` chỉ gọi `*.app`  
3. `*.infra` implement port định nghĩa ở `dom`/`app`  
4. Platform shared chỉ qua `nts.arc.*`

## 5. Progress

| Area | Status |
|------|--------|
| Realign: `uk.core` + `fn.ctx` SoT (not backend/src) | **Done** (2026-08-09) |
| `uk.core` `nts.arc/**` + `application/**` | Done |
| `fn.ctx` ffr/func layer modules with real `.py` | Done |
| `func.app.insight` (InsightAppService) | Done (ported) |
| `func.ws.*` / `ffr.ws.cashflow` mount | Done (facade → routers) |
| Full formula `dom` tree (Java ~100 classes) | In progress — stub mathlib |
| Full `nts.arc` surface (i18n, filegate, quartz…) | Incremental |
| Delete Java modules (`uk.core`, `fn.ctx` java) | **Done** (Mandate B3, 2026-08-09) |

## 6. DoD xóa Java — **Done** (Mandate B3, 2026-08-09)

- [x] Package mirror under `backend/src/` (incremental parity continues in Python only)  
- [x] Import path `nts.uk.ctx…` / `nts.arc…` dùng được từ app  
- [x] FE không gọi JVM  
- [x] pytest cover capability inventory  
- [x] MODULE_MAP đánh dấu retired / deleted Java + `uk.be` removed  

## 7. Dev (Sprint — no JDK)

```powershell
cd backend
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\python manage.py migrate
.\.venv\Scripts\python -m pytest
.\.venv\Scripts\python manage.py runserver 8082
```

OpenAPI: `/api/v1/docs` · Health: `/healthz`  
FE: `npm run` / `npm run dev` under `uk.vue/src/main/webapp`. BE: `uk.core` python (`manage.py runserver`).

