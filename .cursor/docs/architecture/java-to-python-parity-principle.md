# Nguyên tắc port Java → Python

**Một câu:** Chỉ đổi ngôn ngữ. Mọi thứ khác giữ nguyên.

## Giữ nguyên (MUST)

| Khía cạnh | Giữ y hệt |
|-----------|-----------|
| Module layout (historical Gradle names) | former `:uk.core`, `ffr.*`, `func.*` → mirrored under `backend/src/` |
| Package | `nts.arc.*`, `nts.uk.ctx.*.{dom,app,infra,ws,pub,pubimp,ac}`, `application.*` |
| Layer DDD | `dom → app → infra/ws`; dependency rules as former ArchUnit |
| Tên class / trách nhiệm | `InsightAppService`, `AppContext`, `FormulaWebService`, … |
| API path FE | `/nts.uk.fn.web/webapi/ctx/...` (contract FE không đổi) |
| Hành vi | cùng input → cùng output (sai số documented) |
| FE | `uk.fn` / `uk.vue` — không redesign |

## Đổi (ONLY)

| Java (retired) | Python |
|----------------|--------|
| `.java` | `.py` dưới `backend/src/` (= former `src/main/java`) |
| Spring Boot runtime | Django + Ninja (composition root = `application` / `config`) |
| JPA / CDI annotation | port hành vi, không copy annotation machinery |

## Cấm

- Dual SoT (`uk.be/` + `backend/src`, or `fn.ctx/**/src/main/python` as live tree)
- Đổi tên package/module “cho đẹp Python”
- Flatten DDD thành Django app phẳng
- Redesign UI / đổi contract FE
- Resurrect Java BE / `uk.be` as product runtime

## DoD một package

1. File Python nằm đúng path package Java (historical)  
2. Public API/class cùng tên (snake_case method ok nếu FE không thấy)  
3. Test parity (hoặc golden từ former Java test / git history)  
4. FE/client không cần đổi path  

## Layout Python SoT

| Java (deleted) | Python SoT |
|----------------|------------|
| `uk.core` | **`backend/src/`** (`nts/arc/**`, `application/**`) |
| `uk.fn/fn.ctx` (BE) | **`backend/src/nts/uk/ctx/{ffr,func}/{layer}/`** |
| `uk.fn/fn.web` (FE) | giữ Vue |

`uk.be/` **removed**. No second Python tree.

Xem [`uk-be-and-fn-ctx-python.md`](./uk-be-and-fn-ctx-python.md) · [`backend/docs/MODULE_MAP.md`](../../backend/docs/MODULE_MAP.md).
