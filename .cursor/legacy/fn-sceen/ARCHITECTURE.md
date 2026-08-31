# UK Monorepo — Lưu đồ kiến trúc (Spring Boot + Vue)

Tài liệu mô tả **kiến trúc hiện tại** sau refactor: một JVM platform dev, FE hub tập trung, bounded context tách layer, WAR product khi deploy.

---

## 1. Tổng quan monorepo

```mermaid
flowchart TB
    subgraph SSOT["Nguồn cấu hình (SSOT)"]
        M["webapps.manifest.json"]
        P["build/config/ports.json"]
        G["gradle/uk-*.gradle"]
    end

    subgraph Platform["Platform — dùng chung"]
        CORE["uk.core<br/>Spring Boot + nts.arc"]
        VUE["uk.vue<br/>FE hub + screen-runtime"]
    end

    subgraph Products["Product WAR (uk.com/uk.at gộp vào uk.fn ngày 2026-07-27)"]
        FN["nts.uk.fn.web<br/>contexts: ffr, func"]
    end

    subgraph Ctx["Bounded context (auto-discover)"]
        DOM["*.dom"]
        APP["*.app"]
        INF["*.infra"]
        WS["*.ws"]
        PUB["*.pub / pubimp / ac"]
    end

    subgraph Shr["Public API jar"]
        SHR_FN["nts.shr.fn"]
    end

    M --> Products
    M --> Platform
    CORE --> Products
    VUE --> Products
    Ctx --> Products
    Shr --> Products

    REPO[("uk.repo<br/>JAR publish")]
    BUILD[("uk.build<br/>*.war")]
    CORE --> REPO
    VUE --> REPO
    Shr --> REPO
    Products --> BUILD
```

| Thư mục | Vai trò |
|---------|---------|
| `uk.core` | Backend platform: `PlatformApplication`, `application.*`, framework `nts.arc.*` |
| `uk.vue` | FE hub: `vue-ui` (component lib), `screen-runtime`, Vite build, dev-proxy |
| `uk.fn/` | Product duy nhất: `fn.web` (WAR) + `fn.ctx/` (Java ctx: ffr, func) + `shr/` — `uk.com`/`uk.at` đã gộp vào đây và xoá ngày 2026-07-27 |
| `uk.repo` | Maven local — JAR arc/hub/shr (tùy chọn `-PukUseRepoArtifacts=true`) |
| `uk.build` | Output WAR (generated, không commit) |
| `gradle/` | Convention wiring — **sửa build ở đây, không rải logic** |

---

## 2. Luồng runtime

### 2.1 Dev hàng ngày (khuyến nghị)

```mermaid
sequenceDiagram
    participant B as Browser :8085
    participant GP as dev-proxy<br/>uk.vue
    participant SP as Spring Boot<br/>uk.core :8082
    participant VT as Vite HMR<br/>per screen

    B->>GP: GET /nts.uk.fn.web/view/...
    GP->>SP: proxy API + static fallback
    GP->>VT: proxy FE assets (dev)
    SP->>SP: nts.arc filters + ctx ws
    SP-->>B: JSON / HTML shell
```

```powershell
.\gradlew runBe -PukSpringModules=all   # T1 — Spring :8082
.\gradlew runFe                          # T2 — Vite + gateway :8085
```

**Một Spring JVM** (`uk.core`) load mọi `nts.uk.ctx.*` theo `-PukSpringModules` (mặc định `all` = fn + com + …).

### 2.2 WAR / multi-JVM (giống prod gần hơn)

```mermaid
flowchart LR
    B[Browser :8085]
    GP[dev-proxy]

    B --> GP
    GP --> W1["fn.war :8082"]
    GP --> W2["com.war :8089"]
    GP --> W3["at.war :8083"]

    W1 --> C1[uk.core classes]
    W1 --> R1[runtimeOnly ctx ffr.*]
    W2 --> C2[uk.core classes]
    W2 --> R2[runtimeOnly ctx basic.* sys.auth.*]
```

```powershell
.\gradlew buildUkWars
npm run uk -- module proxy   # trong uk.vue/src/main/webapp
```

Port SSOT: `uk.vue/src/main/webapp/build/config/ports.json`.

---

## 3. Backend — phân tầng logic

