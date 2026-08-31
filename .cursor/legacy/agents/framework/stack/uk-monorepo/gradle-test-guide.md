# Gradle & FE test guide — financial-app

> Monorepo UK — task theo module, không bắt buộc `test{ScreenId}` như uk.pr.

---

## Lệnh thường dùng

```powershell
.\gradlew runBe -PukSpringModules=all
.\gradlew runFe
.\gradlew compileJava
.\gradlew buildModule -PukWebApp=com
./gradlew :uk.vue:listScreenBuildTasks
```

FE (từ `uk.vue/src/main/webapp`):

```bash
npm run vite:common
npm run uk -- screen build demo
npm run uk -- module proxy
```

---

## Phase 4 test (agent)

| Loại | Khi nào |
|------|---------|
| `*.test.ts` trong vue-ui / screen-runtime | Unit component — map TM catalog |
| Java `@Test` trong ctx | WS/app — sau Coder, không Phase 0 |
| Manual / catalog TM | Demo UI — tick trong test-matrix |

**G5 gate:** nếu màn chưa có task Gradle riêng → ghi `npm test` / module test trong registry, không block Phase 0.

---

## Thêm test task màn (optional)

1. Xác định module FE (`demo`, `ffr`, …)
2. `./gradlew :uk.vue:listScreenBuildTasks | findstr {module}`
3. Ghi vào registry cột Test
