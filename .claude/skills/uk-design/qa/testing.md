# Testing — TM · visual validation

> Nguồn: `screen-unit-test` + `qa` thiết kế. Canonical rule: [`../RULES.md`](../RULES.md) §6.

---

## 1. Nguyên tắc

- **Baseline** = code đã fix, đang đúng
- **Predict** = case tester/dev có thể bỏ sót
- Bug map vào **một** TM (baseline hoặc predict) — **không** viết test tùy hứng
- Catalog `Then` sai so với hành vi đúng mới → **sửa catalog** (có BA OK), không sửa assert cho pass
- Phát hiện code sai logic giữa lúc viết test → **DỪNG, quay BA/Coder** — không patch lan để né
- **Cấm refactor màn ổn.**

---

## 2. Baseline & Predict (2 vòng bắt buộc)

| Vòng | Test gì | Ví dụ |
|------|---------|-------|
| **Baseline 🔒** | Đang đúng, phải giữ nguyên sau fix | Form validate đúng · phân quyền · export đúng format |
| **Predict 🔴** | Tester có thể bỏ sót khi fix | Chuyển tab giữa lọc → mất selection · validate sai khi rỗng · sort mất khi refresh |

**Predict là vòng bắt buộc.** Nếu BA §9 chỉ liệt kê baseline → BA chưa đủ, phải bổ sung.

---

## 3. Quy trình Phase 4 (bắt buộc)

1. Đọc BA §9 — scope TM regression cho task này.
2. Mở test catalog, đi từng TM theo D1–D6.
3. Chạy vigilance V1→V6 cho **mọi** TM trong scope.
4. Viết/cập nhật test **chỉ** cho TM đánh dấu `unit` trong BA §9 — không đụng `src/main`.
5. Chạy test suite — phải PASS.
6. Báo cáo vigilance per-TM.

**Cấm:** viết test không map catalog · bỏ qua D5/D6 · tạo test sẵn khi chưa có task.

---

## 4. Logic gate (không bỏ qua)

Nếu D1–D6 phát hiện code không hợp lý (fix của Coder mâu thuẫn workflow hoặc `Then` của BA):
**DỪNG** — không patch lan, đưa lại BA (hoặc Coder nếu BA đã rõ).
Không mở rộng fix sang file khác chỉ để test pass.

---

## 5. Visual validation (bắt buộc cho task UI)

Unit test PASS **không** thay thế kiểm tra bằng mắt.

| Bước | Nội dung |
|------|----------|
| 1 | Chạy app, mở đúng màn |
| 2 | Chụp / quan sát: hierarchy, alignment, spacing |
| 3 | Đối chiếu `uk-viewport-review.md` §5 checklist nếu có |
| 4 | Kiểm tra empty / loading / error / disabled |
| 5 | Kiểm tra ở viewport màn thực tế dùng |
| 6 | Kiểm tra group consistency với các màn anh em |
| 7 | Ghi kết quả vào report |

**Sau khi sửa `uk.vue` CSS:** rebuild `common.bundle` + **hard refresh** (cache dễ làm bạn tưởng fix không áp).

---

## 6. Tiêu chí hoàn thành

- [ ] Mỗi TM trong BA §9 có dòng báo cáo vigilance
- [ ] Mỗi assert trace về catalog D3/D4
- [ ] **Baseline + Predict** đều có, không chỉ baseline
- [ ] TM chỉ manual → tick manual, **không** giả làm unit test
- [ ] Test suite PASS
- [ ] Cột implementation trong catalog đã cập nhật
- [ ] Visual validation đã chạy (task UI)
- [ ] Không còn TM 🔴 trong scope bị fail

TM 🔴 trong scope fail → **quay Coder**.
**Không báo "xong" khi còn TM scope fail.**

---

## 7. E2E

Unit PASS ≠ đã verify trên trình duyệt. TM manual/e2e trong catalog vẫn cần người kiểm.

---

## 8. Test trong repo này

| Loại | Lệnh |
|------|------|
| Python BE | `.\.venv\Scripts\python -m pytest uk.core` |
| Frontend | `npm run build` · `npm test` (trong `uk.vue/src/main/webapp`) |
| Architecture | `node build/cli/verify-architecture.cjs` |
| Runtime | `node build/cli/run-runtime-tests.cjs` |
| Chrome density | `npm run audit:chrome-density` |

Stack test chỉ gồm Python BE + npm FE — **không có Gradle/JVM** (cấm tại [`../../../../AGENTS.md`](../../../../AGENTS.md) §Runtime SoT).
Tài liệu `gradle-test-guide.md` là lịch sử stack Java cũ — **không dùng làm hướng dẫn**.
