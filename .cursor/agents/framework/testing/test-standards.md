# Tiêu chuẩn test case — financial-app Screen Agent

> **Nguồn test case:** [agent-test-case-rule.md](./testing/agent-test-case-rule.md) — agent docs, không Java sẵn Phase 0  
> **Phase 4:** [unit-test-vigilance.md](./testing/unit-test-vigilance.md) — cảnh giác từng đoạn D1–D6

---

## 1. Testing pyramid (agent phải biết tầng nào)

| Tầng | Công cụ financial-app | Agent phase | Bắt buộc |
|------|---------------|-------------|----------|
| **Catalog** | `test-matrix.md` + `test-case-catalog.md` | Phase 0 + BA | ✅ Mọi màn |
| **Unit** | JUnit 4 + AssertJ, `src/test/java` | Phase 4 — **chỉ khi task** | ✅ TM unit trong BA §9 |
| **Integration** | REST/WS + DB (chưa chuẩn hóa) | Manual / future | ⚠️ API side-effect |
| **Contract** | DTO JSON snapshot (khuyến nghị) | Phase 4 khi đụng DTO | ⚠️ P2 |
| **E2E** | Playwright manual / TM 🔴 | test-matrix §4 | ⚠️ Blob, header, UI |

**Rule:** Unit PASS **không thay** TM manual 🔴 trong BA scope.

---

## 2. Cấu trúc test class (Java — Phase 4 only)

### 2.1 Đặt tên

| Thành phần | Quy ước | Ví dụ |
|------------|---------|-------|
| Package | `...{screenId}...` lowercase | `...notificationoutput.{screenId}` |
| Class | `Api{NN}{Purpose}Test` hoặc `{Domain}Test` | `Api01TreeViewDtoMappingTest` |
| Method | `should{Expected}_when{Condition}` | `shouldMapAllFdLayoutFields_toNotificationItemShape` |
| TM trace | Comment / `@DisplayName("TM-xx: ...")` map catalog D3/D4 | Phase 4 |

### 2.2 Class doc — traceability

```java
/**
 * {ScreenId} API-01: GET treeview — DTO mapping (FE NotificationName)
 * TM: TM-01-01 (catalog D3/D4) | Risk: R01-05
 */
public class Api01TreeViewDtoMappingTest {
```

---

## 3. Phase 0 — cấm

- Tạo `*Test.java`, `ScreenTm.java`
- Coi `src/test` là nguồn test case

---

## 4. Phase 4 — vigilance trước code

1. BA §9 → danh sách TM
2. `test-case-catalog.md` → D1–D6 từng TM
3. [unit-test-vigilance.md](./testing/unit-test-vigilance.md) V1–V6
4. Viết Java minimal
5. `./gradlew test{ScreenId}` PASS

Gradle: [gradle-test-guide.md](./stack/uk-monorepo/gradle-test-guide.md)

---

*Liên kết: [tm-traceability-rule.md](./testing/tm-traceability-rule.md)*
