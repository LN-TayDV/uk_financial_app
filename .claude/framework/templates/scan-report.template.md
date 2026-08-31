# {SCREEN_ID} — Code discovery report

> Generated: {DATE} · Manifest: `projects/{projectId}/manifest.yaml`  
> Method: [codebase-scan-method.md](../../../../framework/discovery/codebase-scan-method.md)

---

## 1. Screen ID parsed

| Field | Value |
|-------|-------|
| Screen ID | `{SCREEN_ID}` |
| screenFolder | `{screenFolder}` |
| Route (expected) | `{route}` |
| FE pages path | `{fePages}` |
| Status | `full` \| `partial` \| `empty` |

---

## 2. Branch FE

### F1 Pages

| Path | Status | Notes |
|------|--------|-------|
| | found / not_found | |

### F2 Templates

| Path | Status | Notes |
|------|--------|-------|

### F3 Vuex / Store

| Path | Status | Actions (sample) |
|------|--------|------------------|

### F4 API files

| Path | Status | Methods |
|------|--------|---------|

### F5 ENDPOINTS block

```
(paste endpoint.ts block or keys)
```

---

## 3. Branch BE

### WebServices found

| @Path | Class | Module |
|-------|-------|--------|
| | | |

### Finder / Handler

| WS | App class | Package |
|----|-----------|---------|
| | | |

### Entity / Table (draft)

| Domain hint | Entity class | Table |
|-------------|--------------|-------|
| | | |

---

## 4. API inventory (draft for workflow §1.6)

| # | ENDPOINTS key | HTTP | Full path | WebService | Finder/Handler | Module | FE |
|---|---------------|------|-----------|------------|----------------|--------|-----|
| 01 | | | | | | | |

**Tags:** `[PORT]` `[FILE]` `[ASYNC]` `[2-STEP]` `[BLOB]`

---

## 5. Gaps & questions for user

- [ ] ...
- [ ] Screen ID đúng chưa?
- [ ] Màn thuộc Nuxt PR hay uk.com port?

---

## 6. Recommended Phase 0 plan

| Step | Action |
|------|--------|
| 1 | Copy templates → `screens/{screenFolder}/` |
| 2 | Fill workflow.md from §4 inventory |
| 3 | workflow-fe-map + workflow-coder-map |
| 4 | risk-matrix + test-matrix (OP from UI scan) |
| 5 | test-case-catalog (no Java) |
| 6 | Gradle `test{ScreenId}` + registry `ready` |

---

**⛔ User xác nhận discovery trước khi viết full agent docs?** (OK / sửa / thêm path)