```mermaid
flowchart TB
    subgraph Boot["Spring Boot entry"]
        PA["PlatformApplication<br/>scan: application, nts.arc, nts.uk.ctx"]
    end

    subgraph AppCfg["application.* (platform config)"]
        DEV["config/dev — Vite, gateway, profile"]
        WEB["web/advice — WebExceptionHandler"]
        NAV["web/navigation — ProgramsManager (com)"]
    end

    subgraph Arc["nts.arc — common library (không prefix Arc trên class)"]
        CTX["context — AppContext, filter"]
        SPR["spring/boot — WebConfiguration, Security, Quartz…"]
        LINF["layer/infra/data — JpaRepository, CommandProxy"]
        LWS["layer/ws — JSON, exception"]
        PRIM["primitive + validate"]
        TASK["task — async, schedule"]
        I18N["i18n"]
    end

    subgraph CtxLayer["nts.uk.ctx.{name}.* — nghiệp vụ"]
        direction TB
        D["dom — entity, repository interface, domain service"]
        A["app — @Service command/query"]
        I["infra — JPA impl, external"]
        W["ws — @RestController WebService"]
        PU["pub / pubimp / ac — cross-ctx API"]
    end

    PA --> AppCfg
    PA --> Arc
    PA --> CtxLayer
    W --> A
    A --> D
    I --> D
```

### Quy tắc phụ thuộc layer (Gradle tự enforce)

| Layer | Phụ thuộc | Ghi chú |
|-------|-----------|---------|
| `dom` | `uk.core` | Không Spring web, không JPA impl |
| `app` | `dom` | `@Service`, `@Transactional` |
| `infra` | `dom` | Entity JPA, `*RepositoryImpl` |
| `ws` | `app`, `dom` | REST endpoint mỏng → gọi app |
| `pub` | `dom` | Interface public |
| `pubimp` | `pub`, `app` | Implement pub |
| `ac` | adapter cross-module | Hiếm dùng |

### uk.core — Java 21 runtime model (refactor 2026)

Platform `uk.core` chạy **Java 21** + **Spring Boot 4** với các thay đổi lõi:

| Concern | Cơ chế | Chi tiết |
|---------|--------|----------|
| Request/session/user/webApp | `ScopedValue` (`ArcScopedValues`) | Thay `ThreadLocal`; propagate async/Quartz |
| Spring request beans | `CdiRequestContext` / `CdiSessionContext` | `@RequestScope` / `@SessionScope` |
| Config `arc.*` | `ArcProperties` + `@ConfigurationPropertiesScan` | [P9](uk-core-refactor/P9-spring-boot-config.md) |
| Runtime flags | `ArcRuntimeSettings` | Thay `ServerSystemProperties` |
| Time wire | `GeneralDateTimeWire` / `GeneralDateWire` | Giữ JSON/DB contract |
| Persistence | `ArcFieldHandles` + `JpaEntityMetadata` | MethodHandles |
| Filter chain | `ArcWebFilterOrder` (0–7) | `WebConfiguration` |
| Observability | Micrometer + MDC + Actuator | [P2](uk-core-refactor/P2-observability.md) |

Index P1–P10: [docs/uk-core-refactor/README.md](uk-core-refactor/README.md)  
ArchUnit: `./gradlew :uk.core:test --tests "nts.arc.architecture.*"`

**Profile ctx trên WAR** (`-PukCtxProfile=`):

| Profile | Layers load | Khi nào |
|---------|-------------|---------|
| `dev` | dom, app, infra, ws, pub, pubimp | `bootRun`, dev |
| `minimal` | dom, app, ws | Test nhanh, in-memory repo |
| `full` | + ac | `bootWar`, publish |

---

## 4. Frontend — uk.vue hub

```mermaid
flowchart TB
    subgraph Hub["uk.vue/src/main/webapp"]
        VUI["vue-ui/<br/>Nts*, TGrid, datepicker, locale/vi.ts"]
        SR["screen-runtime/<br/>boot screen, router, navigation"]
        BL["build/<br/>vite, uk CLI, ports.json"]
    end

    subgraph Out["Build output"]
        CB["common.bundle.js/css"]
        DS["dist-runtime/"]
        SCR["dist/ per screen"]
    end

    subgraph Views["Product views"]
        VFN["uk.fn/.../view/ffr/**"]
        VCOM["uk.com/.../view/demo/**"]
        VAT["uk.at/.../view/hbm/**"]
    end

    VUI --> CB
    SR --> DS
    BL --> SCR
    Views --> SCR
    CB --> WAR["WAR fe-common sync"]
    DS --> WAR
```

