# Agent — Toàn bộ test case nằm trong agent (KHÔNG tạo file Java sẵn)

> **Tinh thần test (bắt buộc):** [test-case-philosophy.md](./test-case-philosophy.md)  
> **Nguyên tắc:** Test case = tài liệu agent (`test-matrix.md` + `test-case-catalog.md`) — mô tả hành vi **đang đúng hiện tại**.  
> **Cấm Phase 0 / bootstrap:** tạo `*Test.java` trong `uks.be` khi chưa có task fix.  
> **Phase 4 mới** được viết Java test — đối chiếu **từng đoạn** TM ([unit-test-vigilance.md](./unit-test-vigilance.md)).

---

## 0. Tinh thần 5 bước (tóm tắt)

| # | Nguyên tắc |
|---|------------|
| 0 | Code hiện tại **đã fix** = baseline; tester/dev **không cover hết** → phải có TM **predict** |
| 1 | **TM baseline** — khóa hành vi đang đúng (catalog D3/D4 theo code thực tế) |
| 2 | **TM predict** — dự đoán bug tương lai (D5) — BA/Coder **đặc biệt lưu ý** khi fix |
| 3 | Bug phát sinh → map OP/TM; catalog/Then đổi → sửa catalog (BA OK) |
| 4 | Phase 4 logic không hợp lý → **quay BA/Coder** — **cấm** sửa bậy cả màn |
| 5 | Màn chưa bug task → **cấm refactor rộng** |

Chi tiết: [test-case-philosophy.md](./test-case-philosophy.md)

---

## 1. Nguồn test case duy nhất (per screen)

| File agent | Nội dung |
|------------|----------|
| **`test-matrix.md`** | OP → TM-xx: **baseline** + **predict**, bug dự đoán (D5), Risk ID |
| **`test-case-catalog.md`** | TM chi tiết D1–D6; tag `baseline` / `predict` |
| `risk-matrix.md` | Domino API — test không được phá segment liên quan |
| BA §9 task | TM regression **subset** cho task hiện tại |

**Không** coi `src/test/java` là nguồn test case — đó chỉ là **triển khai** sau Phase 4.

**Trace chính (traceability):** TM-ID ↔ catalog đoạn D1–D6 ↔ báo cáo vigilance (§5 UNIT-TEST-VIGILANCE). Mọi `@Test` Phase 4, mọi báo cáo Review đều phải đi theo đúng chuỗi này — không tạo trace phụ song song.

### 1.1 Testing pyramid (agent phải biết tầng nào)

| Tầng | Công cụ financial-app | Agent phase | Bắt buộc |
|------|---------------|-------------|----------|
| **Catalog** | `test-matrix.md` + `test-case-catalog.md` | Phase 0 + BA | ✅ Mọi màn |
| **Unit** | JUnit 4 + AssertJ, `src/test/java` | Phase 4 — **chỉ khi task** | ✅ TM unit trong BA §9 |
| **Integration** | REST/WS + DB (chưa chuẩn hóa) | Manual / future | ⚠️ API side-effect |
| **Contract** | DTO JSON snapshot (khuyến nghị) | Phase 4 khi đụng DTO | ⚠️ P2 |
| **E2E** | Playwright manual / TM 🔴 | test-matrix §4 | ⚠️ Blob, header, UI |

**Rule:** Unit PASS **không thay** TM manual 🔴 trong BA scope.

---

## 2. Phase 0 — chỉ agent

| ✅ Làm | ❌ Cấm |
|--------|--------|
| Điền `test-matrix.md` — **baseline + predict** đủ OP | Chỉ happy path đã tester chạy |
| Tạo `test-case-catalog.md` từ [templates/test-case-catalog.template.md](../templates/test-case-catalog.template.md) — D1–D6, tag loại TM, link từ `test-matrix.md` | Tạo `*Test.java`, `ScreenTm.java` |
| Ghi Gradle task **trong doc** ([gradle-test-guide.md](../stack/uk-monorepo/gradle-test-guide.md)) | Commit test code “mẫu”, coi `src/test` là nguồn test case |

