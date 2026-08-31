# uk-monorepo — API & FE conventions (financial-app)

> **Đọc khi:** Phase 0 discovery · BA scope · Coder sửa view / WS / vue-ui component.  
> Kiến trúc: [overview.md](../../../projects/financial-app/overview.md) · [fn-sceen/ARCHITECTURE.md](../../../fn-sceen/ARCHITECTURE.md)

---

## 1. Runtime URL

| Môi trường | URL mẫu |
|------------|---------|
| Dev gateway | `http://localhost:8085/nts.uk.{product}.web/view/{module}/{screen}/a/` |
| Spring API | `http://localhost:8082/...` (proxied qua dev-proxy) |

Product webapps: `fn`, `com`, `at` — xem `webapps.manifest.json`.

---

## 2. Frontend — uk.vue hub

```
uk.vue/src/main/webapp/
├── vue-ui/src/vue/          ← Component lib (Nts*, TGrid, …)
├── screen-runtime/          ← Boot screen, router, __viewContext
└── build/                   ← Vite, ports.json, uk CLI

{webapp}/.../webapp/view/{module}/{screen}/a/
├── index.vue
└── {screen}.a.vm.ts         ← ScreenModel @Bean
```

| Layer | Agent rule |
|-------|------------|
| **vue-ui** | Sửa component dùng chung — regression nhiều màn |
| **view/** | Sửa một màn — scope BA hẹp |
| **screen-runtime** | Routing/boot — chỉ khi bug infrastructure |

**UK CLI:** `cd uk.vue/src/main/webapp && npm run uk -- screen build {module}`

---

## 3. Backend — layer (nts.uk.ctx.*)

```
ws (@RestController / WebService)
  → app (@Service command/query)
  → dom (entity, repository interface)
  → infra (JPA *RepositoryImpl)
```

| Layer | Package ví dụ |
|-------|---------------|
| Platform | `nts.arc.*`, `application.*` trong `uk.core` |
| Context | `nts.uk.ctx.{ctx}.{dom,app,infra,ws}` |

**Gradle enforce:** dom ← app ← ws; infra → dom. Không sửa `nts.arc` trừ task platform.

---

## 4. Agent rules

- Bug **một màn** → trace `view/.../index.vue` + `*.vm.ts` + WS gọi từ VM trước
- Bug **component catalog** (demo) → có thể chỉ `vue-ui` — ghi rõ trong BA
- Port/gateway: `ports.json`, `dev-proxy` — không đoán port
- Locale VN: `uk.vue/.../locale/vi.ts`

---

## 5. Build & test

```powershell
.\gradlew runBe -PukSpringModules=all   # T1
.\gradlew runFe                          # T2
.\gradlew compileJava            # backend
cd uk.vue/src/main/webapp; npm run vite:common
```

Chi tiết test task theo màn: [gradle-test-guide.md](./gradle-test-guide.md)
