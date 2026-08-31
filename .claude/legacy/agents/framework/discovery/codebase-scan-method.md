# Codebase scan — phương pháp nhánh dóng (portable)

> Agent **không đoán** file — quét có hệ thống theo manifest, ghi **bằng chứng** (path + dòng) vào scan report.

---

## 0. Chuẩn bị

1. Xác định **repo root** = parent của `.claude/`
2. Đọc `.claude/skills/agents/projects/{projectId}/manifest.yaml`
3. Parse **Screen key** dạng `{webapp}-{module}-{num}` (vd. `com-demo-001`):
   - `webapp` = phần đầu (`com`/`fn`/`at`) → tra `manifest.webapps[].path`
   - `module` = phần giữa → `demo`
   - `num` = phần cuối → `001`
   - `viewPath` = `{webappPath}/view/{module}/{num}/a`

Nếu key không khớp pattern → **hỏi user**, không suy diễn.

---

## 1. Sơ đồ nhánh dóng

```
                    Screen key
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
   [Branch FE-view]  [Branch vue-ui]  [Branch BE]
        │               │               │
   index.vue        component dùng   @RestController
   *.vm.ts            chung          grep
        │               │               │
        └───────────────┴───────────────┘
                        │
                        ▼
              [Merge & trace]
              index.vue → *.vm.ts (REST call)
              → @RestController → @Service → repository → entity
                        │
                        ▼
                 scan-report.md
```

**Nguyên tắc:** Mỗi nhánh trả về `found | not_found | partial` + danh sách file. Nhánh con chỉ mở khi nhánh cha có manh mối.

---

## 2. Branch FE — view & ScreenModel

Thứ tự (dừng sớm nếu `found`):

| Step | Path (từ manifest) | Tìm gì |
|------|---------------------|--------|
| F1 | `{viewPath}/index.vue` | Shell view, `getModel(screenId)` |
| F2 | `{viewPath}/*.vm.ts` | ScreenModel `@Bean`, state, method gọi API |
| F3 | `uk.vue/.../vue-ui/src/vue/**` | Component dùng chung được import trong view |

**Lệnh gợi ý:**

```bash
# Từ repo root
rg -l "{module}/{num}" {webappPath} --glob "*.{vue,ts}"
rg "ScreenModel|@Bean" {webappPath}/view/{module}/{num}/a --glob "*.vm.ts"
```

Ghi: REST call (URL, method) tìm thấy trong `*.vm.ts`.

---

## 3. Branch BE — API & DDD

### 3.1 Từ FE → path segments

Từ mỗi REST call tìm thấy trong `*.vm.ts` (vd. `/nts.uk.ctx.{ctx}/{resource}`):

- Lấy segment đặc trưng (2–3 token cuối): `{resource}`
- Grep BE: `rg "{resource}" {beRoot} --glob "*WebService.java"`

### 3.2 WebService → Application

Với mỗi `*WebService.java` hit:

| Layer | Cách tìm |
|-------|----------|
| ws | File hit — ghi `@RestController`, `@RequestMapping`/`@PostMapping`/`@GetMapping` |
| app | `@Service` command/query được gọi từ ws (cùng package `nts.uk.ctx.{ctx}.app`) |
| dom | entity, repository interface (`nts.uk.ctx.{ctx}.dom`) |
| infra | `*RepositoryImpl` (JPA, `nts.uk.ctx.{ctx}.infra`) |

```bash
rg -n "@RestController|@RequestMapping" {beRoot} --glob "*WebService.java" -g "*{keyword}*"
rg -n "@Service|class.*RepositoryImpl" {beRoot} --glob "*.java"
```

### 3.3 Webapp classification

| Webapp | Package hint |
|--------|---------------|
| `com` | `nts.uk.ctx.{ctx}.*` trong `uk.com` |
| `fn` | `nts.uk.ctx.{ctx}.*` trong `uk.fn` |
| `at` | `nts.uk.ctx.{ctx}.*` trong `uk.at` |
| Platform | `nts.arc.*`, `application.*` trong `uk.core` — chỉ đụng khi task thực sự platform |

Chi tiết stack: [../stack/uk-monorepo/uk-monorepo-api-conventions.md](../stack/uk-monorepo/uk-monorepo-api-conventions.md)

---

## 4. Merge — API inventory draft

Điền bảng (→ `api-inventory.template.md`):

| # | VM call (`*.vm.ts`) | HTTP | Full path | WebService | Service/Handler | Module | FE file |

**Domino:** Nếu API dùng chung nhiều màn (vd. qua `vue-ui`) → ghi chú cross-screen (risk-matrix sau).

---

## 5. Gradle modules (nhánh phụ)

Từ danh sách module BE đã chạm:

```bash
./gradlew :uk.vue:listScreenBuildTasks
rg "test{ScreenId}" {gradleBuild}
```

`test{ScreenId}` **không bắt buộc** với mọi màn trong stack này (khác uk.pr) — nếu chưa có task riêng, dùng `npm test` / module test theo [gradle-test-guide.md](../stack/uk-monorepo/gradle-test-guide.md), không block Phase 0.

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
| `scripts/scan-screen.sh -ScreenId com-demo-001` | Discovery nhanh (bash / Git Bash) |
| `scripts/scan-screen.sh com-demo-001` | Linux/macOS |
| Agent grep + Read | Luôn valid — script là accelerator |

Agent **phải** verify script output bằng đọc file — không tin blind.
