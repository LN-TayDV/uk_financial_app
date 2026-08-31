# SET-APAR-01 — Hạn mức tín dụng & kỳ hạn

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | APAR |
| **Parent** | [APAR/README.md](../../APAR/README.md) |
| **Menu** | Công nợ → Cài đặt → Hạn mức & kỳ hạn |
| **Persona chính** | KTT, CFO, QTV |
| **Priority MVP** | P1 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Master hạn mức tín dụng, số ngày nợ và % CK sớm theo đối tác — dùng cảnh báo analytics APAR. Hiển thị **chuẩn bucket aging** (readonly) — không chặn giao dịch.

## 2. User story

> Là **KTT**, tôi muốn **đặt hạn mức 500 triệu cho KH A**, để **APAR-01 báo đỏ khi vượt 80%**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| APAR settings | — | SET-APAR-01 |
| APAR-01 vượt HM | Banner | SET-APAR-01 sửa đối tác |

## 4. Bố cục (wire)

```
┌─ Tab: [Hạn mức đối tác] [Chuẩn aging (readonly)] ────────────────────────────────┐
│ Lọc: [KH ▼] [NCC ▼]  [Thêm đối tác] [Import master P1]                          │
│ Grid: Đối tác | Loại | Hạn mức | Số ngày nợ | % CK sớm | % cảnh báo | [Sửa]     │
├─ Form thêm/sửa (drawer/panel) ───────────────────────────────────────────────────┤
│ [Lưu] [Hủy]                                                                      │
├─ Tab aging: bảng 5 bucket cố định + copy dpd ───────────────────────────────────┤
└─ (Không cho sửa cutoffs trên MVP)                                                │
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `DoiTac` | Đối tác | Search/lookup | ✓ | |
| `LoaiDoiTac` | KH / NCC | Dropdown | ✓ | |
| `HanMucTinDung` | Hạn mức | Tiền | ✓ | Analytics |
| `SoNgayChoNo` | Số ngày nợ | Số | | Mặc định 30 — tham chiếu tenor, **không** thay cutoffs bucket |
| `ChietKhauThanhToanSom` | % CK sớm | % | | Mô phỏng APAR-02 |
| `CanhBaoDatPhanTram` | % cảnh báo | % | | Mặc định 80% |

### 5.1 Chuẩn aging (readonly — SSOT G3)

Hiển thị bảng giống APAR-01 §5.1. MVP **không** cho QTV sửa biên; Out P2 nếu cần theo ngành.

## 6. Table · Chart · Đa kỳ

N/A (master CRUD).

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Lưu** | Persist | KTT, CFO, QTV |
| **Hủy** | Discard | |
| **Thêm đối tác** | Form mới | KTT |
| **Import master** | Bulk (P1) | QTV |

## 8. Quy tắc & validation

1. HanMuc > 0; CanhBao 1–100%.
2. Đối tác unique per loại.
3. Vượt HM trên aging → màu đỏ APAR-01.
4. Bucket aging lấy từ chuẩn hệ thống — không nhập tay.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/apar/credit-limits` |
| GET | `/settings/apar/aging-buckets` → fixed catalog |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa HM | APAR không tô đỏ % HM |
| Không đối tác | *"Chưa cấu hình hạn mức."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETAPAR01-01 | HM 500M, nợ 450M, CB 80% | APAR-01 | Cảnh báo vàng/đỏ |
| UAT-SETAPAR01-02 | Lưu CK 2% | APAR-02 | Tiết kiệm mô phỏng dùng 2% |
| UAT-SETAPAR01-03 | Tab aging | Xem | 5 bucket đúng copy; không sửa được |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Import master từ ERP | P1 | DATA / tích hợp |
| 2 | Sửa cutoffs bucket | Out | P2 |
| 3 | **Bug thật (Critical), đã sửa 20/07/2026:** 2 tab hiển thị đồng thời | ✅ Done | `.tabs` có 2 nút nhưng không có `.panel`/`.panel.show` nào — cả "Danh mục hạn mức" lẫn "Chuẩn phân tuổi nợ" luôn hiện cùng lúc, đúng anti-pattern "Tier 0" đã fix ở nhiều màn khác (CFO-01/02/04, DATA-01/04/05) nhưng APAR chưa từng qua đợt đó. Đã bọc 2 panel + wire JS tab switch thật |
| 4 | **0 `<script>`, đã wire 20/07/2026** | ✅ Done | "Sửa" (3 dòng)/"Thêm đối tác"/"Nhập dữ liệu gốc"/"Lưu"/"Hủy" đều không phản hồi — tự vi phạm UAT-SETAPAR01-01/02 của chính SPEC (cảnh báo APAR-01/02 phụ thuộc hạn mức lưu ở đây). Đã wire: Sửa nạp dòng vào form, Thêm đối tác tạo dòng mới, Lưu ghi đè dòng + đồng bộ cột, Hủy khôi phục, Nhập dữ liệu gốc flash ghi chú P1 (chưa có bulk import thật) |
| 5 | **Data Collection/Component, đã sửa 20/07/2026** | ✅ Done | SPEC §5 ghi kiểu component "Search/lookup" cho `DoiTac` nhưng HTML render `<input type="text">` tự do — gõ tay có thể lệch tên với APAR-01/02 (vd "Cty ABC" vs "Công ty ABC"), phá đối chiếu số liệu chéo. Đổi thành `<input list>` + `<datalist>` liệt kê đúng danh sách đối tác đã có trên APAR-01/02 |

**Formula Coverage summary:** N/A — màn Setting thuần tham số (`HanMucTinDung`/`SoNgayChoNo`/
`ChietKhauThanhToanSom`/`CanhBaoDatPhanTram`), không tính công thức nào trực tiếp; tab "Chuẩn phân
tuổi nợ" chỉ đọc lại chuẩn 5-bucket dùng chung (không phải công thức riêng).

**Data Source Classification (bước 4b):** `DoiTac` = `Kế thừa màn khác` (lookup từ danh mục AR/AP đã
Import, sau khi sửa hôm nay). `HanMucTinDung`/`SoNgayChoNo`/`ChietKhauThanhToanSom`/`CanhBaoDatPhanTram`
= `Nhập tay tối thiểu` (chính sách tín dụng do CFO/KTT tự quyết định theo từng đối tác — không thể suy
diễn tự động). Tab "Chuẩn phân tuổi nợ" = `Tính tự động`/readonly, không phải input.

**Đã đóng:** Form Lưu/Hủy + tab chuẩn aging readonly (G3).

## 13. Liên kết

- Parent: [APAR/README.md](../../APAR/README.md)
- APAR-01: [MAIN-APAR-01](../MAIN-APAR-01/)
