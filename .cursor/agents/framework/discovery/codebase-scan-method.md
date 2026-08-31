# Codebase scan — phương pháp nhánh dóng (portable)

> Agent **không đoán** file — quét có hệ thống theo manifest, ghi **bằng chứng** (path + dòng) vào scan report.

---

## 0. Chuẩn bị

1. Xác định **repo root** = parent của `.cursor/`
2. Đọc `.cursor/agents/projects/{projectId}/manifest.yaml`
3. Parse **Screen ID** (6 ký tự: `{ScreenId}`):
   - `routeModule` = 3 ký tự đầu lowercase → `qmf`
   - `num` = 3 số cuối → `003`
   - `screenFolder` = toàn bộ lowercase → `{screenId}`
   - `route` → `/qmf/003`

Nếu ID không khớp pattern → **hỏi user**, không suy diễn.

---

## 1. Sơ đồ nhánh dóng

```
                    Screen ID
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
   [Branch FE]    [Branch FE-API]  [Branch BE]
        │               │               │
   pages/templates  endpoint.ts    @Path grep
   store/vuex       api/*.ts       WebService
        │               │               │
        └───────────────┴───────────────┘
                        │
                        ▼
              [Merge & trace]
              FE path → ENDPOINTS key
              → full @Path → WS class
              → Finder/Handler → Entity
                        │
                        ▼
                 scan-report.md
```

**Nguyên tắc:** Mỗi nhánh trả về `found | not_found | partial` + danh sách file. Nhánh con chỉ mở khi nhánh cha có manh mối.

---

## 2. Branch FE — UI & state

Thứ tự (dừng sớm nếu `found`):

| Step | Path (từ manifest) | Tìm gì |
|------|---------------------|--------|
| F1 | `{feRoot}/{pages}` | `index.vue`, route meta |
| F2 | `{feRoot}/{templates}` | Components chính |
| F3 | `{feRoot}/{store}` | Vuex module, actions, `*.i.ts` |
| F4 | api candidates | HTTP wrapper functions |
| F5 | `{feRoot}/{endpoints}` | Block `// {screenFolder}` → ENDPOINTS keys |

**Lệnh gợi ý:**

```bash
# Từ repo root
rg -l "{screenFolder}" {feRoot}/src --glob "*.{vue,ts}"
rg -n "// {screenFolder}" {feRoot}/src/api/endpoint.ts
```

Ghi: ENDPOINTS key, HTTP method (nếu có trong api file), path string.

---

## 3. Branch BE — API & DDD

### 3.1 Từ FE → path segments

Từ mỗi path trong ENDPOINTS (vd. `/ctx/pr/shared/notificationoutput/treeview`):

- Lấy segment đặc trưng (2–3 token cuối): `notificationoutput`, `treeview`
- Grep BE: `rg "notificationoutput" {beRoot} --glob "*WebService.java"`

### 3.2 WebService → Application

Với mỗi `*WebService.java` hit:

| Layer | Cách tìm |
|-------|----------|
| WS | File hit — ghi `@Path`, method JAX-RS |
| App | `@Inject` → `*Finder`, `*CommandHandler` trong cùng WS |
| Dom | Mở Finder — import domain, repository interface |
| Infra | `*RepositoryImpl`, `@Entity` class name |

```bash
rg -n "@Path" {beRoot} --glob "*WebService.java" -g "*{keyword}*"
rg -n "class.*Finder|class.*CommandHandler" {beRoot} --glob "*.java"
```

### 3.3 Prefix classification

| Path bắt đầu | Module hint |
|--------------|-------------|
| `ctx/pr/` | `pr.ctx.*.ws` |
| `file/` | `pr.file.*.ws` |
| `port/ctx/pr/` | port API — uk.com, không nhầm Nuxt |

Chi tiết stack: [../stack/uk-monorepo/uk-monorepo-api-conventions.md](../stack/uk-monorepo/uk-monorepo-api-conventions.md)

---

## 4. Merge — API inventory draft

Điền bảng (→ `api-inventory.template.md`):

| # | ENDPOINTS key | HTTP | Full path | WebService | Finder/Handler | Module | FE file |

**Domino:** Nếu API thuộc `pr.file` → ghi chú cross-module (risk-matrix sau).

---

## 5. Gradle modules (nhánh phụ)

Từ danh sách module BE đã chạm:

```bash
rg "test{ScreenId}|test{ScreenId}" {gradleBuild}
```

Nếu chưa có task → Phase 0.6 thêm theo [gradle-test-guide.md](../stack/uk-monorepo/gradle-test-guide.md).

---

## 6. Output bắt buộc

Tạo (tạm hoặc trong `screens/{screenId}/`):

- `scan-report.md` từ [scan-report.template.md](../templates/scan-report.template.md)

**Trạng thái:**

| Coverage | Ý nghĩa |
|----------|---------|
| `full` | FE + BE + ≥1 API mapped end-to-end |
| `partial` | FE only hoặc BE only — **hỏi user** trước Phase 0 |
| `empty` | Không tìm thấy — verify Screen ID / manifest paths |

---

## 7. Sau discovery

1. Present scan report cho user
2. User OK → [new-screen-bootstrap.md](../process/new-screen-bootstrap.md) (copy templates, điền workflow)
3. Registry `planned` → `ready` khi checklist Phase 0 xong

**Cấm:** viết `*Test.java` trong discovery / Phase 0.

---

## 8. Script vs agent thủ công

| Cách | Khi dùng |
|------|----------|
| `scripts/scan-screen.sh -ScreenId QMD005` | Discovery nhanh (bash / Git Bash) |
| `scripts/scan-screen.sh QMD005` | Linux/macOS |
| Agent grep + Read | Luôn valid — script là accelerator |

Agent **phải** verify script output bằng đọc file — không tin blind.
