---
name: screen-agent
description: >-
  Điều phối task gắn màn hình: Discovery ↁEBA ↁEGATE ↁECoder ↁEReview ↁETest.
  Dùng khi screen key / AGENT.md / registry (Lane D). Do not use for Vue CSS/layout polish
   Ethat is /fn-fix + LAW.md.
---

# screen-agent  Eorchestrator (SSOT)

> **Mọi kiến thức agent học được** ↁEghi **vào skill** (file này hoặc skill phase) + **Nhật ký**.
> **Cấm** tạo `.md` rải trong `view/`, `uk.fn`, root, `screen-runtime/docs/` mới, v.v.

| Được | Cấm |
|------|-----|
| Sửa skill + Nhật ký | File `.md` one-off trong source product |
| `uk.vue/.../build/**`  ECLI/codegen | Doc trùng nội dung đã có trong skill |
| Comment tiếng Việt **trong code** (`[1][2]`) | Comment thay cho skill / BA doc |
| Per-screen: `screens/{key}/AGENT.md` (bootstrap) | Nhân bản quy tắc chung ra từng folder view |

## Bước 0  Exác định màn

1. Tra screen key trong [`registry.md`](../../agents/projects/financial-app/registry.md).
2. Chưa có screen key ↁEhỏi user, không đoán. Entry màn: `screens/{screenKey}/AGENT.md`.

## Bước 1  Ekiểm tra gate

| Status registry | Tiếp theo |
|---|---|
| `planned` / chưa có | `Skill(screen-discovery)` ↁEPhase 0 bootstrap |
| `ready` | Vào thẳng BA |

## Bước 2  Echạy các phase

Track bằng `TaskCreate` (1 task/phase), cập nhật status khi chạy:

1. `Skill(screen-ba)`  Era BA doc. **Dừng.** In ra và chềEuser trả lời OK rõ ràng  E   không tự coi im lặng hoặc phán đoán của mình là đồng ý.
2. `Skill(screen-coder)`  EchềEsau khi BA OK. Diff surgical, chềEfile trong BA §5.
3. `Skill(screen-review)`  Etự review trước khi báo cáo bất cứ gì cho user.
4. `Skill(screen-unit-test)`  Echạy `./gradlew test{ScreenId}`; phải PASS trước khi báo cáo.

## Luật

- Không viết code trước khi gate BA thông qua.
- Không commit trừ khi user yêu cầu rõ ràng.
- Không kết luận task "xong"/"đã giao"  EchềEuser được nói điều đó. Sau Phase 4 PASS:
  "Phase 4 PASS  EchềEbạn xác nhận giao hàng."
- Task loại `new-logic` (BA §8)  Ekhông tự implement, dừng và chềEhướng dẫn từ user.
- screen-runtime: chềE`screenRoutingCatalog` + `routing-navigate` + `view-path-navigate`  Exem
  [`uk.vue/.../screen-runtime/CLAUDE.md`](../../../uk.vue/src/main/webapp/screen-runtime/CLAUDE.md).
- Script: chềE`uk.vue/.../build/**` (trừ SSOT product `finance-formulas/scripts/`).
- **FE layout/interaction (FN views):** trước khi Coder/Review đụng
  `uk.fn/**/view/**/*.{vue,ts}` ↁELane C: **U0** [`CHECKLIST-vue-edit.md`](../../fn-sceen/vue-ui-components/CHECKLIST-vue-edit.md)
  + **U1** [`09-uk-fn-vue-design-constitution.md`](../../fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md)
  Articles I–III + [`fn-uk-constitution.mdc`](../../rules/fn-uk-constitution.mdcc).
  On-demand: `Skill(fn-screen-shell)` + [`00`](../../fn-sceen/vue-ui-components/00-uks-fe-layout-interaction-contract.md)
  rồi `Skill(vue-ui-components)`. Router: [`fn-router.mdc`](../../rules/fn-router.mdcc).
  **Không** mặc định pipeline `fn-screen` / spa (Lane E). Registry SoT: `agents/projects/financial-app/registry.md`.

Luật đầy đủ: `CLAUDE.md` (root) · Chi tiết gate: [`framework/README.md`](../../agents/framework/README.md).

---

## Dev local  E`runBe` + `runFe`

Cheatsheet: `gradlew listUkTasks` · Code SSOT: `build/cli/lib/dev-run-mode.cjs`

