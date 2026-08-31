---
name: rules-10-nguyen-tac
description: >-
  10.01 — Nguyên tắc chung. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10.01 — Nguyên tắc chung

## Mục lục (§1…§1)

1. [Nguyên tắc chung](#nguyên-tắc-chung)

## §1 Nguyên tắc chung

# Nguyên tắc thiết kế chung — Decision Analytics (Việt Nam)

> Đọc file này **trước** khi mở bất kỳ phân hệ nào.  
> Sản phẩm: **phân tích & ra quyết định** — không phải phần mềm làm sổ cho KT viên.

---

## 0. Định vị nhanh

| Làm | Không làm trên UI chính |
|-----|-------------------------|
| KPI, chart, scenario, mô hình `#CT`, import dữ liệu | Nhật ký hạch toán, duyệt đề xuất chi, HĐĐT OCR, nhắc nợ Zalo |

### 0.1 Rule vàng — Bảng · Time-series · Đa kỳ

Mọi màn insight mặc định theo hướng **table-first + chuỗi thời gian + nhiều tháng/quý/năm** (không chỉ snapshot 1 kỳ).

| | |
|--|--|
| SSOT | [00-quy-tac-bang-time-series-da-ky.md](./00-quy-tac-bang-time-series-da-ky.md) |
| Catalog | [charts-timeseries.md](../09-product-ba/catalog/charts-timeseries.md) |
| Law / Gate | [`../RULES.md`](../../RULES.md) · [`../08-validation/01_gate/SKILL.md`](../08-validation/01_gate/SKILL.md) |
| TS Hub | [TS/README.md](./TS/README.md) — **deprecated** |

---

## 1. Ngôn ngữ & thuật ngữ

| Quy tắc | Ví dụ đúng | Tránh |
|---------|------------|-------|
| Thuật ngữ KT VN trên nhãn | Phải thu, Lưu chuyển tiền tệ | Accounts Receivable làm title |
| Viết tắt quen | VAT, BCTC, WACC, NPV, IRR, DSO | Calque tiếng Anh trên nút |
| Nút hành động | **Lưu**, **Import**, **Chạy mô phỏng**, **Xuất Excel** | Save, Submit |
| Trạng thái dữ liệu | Đã nạp, Stale, Lỗi import | Pending sync (không dịch) |

---

## 2. Định dạng hiển thị

| Loại | Chuẩn | Ví dụ |
|------|-------|-------|
| Tiền VND | Dấu `.` nghìn + `₫` | `154.230.000.000 ₫` |
| Ngày | `dd/MM/yyyy` | `11/07/2026` |
| Tỷ lệ | Dấu phẩy thập phân | `12,5%` |

---

## 3. Chế độ kế toán (để đọc BCTC đúng)

| Thông tư | Đối tượng |
|----------|-----------|
| TT 200/2014 | DN lớn (lịch sử) |
| TT 99/2025 | DN lớn từ 01/01/2026 |
| TT 133/2016 | DN vừa & nhỏ |

Chọn tại **SET-SYS-01**. Mapping dòng BCTC khi **Import** (MAIN-DATA-01) — không duy trì CoA editor trong sản phẩm.

---

## 4. Vai trò & phân quyền

| Mã | Tên | Vai trò trong sản phẩm |
|----|-----|------------------------|
| CFO | Giám đốc tài chính | ★ User chính — phân tích, mô phỏng |
| GD | Giám đốc / TGĐ | ★ Xem HOME + cảnh báo quyết định |
| KTT | Kế toán trưởng | ◆ Xác nhận import, cấu hình kỳ/TT |
| QTV | Quản trị | ◆ SET-SYS, kết nối nguồn |
| KT | Kế toán viên | ◦ Chỉ xem (nếu được cấp) — **không** có workspace ghi sổ |
| NV | Nhân viên | ✗ Không còn journey đề xuất chi |

---

## 5. Trường dùng chung

| Mã | Nhãn VN | Kiểu | Ghi chú |
|----|---------|------|---------|
| `KyBaoCao` | Kỳ báo cáo | Dropdown | Tháng / Quý / Năm — hoặc kỳ cuối của dải |
| `TuKy` / `DenKy` | Từ kỳ / Đến kỳ | Period | **Ưu tiên** trên màn insight (RANGE) |
| `Grain` | Độ phân giải | M/Q/Y/W/D | |
| `AnalysisMode` | Chế độ kỳ | Enum | SINGLE · COMPARE_2 · RANGE · YOY · TTM |
| `TuNgay` / `DenNgay` | Từ / Đến ngày | Date | CF grain D |
| `BoPhan` | Bộ phận | Dropdown | Lọc phân tích (nếu có) |
| `TrangThai` | Trạng thái | Badge | Dữ liệu / cảnh báo / CERT |
| `GhiChu` | Ghi chú | Textarea | ≤ 500 ký tự |
| `FormulaRef` | Mã công thức | Tooltip | `#17`, `#88`… |

**Thanh kỳ chung (P0):** mọi màn insight nhúng component [`UI-PERIOD-BAR`](../../fn-screen/spa/UI-PERIOD-BAR/SPEC.md) (`grain` · `TuKy`/`DenKy` · `AnalysisMode` · preset). Chi tiết spine/mode: [00-quy-tac-bang…](./00-quy-tac-bang-time-series-da-ky.md).

---

## 6. Menu trái (sidebar)

| Icon | Nhãn | Màn vào |
|------|------|---------|
| 🏠 | Trang chủ | HOME-00 |
| 📊 | Phân tích CFO | MAIN-CFO-04 |
| 📈 | Phân tích đa kỳ | HOME-00 (`#home00-multiseries`) |
| 🧮 | Công thức | MAIN-FORM-01 |
| 💧 | Dòng tiền | MAIN-CF-02 |
| 🤝 | Công nợ | MAIN-APAR-01 |
| 📥 | Nguồn dữ liệu ★ | MAIN-DATA-01 |
| ✅ | Chốt số kỳ | MAIN-GOV-01 |
| ⚙️ | Cài đặt | SET-SYS-01 |

---

## 7. Mẫu mô tả màn

1. Thông tin chung · 2. Liên kết · 3. Bố cục · 4. Trường · 5. Hành động · 6. Quy tắc · 7. Copy lỗi VN · 8. Căn cứ (nếu có)

---

## 8. Liên kết phân hệ

| File | Link |
|------|------|
| Quy tắc Table / TS / Đa kỳ | [00-quy-tac-bang-time-series-da-ky.md](./00-quy-tac-bang-time-series-da-ky.md) |
| Home | [HOME/README.md](./HOME/README.md) |
| Dòng tiền | [CF/README.md](./CF/README.md) |
| Công nợ | [APAR/README.md](./APAR/README.md) |
| Nguồn dữ liệu | [DATA/README.md](./DATA/README.md) |
| Quản trị số / Explain | [GOV/README.md](./GOV/README.md) |
| CFO | [CFO/README.md](./CFO/README.md) |
| Phân tích đa kỳ (TS) | [TS/README.md](./TS/README.md) |
| Công thức | [FORM/README.md](./FORM/README.md) |
| Cài đặt | [SYS/README.md](./SYS/README.md) |
| Mục lục | [README.md](./README.md) |
