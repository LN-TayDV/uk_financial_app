# Agent — Toàn bộ test case nằm trong agent (KHÔNG tạo file Java sẵn)

> **Tinh thần test (bắt buộc):** [test-case-philosophy.md](./testing/test-case-philosophy.md)  
> **Nguyên tắc:** Test case = tài liệu agent (`test-matrix.md` + `test-case-catalog.md`) — mô tả hành vi **đang đúng hiện tại**.  
> **Cấm Phase 0 / bootstrap:** tạo `*Test.java` trong `uks.be` khi chưa có task fix.  
> **Phase 4 mới** được viết Java test — đối chiếu **từng đoạn** TM ([unit-test-vigilance.md](./testing/unit-test-vigilance.md)).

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

Chi tiết: [test-case-philosophy.md](./testing/test-case-philosophy.md)

---

## 1. Nguồn test case duy nhất (per screen)

| File agent | Nội dung |
|------------|----------|
| **`test-matrix.md`** | OP → TM-xx: **baseline** + **predict**, bug dự đoán (D5), Risk ID |
| **`test-case-catalog.md`** | TM chi tiết D1–D6; tag `baseline` / `predict` |
| `risk-matrix.md` | Domino API — test không được phá segment liên quan |
| BA §9 task | TM regression **subset** cho task hiện tại |

**Không** coi `src/test/java` là nguồn test case — đó chỉ là **triển khai** sau Phase 4.

---

## 2. Phase 0 — chỉ agent

| ✅ Làm | ❌ Cấm |
|--------|--------|
| Điền `test-matrix.md` — **baseline + predict** đủ OP | Chỉ happy path đã tester chạy |
| Tạo `test-case-catalog.md` — D1–D6, tag loại TM | Tạo `*Test.java` |
| Ghi Gradle task **trong doc** ([gradle-test-guide.md](./stack/uk-monorepo/gradle-test-guide.md)) | Commit test code “mẫu” |

---

## 3. Phase 4 — map TM → Java (khi task yêu cầu)

Chỉ khi Coder đã sửa code và BA §9 liệt kê TM:

1. Xác nhận bug đã map **TM-ID** ([test-case-philosophy.md](./testing/test-case-philosophy.md) §2)
2. Mở `test-case-catalog.md` § TM tương ứng
3. Chạy [unit-test-vigilance.md](./testing/unit-test-vigilance.md) **từng đoạn**
4. Nếu Then đổi sau fix (BA OK) → **sửa catalog D3/D4 trước**, rồi Java
5. Viết/cập nhật **tối thiểu** `*Test.java` cover TM trong scope
6. `./gradlew test{ScreenId}` PASS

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

---

*Thay thế hướng “tạo sẵn file test” — test case sống trong agent.*