### Kiến trúc

```mermaid
flowchart TB
    subgraph T1["T1  Egradlew runBe"]
        GB1[run-be.cjs]
        JVM["Spring JVM :8082"]
        GB1 -->|"spawn detached"| JVM
    end
    subgraph T2["T2  Egradlew runFe"]
        KF[killFePorts]
        GB2[run-screen.cjs]
        KF --> GB2
        GB2 -->|"spawn detached"| STACK[start-with-be.cjs]
    end
    subgraph BG["Nền UK_FE_STACK_BACKGROUND=1"]
        STACK --> VFN[fe-vite-fn.log]
        STACK --> PROXY["dev-proxy :8085"]
    end
    Browser --> PROXY
    PROXY --> JVM
```

| Port | Process | Terminal |
|------|---------|----------|
| **8082** | Spring | T1 `runBe`  EGradle thoát, JVM nền |
| **5200 E999** | Vite HMR | T2 `runFe`  EGradle thoát, Node nền |
| **8085** | Gateway | T2 `runFe` |

### Lệnh

| Terminal | Lệnh |
|----------|------|
| T1 | `gradlew runBe -PukSpringModules=all` |
| T2 | `gradlew runFe` |
| FE only | `gradlew runFe -PukSkipBuild=true` |
| ChềEsửa BE một webapp | `gradlew runBe -PukSpringModules=fn` (hoặc `com` / `at`) |

### Kill port (root `build.gradle.kts` ↁE`:uk.vue`)

| Lệnh | Phạm vi | Script SSOT |
|------|---------|-------------|
| `gradlew killBePorts` | ChềESpring **:8082** | `build/cli/kill-be-ports.cjs` |
| `gradlew killFePorts` | Gateway **:8085** + Vite **5200 E999** (giữ :8082) | `build/cli/kill-fe-ports.cjs` |
| `gradlew killDevPorts` | BE + FE full reset | `build/cli/kill-dev-ports.cjs` |

| Tình huống | Chuỗi lệnh |
|------------|------------|
| Restart chềEBE | `killBePorts` ↁE`runBe` |
| Restart chềEFE | `killFePorts` ↁE`runFe` (hoặc chềE`runFe`  Eđã kill FE trước) |
| Reset toàn bềE| `killDevPorts` ↁET1 ↁET2 |
| Đổi `ukSpringModules` | `killBePorts` ↁE`runBe -PukSpringModules=…` |

**Lưu ý:** `runFe` `dependsOn killFePorts`  Ekhông cần kill FE tay trước T2. **Cấm** `killDevPorts` trước `runFe` hàng ngày (mất JVM :8082).

**Cơ chế kill triệt đềE** `build/.dev-stack.pids.json` lưu PID orchestrator (FE) + JVM Spring khi spawn detached. `kill*` gọi `taskkill /T` (Win) theo PID **trước**, rồi quét port + **2 pass** dải Vite 5200 E999  Egiải phóng lock `node_modules` sau khi Vite con chết.

| File PID | `fe` | orchestrator `start-with-be` (Gradle runFe nền) |
| | `spring` | JVM `run-be.cjs` detached :8082 |

### BE platform  Emột JVM, nhiều module (`-PukSpringModules`)

**Không** chạy Spring riêng từng `uk.fn` / `uk.com` / `uk.at`. Dev dùng **một** `PlatformApplication` (`uk.core`) trên **:8082**.

| Tầng | SSOT | ÁEnghĩa |
|------|------|---------|
| Entry JVM | `uk.core/.../PlatformApplication.java` | `scanBasePackages`: `application`, `nts.arc`, **`nts.uk.ctx`**  Emọi ctx cùng context |
| Classpath | `gradle/uk-core.gradle` ↁE`platformRuntime` | Gradle `dependencies.add('platformRuntime', project(':uk.fn'))` … theo webapp **active** |
| Chọn module | `-PukSpringModules` / `gradle.properties` | Mặc định `fn`  Ewebapp Vue SPA duy nhất |
| Export launcher | `exportPlatformLauncher` ↁE`platform.json` | `run-be.cjs` spawn JVM từ manifest này |

**Khi Gradle configure**, log xác nhận module đang load:

```
[uk.dev] platformRuntime ↁEfn
```

