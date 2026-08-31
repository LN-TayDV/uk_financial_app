# fn-home-001 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend riêng cho HOME, mọi test ở đây là **FE-only**:
> render đúng field/layout theo SPEC.md VÀ đối chiếu đúng số liệu tái tạo từ 5 màn nguồn đã
> bootstrap (không phải test tính đúng nghiệp vụ HOME thật — chưa có logic thật ở tầng HOME).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` (không làm gì — data init ở field) | P-01 render mock |
| OP-02 | Bấm thẻ Operating Pulse | `goTo(screenId)` | P-03 navigate thật |
| OP-03 | Bấm nút Hero/Risk Radar | `goTo(screenId)` | P-03 navigate thật + no-op cho R4/G0 |
| OP-04 | Bấm Input Hub pack | `goTo(screenId)` | P-03 navigate thật |
| OP-05 | Xem badge trạng thái chốt số | `certStatusTone` (computed) | P-02 derive |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-01-01 | Mở màn lần đầu | Mount | ROE hiển thị 18,5%; Z-Score 2,71 (Cảnh báo); đáy CF 13 tuần 6,0 tỷ; sẵn sàng dữ liệu 63% | Số lệch so với 5 VM nguồn | 🔴 | FE render | sửa hằng số VM |
| TM-01-02 | Mở màn | Mount | Trạng thái chốt số header = "Nháp" (đúng `gov001.a.vm.ts` mặc định) | Sai badge/tone | 🟠 | FE render | sửa `certStatus` |
| TM-01-03 | Mở màn | Xem Risk Radar | 4 lamp R1–R4 hiển thị đúng thứ tự mức nghiêm trọng (R4 danger trước) | Sai thứ tự DOM | 🟡 | FE render | sửa `riskRadar` init |

### OP-02 — Bấm thẻ Operating Pulse

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-02-01 | Thẻ "ROE" | Bấm | `navigateToScreenId('CFO001_A')` được gọi | Sai screenId | 🟠 | FE render | sửa `pulseCards`/`goTo` |
| TM-02-02 | Thẻ "Z-Score" | Bấm | `navigateToScreenId('CFO002_A')` | Sai screenId | 🟠 | FE render | như trên |
| TM-02-03 | Thẻ "Đáy dự báo tiền 13 tuần" | Bấm | `navigateToScreenId('CF002_A')` | Sai screenId | 🟠 | FE render | như trên |
| TM-02-04 | Thẻ "Sẵn sàng dữ liệu" | Bấm | `navigateToScreenId('DATA001_A')` | Sai screenId | 🟠 | FE render | như trên |

### OP-03 — Bấm nút Hero/Risk Radar

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-03-01 | Hero "R4 · Công nợ" (APAR chưa bootstrap) | Bấm nút | Nút disabled — không gọi `navigateToScreenId` | Vẫn điều hướng/gây lỗi runtime | 🔴 | FE render | sửa `priorities`/`goTo` |
| TM-03-02 | Hero "G0 · Chính sách" | Bấm nút | Nút disabled — không gọi `navigateToScreenId` | Vẫn điều hướng/gây lỗi runtime | 🔴 | FE render | như trên |
| TM-03-03 | Hero "R2 · Cam kết vay" | Bấm nút | `navigateToScreenId('CFO002_A')` | Sai screenId hoặc no-op nhầm | 🟠 | FE render | như trên |
| TM-03-04 | Risk Radar "R4" lamp | Bấm nút | Nút disabled | Vẫn điều hướng | 🔴 | FE render | sửa `riskRadar`/`goTo` |

### OP-04 — Input Hub

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-04-01 | 4 pack Input Hub | Xem | Đúng 4 pack khớp `data001.a.vm.ts` `buildMatrix()` (Dupont/Z-Score/TS RANGE/CF-02) | Bịa thêm pack không có nguồn thật | 🟠 | FE render | sửa `inputHubPacks` |
| TM-04-02 | Bấm 1 pack bất kỳ | Bấm | `navigateToScreenId('DATA001_A')` | Sai screenId | 🟡 | FE render | sửa `goTo` |

### OP-05 — Badge trạng thái chốt số

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-05-01 | `certStatus='Nháp'` | Xem badge | Tone `neutral` (không phải `up`/`warn`) | Sai tone | 🟡 | FE render | sửa `certStatusTone` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Hằng số tái tạo từ 5 VM nguồn | TM-01-01, TM-01-02 |
| Rule điều hướng (`goTo`, `targetScreenId`) | TM-02-*, TM-03-*, TM-04-02 |
| Input Hub pack list | TM-04-01 |
| Thứ tự Risk Radar | TM-01-03 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-* | Mở màn, quan sát số liệu/badge, đối chiếu 5 file `.vm.ts` nguồn |
| TM-02-*, TM-03-*, TM-04-02 | Bấm từng thẻ/nút, quan sát điều hướng (hoặc no-op với R4/G0) |
| TM-04-01 | Đối chiếu 4 pack Input Hub với `buildMatrix()` của `data001.a.vm.ts` |

---

## 5. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R-HOME001-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] Không TM 🔴 fail
