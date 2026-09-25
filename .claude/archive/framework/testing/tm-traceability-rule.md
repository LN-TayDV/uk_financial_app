# TM Traceability — Catalog-first (Phase 4 optional Java)

> **Nguồn test case:** agent — [agent-test-case-rule.md](./testing/agent-test-case-rule.md)  
> **Phase 4 vigilance:** [unit-test-vigilance.md](./testing/unit-test-vigilance.md) (bắt buộc trước khi viết Java)

---

## 1. Nguyên tắc

| Phase | Test case | Java |
|-------|-----------|------|
| **Phase 0** | `test-matrix.md` + `test-case-catalog.md` | **Cấm** `*Test.java` |
| **Phase 4** | Đối chiếu catalog D1–D6 từng TM | Chỉ TM trong BA §9, minimal |

**Trace chính:** TM-ID ↔ catalog đoạn D1–D6 ↔ báo cáo vigilance (§5 UNIT-TEST-VIGILANCE).

---

## 2. Phase 0 — bootstrap

| ✅ | ❌ |
|----|-----|
| Tạo `test-case-catalog.md` từ [templates/test-case-catalog.template.md](./templates/test-case-catalog.template.md) | `ScreenTm.java` |
| Điền từng TM: D1–D6, Risk, loại unit/manual | `*Test.java` |
| Link từ `test-matrix.md` | `test-traceability.md` (deprecated) |

Mẫu: [screens/{screenId}/test-case-catalog.md](./test-case-catalog.md)

---

## 3. Phase 4 — khi viết Java (optional annotation)

Nếu task tạo/cập nhật `*Test.java`:

| R1 | Mỗi `@Test` ghi **TM-ID** (comment hoặc `@DisplayName`) map catalog D3/D4 |
| R2 | Báo cáo vigilance per-TM — Review FAIL nếu thiếu |
| R3 | Cột **Java impl** trong `test-case-catalog.md` (optional) |
| R4 | `./gradlew test{ScreenId}` PASS |

**Không bắt buộc** `@ScreenTm` annotation — catalog + vigilance report là đủ.

---

## 4. Review checklist

- [ ] Không có Java test ngoài TM BA §9
- [ ] Mỗi assert trace catalog D3/D4
- [ ] Báo cáo Phase 4 §5 đầy đủ
- [ ] TM manual → tick manual, không unit giả

---

*Thay thế rule cũ “Phase 0 tạo ScreenTm + test-traceability”.*