| `-PukSpringModules` | Classpath | Khi nào dùng |
|---------------------|-----------|--------------|
| `fn` (mặc định) | ChềE`uk.fn` + uk.core | Dev hàng ngày |
| `all` | Mọi webapp trong manifest (= `fn`) | Alias tương đương `fn` |

**Quy tắc với agent / dev:**

1. **Đổi `-PukSpringModules`** ↁEbắt buộc `killBePorts` rồi `runBe` lại (classpath JVM khác).
2. **runFe không đổi module**  EchềEproxy tới JVM đang chạy.
3. **Màn thuộc webapp `fn`**  Etra `screenRoutingCatalog` / `webapps.manifest.json`.
4. **Cấm** doc hoặc script giả định bootRun từng WAR riêng ngoài `:uk.core` + `platformRuntime`.
5. **`uk.com` / `uk.at` đã gỡ**  Ekhông mềEpath / không `-PukSpringModules=com|at`.

**`nts.uk.ctx` trong `PlatformApplication`  Ekhông phải lỗi quét:**

| Hiểu nhầm | Thực tế |
|-----------|---------|
| Folder Gradle `uk.fn` ↁEpackage `uk.fn.*` | Java package vẫn `ffr.*`, `func.*` |
| IDE đềE2 chềE`nts.uk.ctx` | IntelliJ chưa thấy `platformRuntime` trên classpath module `:uk.core` |
| Đổi scan sang `uk.fn` | **Sai**  ESpring không tìm thấy bean |

**Sửa IDE:** `./gradlew :uk.core:idea` hoặc Gradle Refresh với `-PukSpringModules=all` (mặc định `gradle.properties`). `uk-core.gradle` map `platformRuntime` ↁEscope COMPILE của IDEA.

**Biến Gradle / env liên quan:**

| Key | Vai trò |
|-----|---------|
| `ukSpringModules` | `gradle.properties`  Edefault `fn` |
| `uk.spring.modules` | systemProperty JVM lúc boot |
| `UK_SPRING_MODULES` | env truyền sang Node (`uk-fe-tasks.gradle`) |
| `uk.platform.unified=true` | Khi `all`  Eprofile `dev,platform,fn` |

**Log:** `uk.vue/build/logs/spring-platform.log`, `fe-dev-stack.log`, `fe-vite-*.log`, `fe-proxy.log`

**Windows:** mọi spawn qua `spawn-hidden.cjs` (`CREATE_NO_WINDOW`); Vite/proxy nền ↁE`fe-stack-stdio.cjs` (không `stdio:inherit` detached).

### Biến môi trường chính

| Biến | ÁEnghĩa |
|------|---------|
| `UK_SKIP_SPRING_START=1` | runFe  Ekhông spawn JVM |
| `UK_FE_STACK_BACKGROUND=1` | Vite/proxy ghi log file |
| `UK_SKIP_KILL_PORTS=1` | runFe  EkillFePorts đã chạy |

### File SSOT dev stack

| File | Vai trò |
|------|---------|
| `lib/spawn-hidden.cjs` | Spawn ẩn console Win |
| `lib/fe-stack-stdio.cjs` | Stdio nền ↁElog |
| `lib/ports.cjs` | Kill/wait port |
| `start-with-be.cjs` | Orchestrator Vite + proxy |
| `run-screen.cjs` | Entry T2 |
| `run-be.cjs` | Entry T1 |
| `wait-dev-stack.cjs` | ChềE:8082 + :8085 + smoke |

### Lỗi thường gặp

| Triệu chứng | Sửa |
|-------------|-----|
| `Spring :8082 chưa chạy` | Chạy T1 trước; đừng `killDevPorts` trước runFe |
| API 404 / bean thiếu trên màn fn | T1 chạy `-PukSpringModules=fn`; restart `killBePorts` ↁE`runBe` |
| `webAppId không hợp lệ` | ChềE`fn` \| `com` \| `at` \| `all`  Exem `webapps.manifest.json` |
| Win bắn terminal liên tục | `spawn-hidden` + `fe-stack-stdio` |
| `Cannot find module './lib/spawn-hidden'` | `open-browser.cjs` ↁE`require('./spawn-hidden.cjs')` |

---

## Quy ước comment tiếng Việt (bắt buộc khi sửa SSOT)

Comment giải thích **ý nghĩa với dev**, không mô tả cú pháp.