| Package | Maintain |
|---------|----------|
| `vue-ui/src/vue/controls` | Component KO → Vue (`NtsDatePicker`, …) |
| `vue-ui/src/vue/tgrid` | Grid inline edit, filter |
| `vue-ui/src/locale/vi.ts` | **Chuỗi UI tiếng Việt** (datepicker, lỗi, …) |
| `vue-ui/src/vue/style` | `common.bundle.css` — L1 shims + theme |
| `screen-runtime` | Khởi động màn hình, `__viewContext`, AJAX |

Locale datepicker: `build/vendor/datepicker.vi-VN.js` + `datepicker-vi-labels.ts` (header **Tháng M năm YYYY**).

---

## 5. Luồng request API (logic)

```mermaid
sequenceDiagram
    participant FE as Vue screen
    participant F as AppContextFilter
    participant WS as *WebService
    participant APP as *CommandHandler / Finder
    participant DOM as Domain + Repository
    participant JPA as CommandProxy / JpaRepository

    FE->>WS: POST /ctx/.../register
    F->>F: AppContext ← session/header
    WS->>APP: handle(command)
    APP->>DOM: domain logic
    APP->>JPA: repository.save / query
    JPA-->>FE: JSON (hoặc WebExceptionHandler nếu lỗi)
```

- **Command**: class `@Service` trong `*.app` (không còn skeleton `CommandHandler` arc).
- **Query**: `*Finder` trong `*.app.find`.
- **Audit tenant**: `TenantJpaEntity.applyInsertMeta()` / `dirtying()` qua `TenantJpaHelper`

---

## 6. Hướng dẫn Leader — thêm product webapp mới (fn / com / at)

> **Mục tiêu:** thêm một product mới (ví dụ `hr`) vào monorepo mà **không sửa** `settings.gradle`, `uk-webapp.gradle`, hay logic build rải rác.  
> **SSOT:** `uk.vue/webapps.manifest.json` — mọi Gradle task / dev stack đọc từ đây.

### 6.0 Lưu đồ tích hợp (build + dev)

```mermaid
flowchart TB
    subgraph Leader["Leader chỉnh tay (một lần)"]
        L1["① webapps.manifest.json<br/>+ entry id: hr"]
        L2["② uk.hr/hr.web/nts.uk.hr.web<br/>+ view/ + Java boot"]
        L3["③ uk.hr/hr.ctx/... optional<br/>bounded context layers"]
        L4["④ uk.hr/shr/nts.shr.hr optional<br/>pub API jar"]
        L5["⑤ locator.ts — WEB_APP_NAME + WebAppId"]
        L6["⑥ application-hr.properties"]
        L7["⑦ ports.json — webapps.hr"]
        L8["⑧ ProgramsManager.java<br/>nếu có menu / routing"]
    end

    subgraph Auto["Tự động sau sync / Gradle"]
        A1["uk-settings-modules.gradle<br/>include :nts.uk.hr.web"]
        A2["uk-webapp.gradle convention<br/>ctx deps, WAR, fe-common sync"]
        A3["npm run uk -- sync<br/>routing-graph.generated.ts<br/>ts-config-modules/hr.json"]
        A4[":uk.vue:screenBuildForWebApp_hr<br/>screenBuild_hr_* tasks"]
        A5["runBe / platformRuntime<br/>load hr khi -PukSpringModules"]
    end

    subgraph Verify["Xác nhận"]
        V1["./gradlew listModules"]
        V2["./gradlew :uk.vue:listScreenBuildTasks"]
        V3["./gradlew runBe -PukSpringModules=hr"]
        V4["npm run uk -- platform"]
    end

    L1 --> A1
    L1 --> A2
    L2 --> A3
    L3 --> A2
    L8 --> A3
    L1 --> A4
    L1 --> A5
    A3 --> V2
    A5 --> V3
    V1 --> V4
```

### 6.1 Checklist nhanh (copy cho ticket Jira)

