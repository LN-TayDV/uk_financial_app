# {SCREEN_ID} — FE map (View → ScreenModel → API → BE)

> **Coder FE + BE** đọc cùng `workflow-coder-map.md`.  
> Quy ước HTTP: [uk-monorepo-api-conventions.md](../uk-monorepo-api-conventions.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `{webappPath}/view/{module}/{num}/a/index.vue` |
| ScreenModel (VM) | `{webappPath}/view/{module}/{num}/a/{module}{num}.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| API call | Gọi trực tiếp trong `*.vm.ts` tới `@RestController` (không có tầng `api/endpoint.ts` riêng) |

---

## 2. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V[ScreenModel *.vm.ts]
  V --> WS[REST call → @RestController]
```

| Bước | File | Method (`*.vm.ts`) | REST path | Ghi chú |
|------|------|---------------------|-----------|---------|
| | | | | |

---

## 3. Map API ↔ ScreenModel ↔ DTO

| API # | VM method (`*.vm.ts`) | REST path | VM state field | BE DTO field | Sửa bug |
|-------|------------------------|-----------|-----------------|--------------|---------|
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
