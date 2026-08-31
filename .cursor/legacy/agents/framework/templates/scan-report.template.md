# {SCREEN_ID} — Code discovery report

> Generated: {DATE} · Manifest: `projects/{projectId}/manifest.yaml`  
> Method: [codebase-scan-method.md](../../../framework/discovery/codebase-scan-method.md)

---

## 1. Screen ID parsed

| Field | Value |
|-------|-------|
| Screen key | `{SCREEN_ID}` |
| screenFolder | `{screenFolder}` |
| Webapp | `{webapp}` (`com`/`fn`/`at`) |
| FE view path | `{viewPath}` (`{webappPath}/view/{module}/{num}/a/`) |
| Status | `full` \| `partial` \| `empty` |

---

## 2. Branch FE

### F1 View + ScreenModel

| Path | Status | Notes |
|------|--------|-------|
| `index.vue` | found / not_found | |
| `*.vm.ts` | found / not_found | |

### F2 vue-ui component liên quan

| Path | Status | Notes |
|------|--------|-------|

### F3 REST call trong `*.vm.ts`

| Path | Status | Method / URL gọi tới BE |
|------|--------|--------------------------|

---

## 3. Branch BE

### WebServices found

| @RequestMapping | Class | Module |
|------------------|-------|--------|
| | | |

### Service / Handler

| WS | App class (`@Service`) | Package |
|----|--------------------------|---------|
| | | |

### Entity / Table (draft)

| Domain hint | Entity class | Table |
|-------------|--------------|-------|
| | | |

---

## 4. API inventory (draft for workflow §1.6)

| # | VM call (`*.vm.ts`) | HTTP | Full path | WebService | Service/Handler | Module | FE |
|---|----------------------|------|-----------|------------|-------------------|--------|-----|
| 01 | | | | | | | |

**Tags:** `[PORT]` `[FILE]` `[ASYNC]` `[2-STEP]` `[BLOB]`

---

## 5. Gaps & questions for user

- [ ] ...
- [ ] Screen key đúng chưa (`{webapp}-{module}-{num}`)?
- [ ] Đúng webapp `com`/`fn`/`at` chưa?

---

## 6. Recommended Phase 0 plan

| Step | Action |
|------|--------|
| 1 | Copy templates → `screens/{screenFolder}/` |
| 2 | Fill workflow.md from §4 inventory |
| 3 | workflow-fe-map + workflow-coder-map |
| 4 | risk-matrix + test-matrix (OP from UI scan) |
| 5 | test-case-catalog (no Java) |
| 6 | Gradle test nếu áp dụng (xem gradle-test-guide.md — không luôn bắt buộc) + registry `ready` |

---

**⛔ User xác nhận discovery trước khi viết full agent docs?** (OK / sửa / thêm path)