| # | Việc | File / thư mục | Ai |
|---|------|----------------|-----|
| 1 | Khai báo webapp | `uk.vue/webapps.manifest.json` | Leader |
| 2 | Tạo WAR module | `uk.{id}/{id}.web/nts.uk.{id}.web/` | Dev BE |
| 3 | Tạo ctx (nếu có BE nghiệp vụ) | `uk.{id}/{id}.ctx/{ctx}/nts.uk.ctx.*.{dom,app,infra,ws}/` | Dev BE |
| 4 | Tạo shr (nếu module khác import API) | `uk.{id}/shr/nts.shr.{id}/` | Dev BE |
| 5 | URL / routing FE | `vue-ui/src/request/locator.ts` → `WEB_APP_NAME`, `WebAppId` | Dev FE |
| 6 | Spring profile metadata | `uk.core/.../application-{id}.properties` | Dev BE |
| 7 | Port dev/prod | `uk.vue/.../build/config/ports.json` → `webapps.{id}` | Leader |
| 8 | Menu / program registry | `ProgramsManager.java` (owner: COM theo manifest) | Dev BE |
| 9 | Codegen + IDE tsconfig | `npm run uk -- sync` (trong `uk.vue/src/main/webapp`) | Dev |
| 10 | Smoke test | `./gradlew runBe` + `runFe -PukSpringModules={id}` | QA / Dev |

**Không cần sửa:** `settings.gradle.kts`, `gradle/uk-webapp.gradle`, `uk.vue/build.gradle.kts`, `dev-proxy.cjs` (đọc manifest + `WEB_APP_NAME`).

---

### 6.2 Bước chi tiết — ví dụ `hr`

#### ① `webapps.manifest.json`

Thêm vào mảng `webapps` (copy từ `at` nếu chưa có ctx, hoặc `fn` nếu có ctx):

```json
{
  "id": "hr",
  "module": "uk.hr/hr.web/nts.uk.hr.web",
  "gradleModule": "nts.uk.hr.web",
  "appName": "nts.uk.hr.web",
  "viewRelativePath": "src/main/webapp/view",
  "javaRelativePath": "src/main/java",
  "vuePipeline": true,
  "contexts": ["payroll"],
  "description": "HR — màn hình payroll/* + ctx payroll"
}
```

| Field | Ý nghĩa |
|-------|---------|
| `id` | Token ngắn — dùng trong `-PukSpringModules=hr`, profile Spring `dev,hr` |
| `gradleModule` | Tên Gradle `:nts.uk.hr.web` (pattern `nts.uk.{id}.web`) |
| `module` | Đường dẫn thư mục từ repo root |
| `contexts[]` | Bounded context load vào WAR (`uk-webapp.gradle` → `runtimeOnly`) |
| `vuePipeline` | `true` = build FE qua hub `uk.vue` |

#### ② Cây thư mục product

```
uk.hr/
├── hr.web/nts.uk.hr.web/
│   ├── build.gradle.kts          ← /** Auto-configured: gradle/uk-webapp.gradle */
│   ├── tsconfig.json             ← @generated sau sync (extends hub)
│   └── src/main/
│       ├── java/application/...  ← navigation, config riêng product (nếu cần)
│       └── webapp/view/          ← màn hình Vue: view/payroll/001/a/...
├── hr.ctx/payroll/               ← optional
│   ├── nts.uk.ctx.payroll.dom/
│   ├── nts.uk.ctx.payroll.app/
│   ├── nts.uk.ctx.payroll.infra/
│   └── nts.uk.ctx.payroll.ws/
└── shr/nts.shr.hr/               ← optional — publish pub API
    └── build.gradle.kts
```

**Ctx layer:** tạo folder `nts.uk.ctx.{name}.{dom|app|infra|ws|pub|pubimp|ac}` — `uk-settings-modules.gradle` **tự quét**, không sửa settings.

#### ③ Spring profile — `uk.core/src/main/resources/application-hr.properties`

```properties
# webapp hr — metadata (id=hr trong manifest)
spring.application.name=uk.hr
arc.application.name=nts.uk.hr.web
arc.web-app.default-id=hr
```

Profile kích hoạt khi dev: `dev,platform,hr` (nhiều webapp) hoặc `dev,hr` (một webapp) — Gradle tự ghép qua `ukSpringProfilesForWebApps`.

#### ④ FE URL — `vue-ui/src/request/locator.ts`

```typescript
export type WebAppId = 'comjs' | 'com' | ... | 'hr' | 'fn';

export const WEB_APP_NAME: Record<WebAppId, string> = {
  // ...
  hr: 'nts.uk.hr.web',
  fn: 'nts.uk.fn.web',
};
```

Quy ước URL: `http://localhost:8085/nts.uk.hr.web/view/{module}/{screen}/`

#### ⑤ Port — `build/config/ports.json`

