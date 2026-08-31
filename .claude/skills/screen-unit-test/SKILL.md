---
name: screen-unit-test
description: >-
  Chạy Phase 4 test cho màn financial-app: map TM-ID trong BA §9 với test-case-catalog.md
  D1–D6, viết *Test.java tối thiểu, chạy ./gradlew test{ScreenId}. Dùng sau khi Review
  pass. Không bao giờ tạo test ở Phase 0.
---

# screen-unit-test — Phase 4

> **Tinh thần test:** [test-case-philosophy.md](../../agents/framework/testing/test-case-philosophy.md)
> **Test case nằm trong agent** — [agent-test-case-rule.md](../../agents/framework/testing/agent-test-case-rule.md)
> **Cảnh giác từng đoạn** — [unit-test-vigilance.md](../../agents/framework/testing/unit-test-vigilance.md)

## Nguyên tắc

- **Baseline** = code đã fix, đang đúng. **Predict** = case tester/dev có thể bỏ sót.
- Bug map vào một TM (baseline hoặc predict) — không viết test tùy hứng.
- Catalog `Then` sai so với hành vi đúng mới → sửa catalog (có BA OK), không sửa assert cho pass.
- Phát hiện code sai logic giữa lúc viết test → **dừng, quay lại BA/Coder** — không patch lan để né.
- Phase 0 bootstrap không bao giờ tạo `*Test.java`.
- **Cấm refactor màn ổn.**

## Quy trình Phase 4 (bắt buộc)

1. Đọc BA §9 — scope TM regression cho task này.
2. Mở `test-case-catalog.md`, đi qua từng TM theo D1–D6.
3. Chạy vigilance V1→V6 ([unit-test-vigilance.md](../../agents/framework/testing/unit-test-vigilance.md)) cho **mọi** TM trong scope.
4. Viết/cập nhật `*Test.java` **chỉ** cho TM đánh dấu `unit` trong scope BA §9 — không đụng `src/main`.
5. `./gradlew test{ScreenId}` — phải BUILD SUCCESSFUL.
6. Báo cáo vigilance per-TM (template ở `unit-test-vigilance.md` §5).

**Cấm:** viết test không map catalog; bỏ qua D5/D6; tạo test sẵn khi chưa có task.

## Vị trí Java (chỉ Phase 4)

| Được | Cấm |
|------|-----|
| `src/test/java/**/{screenId}/**/*Test.java` | `src/main/java/**` |
| Minimal test cover TM scope | Test "mẫu" lúc bootstrap |

## Pattern (khi viết Java)

- JUnit 4 + AssertJ
- `should{Expected}_when{Condition}`
- Comment hoặc doc: `TM-xx` + đoạn D3/D4
- Không hit DB trong unit test

Gradle: [gradle-test-guide.md](../../agents/framework/stack/uk-monorepo/gradle-test-guide.md)

## Logic gate (không bỏ qua)

Nếu bước D1–D6 phát hiện code không hợp lý (fix của Coder mâu thuẫn `workflow-coder-map.md`
hoặc `Then` của BA): **dừng**, không patch lan, đưa lại về BA (hoặc Coder nếu BA đã rõ) —
không mở rộng fix sang file khác chỉ để test pass.

## Tiêu chí hoàn thành

- [ ] Mỗi TM BA §9 có dòng báo cáo vigilance
- [ ] Mỗi assert trace về catalog D3/D4
- [ ] TM chỉ manual → tick manual, không giả làm unit test
- [ ] `./gradlew test{ScreenId}` PASS (nếu có Java test)
- [ ] Cột Java impl trong catalog cập nhật (optional)

TM 🔴 trong scope fail → quay Coder. Không báo "xong" khi còn TM scope fail.

## E2E

Unit PASS ≠ đã verify trên trình duyệt — TM manual/e2e trong catalog vẫn cần người kiểm.
