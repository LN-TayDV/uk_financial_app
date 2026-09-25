# {SCREEN_ID} — FE map (Page → Vuex → API → BE)

> **Coder FE + BE** đọc cùng `workflow-coder-map.md`.  
> Quy ước HTTP: [uk-monorepo-api-conventions.md](../uk-monorepo-api-conventions.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| Route | `pages/{mod}/{num}/index.vue` |
| Template | `templates/{screenId}/` |
| Vuex | `store/modules/{screenId}/` |
| Types | `store/modules/{screenId}/{screenId}.i.ts` |
| API | `api/{screenId}/index.ts` hoặc `api/{screenId}.ts` |
| ENDPOINTS | `api/endpoint.ts` block `// {screenId}` |

---

## 2. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue onMounted] --> V[Vuex action]
  V --> A[api.*]
  A --> E[ENDPOINTS.*]
  E --> WS[*WebService]
```

| Bước | File | Function | ENDPOINTS | Ghi chú |
|------|------|----------|-----------|---------|
| | | | | |

---

## 3. Map API ↔ Vuex ↔ DTO

| API # | Vuex action | api method | State field | BE DTO field | Sửa bug |
|-------|-------------|------------|-------------|--------------|---------|
| 01 | | | | | ✅/⚠️/🔒 |

---

## 4. Header PG & config đặc biệt

| API | HEADER_NAME / notPg | Lý do | 🔒 |
|-----|---------------------|-------|-----|
| | | | |

---

## 5. Download / Blob (nếu có)

| Bước | API | FE xử lý | Bug thường gặp |
|------|-----|----------|----------------|
| | | responseType blob, content-disposition | Thiếu BOM, tên file |

---

## 6. Message & redirect

| Case | messageId | FE behavior |
|------|-----------|-------------|
| | MsgQ_* | dialog / router.push |

---

Mẫu: [screens/{screenId}/workflow-fe-map.md](../../{screenId}/workflow-fe-map.md)