Thêm `hr` vào **mỗi** environment (`local`, `dev`, `prod`):

```json
"webapps": {
  "fn": { "springPort": 8082 },
  "com": { "springPort": 8082 },
  "at": { "springPort": 8082 },
  "hr": { "springPort": 8082 }
}
```

Dev unified: mọi webapp dùng **một** Spring `:8082`; gateway `:8085` route theo prefix `/{appName}/`.

#### ⑥ ProgramsManager (khi có menu / màn hình)

Registry SSOT nằm tại module owner trong manifest (`programsRegistry` → hiện tại **COM**):

1. Mở `uk.com/.../ProgramsManager.java`
2. Thêm `Program` với `WebAppId.HR`, `programId`, `pPath` = `/view/payroll/001/...`
3. Tạo `@Bean` screen trong `uk.hr/.../view/...`

**Không** liệt kê từng màn trong `webapps.manifest.json` — chỉ khai báo webapp; màn hình do ProgramsManager + codegen.

#### ⑦ Sync codegen (bắt buộc sau bước ⑤⑥)

```bash
cd uk.vue/src/main/webapp
./gradlew :uk.vue:feEnsureBundledNode   # lần đầu
npm run uk -- sync
```

Sinh ra (không sửa tay):

- `screen-runtime/types/routing-graph.generated.ts`
- `build/typescript/ts-config-modules/hr.json`
- `uk.hr/.../tsconfig.json` (extends hub)
- Các `*.generated.ts` routing / screen VM

#### ⑧ Build & chạy dev

```bash
# Build FE cho webapp mới
./gradlew :uk.vue:screenBuildForWebApp_hr

# Dev stack chỉ hr
./gradlew runBe -PukSpringModules=hr

# Dev stack fn + hr
./gradlew runBe -PukSpringModules=fn,hr

# WAR
./gradlew buildModule -PukWebApp=hr
```

#### ⑨ Kiểm tra Gradle đã nhận module

```bash
./gradlew listModules
./gradlew :uk.vue:listScreenBuildTasks | findstr hr
npm run uk -- platform          # in URL demo + module list
npm run uk -- verify-architecture
```

---

### 6.3 Thêm bounded context vào webapp **đã có** (không tạo product mới)

```mermaid
flowchart LR
    A["Tạo uk.fn/fn.ctx/payroll/<br/>nts.uk.ctx.payroll.{dom,app,infra,ws}"] --> B["Thêm payroll vào<br/>contexts[] của fn trong manifest"]
    B --> C["Gradle auto-include ctx"]
    C --> D["Viết dom → app → ws"]
```

Pattern code giống `ffr` / `basic` — xem `uk.fn/fn.ctx/ffr/` hoặc `uk.com/com.ctx/basic/`.

---

### 6.4 Thêm màn hình Vue (trong webapp có sẵn)

```mermaid
flowchart LR
    P["ProgramsManager.java<br/>+ Program entry"] --> S["npm run uk -- sync"]
    S --> V["view/{module}/{screen}/a/<br/>index.vue + *.vm.ts"]
    V --> B["npm run uk -- screen build {module}<br/>hoặc gradlew screenBuildAll"]
    B --> D["runBe + runFe"]
```

Cấu trúc tối thiểu:

```
view/payroll/001/a/
  index.vue             ← template (vm.*); modal gọi setupView()
  payroll001.a.vm.ts    ← @Bean ScreenModel — init / mount / destroy
  payroll001.a.style.css
```

**Bean / MVVM (screen-runtime):**

| Khái niệm | Chi tiết |
|-----------|----------|
| Entry | `*.vm.ts` — class `ScreenModel` + `@Bean({ path })` hoặc `defineScreenBean()` |
| View | `index.vue` — chỉ template; logic qua `getModel(screenId)` sau khi bean load |
| Modal phụ | `@Bean({ registerOnly: true })` — lifecycle + constraints qua `registerScreenView`; mở bằng `ScreenDialog` |
| Prod assets | `screen-asset-manifest.json` — key `module/screen/id` (vd. `ffr/001/a`), JS/CSS `assets/{id}.js` |
| Dev load | `screen-dev-loaders.generated.ts` — dynamic import `@view/.../index.vue` + `*.vm.ts` |
| Sync | `npm run uk -- sync` — catalog, manifest, dev-loaders, routing graph |

Không còn file `*.main.ts` — bootstrap tự động từ `@Bean` (`autoMount`, mặc định true cho màn chính).