| Dạng | Dùng khi | Ví dụ |
|------|----------|-------|
| `[T1]` / `[T2]` | Entry Gradle | `[T2] Điểm vào runFe` |
| `[1]` `[2]` … | Bước luồng chính | `// [3] Bật stack nền  EGradle thoát` |
| `[Kill]` `[Mở]` `[Đóng]` | Helper theo domain | Modal prepare/release |
| `/** … */` đầu file | Vai trò trong kiến trúc | Shell, loader, cache |

**Áp dụng:** `build/cli/**` **và** `screen-runtime/src/**` (MVVM, dialog, shell, routing).

| Nhóm screen-runtime | Tag |
|---------------------|-----|
| Modal | `[Mở]` `[Đóng]`  E`prepareModalScreenVm` / `releaseModalScreenVm` |
| Registry | `[Main]` singleton · `[Modal]` recreate |
| Soft nav | `[Teardown]`  Edestroy màn cũ |

---

## MVVM  Escreen-runtime

Pipeline: `*.vm.ts @Bean` ↁEregistration ↁE`index.vue` ↁE`getModel` ↁEshell ↁElifecycle

### Routing

- **Sync:** `routing-graph.generated.ts` (`npm run uk -- sync`)
- **Runtime:** `screenRoutingCatalog` (Singleton)  Enavigate/modal tra đây
- **Lazy:** `screenBeanRegistry` + `getModel` khi load chunk

**Cấm:** import `ROUTING_GRAPH` từ product view; hardcode path; registry song song graph.

### Modal `@Bean`  E`registerOnly`

Mỗi lần `ntsModal` mềEↁEVM mới; đóng ↁE`destroy` + `releaseModalScreenVm`.

| Bước | SSOT |
|------|------|
| Khai báo | `@Bean({ registerOnly: true })` + `extends ScreenModal` |
| prepare | `prepare-modal-screen-vm.ts`  EkềEcả SFC cache |
| init | `resetModalRefs` |
| View | `vm.setupView()` + `vm.getParam('name')` |
| Đóng | `closeWith` ↁE`onClosed` |

**Màn cha:** truyền param gốc; **không** ghi đè field dùng làm param trong `onClosed` (bug nhãn lặp).

**Mẫu:** `uk.fn/.../view/ffr/001/b/ffr001.b.vm.ts`

### API bắt buộc

| Đúng | Cấm |
|------|-----|
| `defineScreenRegistration` + `@Bean` | `BeanOptions` shim |
| `getModel('FFR001_A')` | `getBean`, logic trong `index.vue` |
| `defineConstraints({ Name: 'fqcn' })` | Rule inline trong vm.ts |

Verify: `node build/cli/verify-architecture.cjs` · `node build/cli/run-runtime-tests.cjs`

### UI hub (vue-ui)

- Ngày hiển thềE`dd/MM/yyyy`  ESSOT `viLocale.time.*`
- Disabled: chữ vẫn đen  E`forms-shim.scss`
- Control list: `control-list-data.ts` + catalog demo

Chi tiết copy tiếng Việt / tab lềEtrình catalog ↁE`screens/com-demo-001/AGENT.md` (per-screen, không nhân bản vào skill).

---

## Màn mặc định

| Screen key | View |
|------------|------|
| `com-demo-001` | `uk.com/.../view/demo/001/a/`  EUI catalog |

Bug vue-ui shared ↁEtrace `com-demo-001` nếu reproduce trên catalog.

---

## Nhật ký

| Ngày | Việc đã làm |
|------|-------------|
| 2026-07-15 | Merge SSOT từ `.cursor/skills/screen-agent/SKILL.md` (nay đã xoá) vào đây  Eskill này là SSOT duy nhất. |
| 2026-07-05 | Kill port: PID registry `.dev-stack.pids.json` + `taskkill /T` + 2-pass Vite range  Eunlock `node_modules`. |
| 2026-07-05 | Root `build.gradle.kts`: alias `killBePorts` / `killFePorts` / `killDevPorts`; doc screen-agent + skill. |
| 2026-07-05 | Xóa `.cursor/agents/screen-agent.md`  ESSOT chềEcòn skill (zip gọn). |
| 2026-07-05 | Fix `runFe` Windows: spawn-hidden, fe-stack-stdio, ports ẩn console. |
| 2026-06-30 | BE/FE tách: dev-run-mode, killBePorts/killFePorts. |

**Sau mỗi task:** thêm dòng Nhật ký  E**không** tạo file md mới trong source.
