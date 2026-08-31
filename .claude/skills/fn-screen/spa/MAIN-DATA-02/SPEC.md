# MAIN-DATA-02 — Bộ BCTC (B01 / B02 / B03)

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | DATA |
| **Parent** | [DATA/README.md](../../DATA/README.md) |
| **Menu** | Nguồn dữ liệu → Bộ BCTC |
| **Persona chính** | KTT, QTV |
| **Priority MVP** | P0 |
| **Độ chín** | A |

---

## 1. Mục đích (1–2 câu)

Quản lý bộ chỉ tiêu BCTC theo kỳ dùng cho mô hình phân tích — import, validate, publish nháp; không phải UX lập BCTC từ sổ.

## 2. User story

> Là **KTT**, tôi muốn **import và xem trước BCTC theo thông tư**, để **đảm bảo đủ field cho Dupont, Z-Score và CF-03**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| DATA-01 | Ô BCTC Thiếu | DATA-02 |
| CFO-01 | Xem BCTC gốc | DATA-02 kỳ đang chọn |
| Explain drill | → dòng BCTC | DATA-02 highlight field |

## 4. Bố cục (wire)

```
┌─ Tab: [Bộ chỉ tiêu phẳng] [B01 CDKT] [B02 KQHĐ] [B03 LCTT] [Lịch sử version] ──┐
│ Kỳ: [2026-Q2 ▼]  TT99  [Import JSON/Excel] [Xem trước] [So với kỳ trước]       │
│ [Publish nháp BCTC]                                                              │
├─ Grid: Mã | Nhãn VN | Giá trị | Đơn vị | Bắt buộc pack | Nguồn cột | Lỗi ─────┤
│ DT | Doanh thu thuần | 180.000.000.000 | ₫ | Dupont,DSO | col_DT |            │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `KyBaoCao` | Kỳ báo cáo | Dropdown | ✓ | |
| `CheDoKeToan` | Chế độ kế toán | Label | | SET-SYS-01 |
| `MaChiTieu` | Mã chỉ tiêu | Text | | DT, LNST, TS… |
| `NhanVN` | Nhãn VN | Text | | |
| `GiaTri` | Giá trị | Tiền/Số | ✓* | *theo pack |
| `DonVi` | Đơn vị | Label | | ₫ |
| `PackBatBuoc` | Pack bắt buộc | Badge | | Dupont, Z… |
| `NguonCotFile` | Cột file import | Text | | |
| `LoiValidate` | Lỗi | Text | | V-BCTC-* |
| `DeltaKyTruoc` | Δ% kỳ trước | % | | readonly |

**Field bắt buộc Dupont+Z:** DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, LN_GIU_LAI, WC.

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | SINGLE (kỳ chọn) |
| Grain · Horizon | Q/M/Y |
| Bảng | Grid chỉ tiêu; tab Lịch sử version |
| Chart | N/A — So kỳ trước dạng cột Δ% (P1) |
| series_id | N/A |
| TC-01…05 | N/A |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Import JSON/Excel** | Upload + validate | KTT, QTV |
| **Xem trước** | Preview trước publish | KTT |
| **So với kỳ trước** | Hiện Δ% | KTT, CFO |
| **Publish nháp BCTC** | Cập nhật DATA-01 | KTT |
| **Tab Lịch sử version** | Xem version/hash | KTT, CFO |

## 8. Quy tắc & validation

1. V-BCTC-01/02 từ IMPORT-SCHEMAS.
2. Mapping mã ↔ dòng TT theo SET-DATA-02.
3. Đổi TT (SYS-01) → cảnh báo remap; không tự xóa số cũ.
4. Sau publish → cập nhật ma trận DATA-01.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/data/bctc/{periodId}` |
| POST | `/data/bctc/import` |
| POST | `/data/bctc/{periodId}/publish-draft` |
| GET | `/data/bctc/{periodId}/versions` |
| GET | `/data/bctc/{periodId}/compare?prevPeriodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa import | *"Chưa có BCTC kỳ này. [Import hoặc tải mẫu]"* |
| Lỗi validate | *"File có {n} lỗi — xem chi tiết từng dòng"* |
| CERT đã chốt | *"Kỳ đã chốt — cần mở lại GOV để ghi đè"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-DATA02-01 | File sample hợp lệ | Import + Publish | DATA-01 BCTC = Đủ |
| UAT-DATA02-02 | Thiếu LNST | Import | Lỗi V-BCTC; không publish |
| UAT-DATA02-03 | 2 version | Tab Lịch sử | Hiện hash + thời gian |
| UAT-DATA02-04 | So kỳ trước | Bấm nút | Δ% từng chỉ tiêu |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Chart Δ% waterfall | P1 | Sau grid ổn định |
| 2 | ~~**Tab "Bộ chỉ tiêu phẳng"/"B01 CDKT"/"B03 LCTT"/"Lịch sử version" chưa có nội dung**~~ | ✅ Done | **19/07/2026 — BA đã quyết định hướng (b):** mở rộng đủ B01 (CĐKT)/B03 (LCTT) theo mẫu chuẩn TT99/2025 (thay TT200), số liệu suy ra nhất quán 2 chiều — Tổng TS = Tổng NV = 420 tỷ khớp field `TS`/`VCSH`+`NO` đã có; Tiền cuối kỳ B03 = 154,23 tỷ khớp chính xác `MAIN-CF-01`/`MAIN-DATA-03`; Phải thu/Phải trả B01 khớp `MAIN-APAR-01`/`02`. Tab "Bộ chỉ tiêu phẳng" = union 15 field theo đúng `IMPORT-SCHEMAS.md §2.1` (đã cập nhật thêm §2.1b ghi lại cấu trúc B01/B03 mở rộng). Dòng `WC` vẫn giữ nguyên trạng thái lỗi `V-BCTC-02` ở cả 2 tab (B02 gốc + Bộ chỉ tiêu phẳng) — không tự sửa lỗi demo có chủ đích. Tab "Lịch sử version" = 4 dòng version/hash/CERT mẫu. |

## 13. Liên kết

- Parent: [DATA/README.md](../../DATA/README.md)
- Schema §2: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
- SET-DATA-02: [SET-DATA-02.md](../SET-DATA-02/)