**Convention MVVM (chi tiết):** [`uk.vue/.../screen-runtime/docs/MVVM.md`](../../uk.vue/src/main/webapp/screen-runtime/docs/MVVM.md)

| Binding | Dùng khi |
|---------|----------|
| `vm.field` | Template bind mặc định |
| `vmModel(vm, key)` | Child component cần v-model prop |
| `getVmRaw(vm)` | Template ref gán vào field VM |
| Modal | Instance VM mới mỗi lần mở (`registerOnly`) |
| Registration | `defineScreenRegistration()` + `@Bean(REG)` — tách khỏi ViewModel class |

Scaffold nhanh: `npm run uk -- scaffold payroll/001 a` (nếu có trong CLI).

---

### 6.5 Trạng thái hiện tại (2026-07-27 — chỉ còn 1 webapp)

`uk.com` (ctx `basic`/`sys.auth` + demo catalog FE) và `uk.at` (màn `hbm/001/a`) đã gộp toàn bộ
vào `uk.fn` rồi xoá — chi tiết trong `PlatformApplication`/`webapps.manifest.json` sync log.
Hiện tại chỉ có **1 webapp**: `fn` (`contexts: ["ffr","func"]`, ProgramsManager owner = fn,
`view/{ffr,fov,frp,frs,fst,fse,func,demo,hbm}/**`, `nts.shr.fn`).

**Product mới đơn giản nhất:** copy cấu trúc `uk.fn/fn.web` (bỏ context/view riêng, chỉ giữ
`FnServletInitializer`-style skeleton) — `uk.at` không còn tồn tại để làm template tham chiếu.

---

## 7. Sửa & bảo trì — checklist

| Việc cần làm | Chạm vào |
|--------------|----------|
| Sửa framework dùng chung | `uk.core/.../nts/arc/**`, `application/config/**` |
| Sửa nghiệp vụ một ctx | `uk.{x}/{x}.ctx/{ctx}/**` — **không** sửa arc nếu không cần |
| Sửa UI component / locale VN | `uk.vue/.../vue-ui/**`, `locale/vi.ts` |
| Sửa port / gateway | `ports.json`, `gradle/uk-fe-tasks.gradle` (`killDevPorts`), `dev-proxy.cjs` |
| Sửa dependency ctx | `gradle/uk-module.gradle`, `uk-webapp.gradle` |
| Publish JAR cho CI khác | `./gradlew publishUkRepo` |
| Profile Spring dev | `application-dev.properties`, `-PukSpringModules=fn,com` |

### Không còn trong kiến trúc mới (bỏ qua khi đọc code cũ)

- Multi-datasource JDBC shim, `ParameterizedQuery`, export framework arc
- CQRS skeleton `CommandHandler` / `LazyValue` trong arc
- Tiền tố class `Arc*` (đã rename → `AppContext`, `WebConfiguration`, …)
- FE `base.css` L0 bắt buộc — thay bằng `common.bundle.css` + shims

---

## 8. Lệnh thường dùng

| Mục đích | Lệnh |
|----------|------|
| Dev full stack | T1: `.\gradlew runBe -PukSpringModules=all` · T2: `.\gradlew runFe` |
| Chỉ backend | `.\gradlew runBe -PukSpringModules=fn` |
| Compile all Java | `.\gradlew compileJava` |
| Build 1 WAR | `.\gradlew buildModule -PukWebApp=fn` |
| Build FE hub | `cd uk.vue/src/main/webapp && npm run vite:common` |
| UK CLI | `npm run uk -- <cmd>` (module / screen / sync) |

---

## 9. Sơ đồ phụ thuộc Gradle (rút gọn)

```mermaid
flowchart BT
    subgraph War["nts.uk.*.web"]
        WAR_MOD[WAR module]
    end

    UKC[uk.core]
    UKV[uk.vue vueWebOut]
    CTX[nts.uk.ctx.* layers]
    SHR[nts.shr.* compileOnly]

    WAR_MOD --> UKC
    WAR_MOD --> UKV
    WAR_MOD --> CTX
    WAR_MOD -.-> SHR

    UKC --> ARC[nts.arc + application]
    CTX --> UKC
```

---

*Tài liệu này thay thế lưu đồ legacy (multi-app EJB, arc cache, export SQL). Cập nhật khi đổi `webapps.manifest.json` hoặc convention Gradle.*
