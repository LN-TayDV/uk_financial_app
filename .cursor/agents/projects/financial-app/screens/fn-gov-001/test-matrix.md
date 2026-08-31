# fn-gov-001 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**: render đúng
> field/layout theo SPEC.md, KHÔNG phải test tính đúng nghiệp vụ chốt sổ thật (chưa có logic thật).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn (tab Chốt một kỳ) | `mount()` | P-01 render mock |
| OP-02 | Đổi kỳ chốt (dropdown) | `selectedPeriodId` v-model | P-02 filter client |
| OP-03 | Bấm Chốt số kỳ | `certifySingle()` | P-03 mock action + rule block |
| OP-04 | Bấm Mở lại — lý do | `openReopenSingle()` / `confirmReopenSingle()` | P-03 mock action + required field |
| OP-05 | Wizard bước 1 — chọn dải/preset | `applyPreset()` | P-02 filter client |
| OP-06 | Wizard bước 2 — ma trận sẵn sàng | `wizardMatrix` computed + `toggleSkipPeriod()` | P-02 derive |
| OP-07 | Wizard bước 3 — Chốt hàng loạt | `runBulkCertify()` | P-03 mock action + partial success |
| OP-08 | Đổi tab (Chốt một kỳ ↔ Wizard) | `setTab()` | P-04 navigate nội bộ |
| OP-09 | Dải wizard không có kỳ Đủ | — | P-05 empty state |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Mock 10 kỳ, mặc định `2026-Q2` (packStatus Đủ) | Mở màn | Checklist 4 mục đều check, badge "Nháp", nút Chốt bật | Checklist sai, nút disable nhầm | UAT-GOV-01 | 🟠 | FE render | sửa VM mock |

### OP-02 — Đổi kỳ chốt

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Chuyển sang `2026-Q1` (packStatus Thiếu — BCTC thiếu) | Đổi dropdown kỳ | Checklist "BCTC đủ Dupont/Z" unchecked, nút Chốt disable | Không re-tính, giữ trạng thái kỳ cũ | UAT-GOV-02 | 🟠 | FE render | sửa `selectedRow`/`selectedChecklist` |

### OP-03 — Chốt số kỳ

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-03-01 | Kỳ `2026-Q1` (Thiếu) đang chọn | Bấm Chốt số kỳ | Không có gì xảy ra (blocked) | Vẫn tạo CERT dù thiếu dữ liệu | UAT-GOV-02 | 🔴 | FE render | sửa `certifySingle()` |
| TM-03-02 | Kỳ `2025-Q2` (Warn — NH Stale) đang chọn | Bấm Chốt số kỳ | Hiện confirm "Một số nguồn đã cũ. Vẫn chốt?" trước khi tạo CERT | Chốt thẳng không hỏi | — | 🟠 | FE render | sửa `certifySingle()` |
| TM-03-03 | Kỳ `2026-Q2` (Đủ) đang chọn | Bấm Chốt số kỳ | Badge → "Đã chốt", có `CertificationId`, audit log thêm dòng "Chốt" | Badge không đổi / audit thiếu dòng | UAT-GOV-01 | 🟠 | FE render | sửa `certifySingle()` |

### OP-04 — Mở lại kỳ

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-04-01 | Kỳ đã "Đã chốt" (`2025-Q4`), lý do để trống | Bấm "Xác nhận mở lại" | Nút xác nhận vẫn disable — không cho submit lý do rỗng | Cho xác nhận khi rỗng | UAT-GOV-03 | 🔴 | FE render | sửa `confirmReopenSingle()` |
| TM-04-02 | Nhập lý do hợp lệ | Bấm "Xác nhận mở lại" | Badge → "Mở lại", audit log thêm dòng có lý do | Không ghi audit / badge sai | UAT-GOV-03 | 🟠 | FE render | sửa `confirmReopenSingle()` |

### OP-05/06 — Wizard bước 1–2

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-05-01 | Đang ở bước 1 | Bấm preset "8Q" | `BulkFrom=2024-Q3`, `BulkTo=2026-Q2` | Preset lệch dải | UAT-GOV-07 (tương tự) | 🟡 | FE render | sửa `applyPreset()` |
| TM-05-02 | Đang ở bước 2, dải 8Q | Xem ma trận | Kỳ `2024-Q3` (Trống) → packStatus "Thiếu", action "Bỏ qua", checkbox disabled | Cho tick "included" kỳ Trống | UAT-GOV-05 | 🔴 | FE render | sửa `wizardMatrix` |
| TM-05-03 | Tick "Chấp nhận stale" | Xem ma trận | Kỳ Warn (`2025-Q2`) chuyển `included=true`, action "Sẽ chốt — confirm stale" | Không re-tính khi toggle AcceptStale | UAT-GOV-05 | 🟠 | FE render | sửa `wizardMatrix`/`acceptStale` |

### OP-07 — Wizard bước 3 (Chốt hàng loạt)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-06-01 | Dải 8Q, AcceptStale=true | Bấm "Chốt hàng loạt" | Kỳ `2025-Q4` báo lỗi (mock), các kỳ khác vẫn ra CERT; dialog "{n} kỳ đã chốt · {m} lỗi" | Rollback hết khi có 1 lỗi | UAT-GOV-06 | 🔴 | FE render | sửa `runBulkCertify()` |

### OP-09 — Empty state wizard

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-07-01 | Dải chọn chỉ gồm kỳ Thiếu (vd riêng `2024-Q3`) | Xem bước 2/3 | Nút "Chốt hàng loạt" disable + copy "Không có kỳ nào sẵn sàng — [DATA-06] nạp lịch sử." | Cho bấm chốt hàng loạt dải rỗng | — | 🟡 | FE render | sửa empty state |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock `periodMatrix`/derive packStatus | TM-01-*, TM-02-01, TM-05-02 |
| Rule Chốt/Mở lại (single) | TM-03-*, TM-04-* |
| Rule wizard (preset/skip/AcceptStale/bulk certify) | TM-05-*, TM-06-01, TM-07-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01, TM-02-01 | Mở màn, đổi kỳ, quan sát checklist/badge |
| TM-03-* | Đổi kỳ theo từng case (Thiếu/Warn/Đủ), bấm Chốt, quan sát |
| TM-04-* | Bấm Mở lại, thử để trống rồi nhập lý do |
| TM-05-*, TM-06-01, TM-07-01 | Sang tab Wizard, đi qua 3 bước, quan sát ma trận + kết quả job |

---

## 5. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R-GOV001-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] Không TM 🔴 fail