---

## 3. Phase 4 — map TM → Java (khi task yêu cầu)

Chỉ khi Coder đã sửa code và BA §9 liệt kê TM:

1. Xác nhận bug đã map **TM-ID** ([test-case-philosophy.md](./test-case-philosophy.md) §2)
2. Mở `test-case-catalog.md` § TM tương ứng
3. Chạy [unit-test-vigilance.md](./unit-test-vigilance.md) **từng đoạn**
4. Nếu Then đổi sau fix (BA OK) → **sửa catalog D3/D4 trước**, rồi Java
5. Viết/cập nhật **tối thiểu** `*Test.java` cover TM trong scope
6. `./gradlew test{ScreenId}` PASS

**Không bắt buộc** annotation `@ScreenTm` riêng — catalog (`test-case-catalog.md` cột **Java impl**) + báo cáo vigilance per-TM là đủ để trace; Review **FAIL** nếu báo cáo vigilance thiếu.

### 3.1 Cấu trúc test class (Java — Phase 4 only)

#### 3.1.1 Đặt tên

| Thành phần | Quy ước | Ví dụ |
|------------|---------|-------|
| Package | `...{screenId}...` lowercase | `...notificationoutput.{screenId}` |
| Class | `Api{NN}{Purpose}Test` hoặc `{Domain}Test` | `Api01TreeViewDtoMappingTest` |
| Method | `should{Expected}_when{Condition}` | `shouldMapAllFdLayoutFields_toNotificationItemShape` |
| TM trace | Comment / `@DisplayName("TM-xx: ...")` map catalog D3/D4 | Phase 4 |

#### 3.1.2 Class doc — traceability

```java
/**
 * {ScreenId} API-01: GET treeview — DTO mapping (FE NotificationName)
 * TM: TM-01-01 (catalog D3/D4) | Risk: R01-05
 */
public class Api01TreeViewDtoMappingTest {
```

---

## 4. Template catalog entry (mỗi TM)

```markdown
### TM-01-01 — Load tree có item

| Đoạn | Nội dung cảnh giác | Layer |
|------|-------------------|-------|
| D1 Điều kiện | Master layout RKBN=10/0 có row | DB master |
| D2 When | GET treeview | API-01 |
| D3 Then-1 | Response có ≥1 group | DTO |
| D4 Then-2 | notificationKey khớp FE type | DTO↔FE |
| D5 Bug nếu sửa sai | Tree rỗng / NPE parse | R01-03 |
| D6 Domino | Init API-02 key đầu vẫn OK | API-02 |

**Unit:** có thể | **Manual:** TM-01-03 UX
**Java impl:** _(điền sau Phase 4 task)_
```

---

## 5. Review

- [ ] Task có Java test **không** vượt TM BA §9
- [ ] Mỗi assert trace về D3/D4 trong catalog
- [ ] Không bỏ qua đoạn D5 domino
- [ ] Báo cáo Phase 4 §5 UNIT-TEST-VIGILANCE đầy đủ per-TM
- [ ] TM manual (🔴) → tick manual, **không** viết unit giả để né manual test

---

*Thay thế hướng “tạo sẵn file test” — test case sống trong agent. Gộp từ `tm-traceability-rule.md`
(rule TM traceability + Phase 4 optional Java annotation) và `test-standards.md` (testing pyramid,
naming convention) — 15/07/2026, xem [SKILL_REFACTOR_PLAN.md](../../../_unified-skill-system/SKILL_REFACTOR_PLAN.md)
Priority 2. `tm-traceability-rule.md` từng tự mô tả là "thay thế rule cũ 'Phase 0 tạo ScreenTm +
test-traceability'" — dòng lịch sử đó nay khép lại ở đây.*
