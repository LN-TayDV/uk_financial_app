# SET-CFO-03 — Danh sách TCTD & Hạn mức tín dụng

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Cài đặt → Hạn mức tín dụng NH |
| **Persona chính** | CFO, QTV |
| **Priority MVP** | P1 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Cấu hình % hạn mức cấp tín dụng cho 1 khách hàng áp dụng theo lộ trình Luật Các TCTD 2024 (Điều 136) và danh sách TCTD DN đang quan hệ tín dụng — feed MAIN-CFO-05.

## 2. User story

> Là **QTV**, tôi muốn **cập nhật % hạn mức theo đúng lộ trình pháp luật từng năm**, để **MAIN-CFO-05 tính đúng dư địa vay còn lại tại mỗi ngân hàng**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| MAIN-CFO-05 | Sửa tham số hạn mức | SET-CFO-03 |

## 4. Bố cục (wire)

```
┌─ Lộ trình % hạn mức 2024→2029 (grid đa năm, chỉ năm hiện tại sửa được) ────────────┐
│ Năm | % hạn mức 1 KH | % hạn mức nhóm liên quan                                    │
├─ Danh sách TCTD: TCTD | Vốn tự có | % hạn mức | Hạn mức tối đa (tính) | Ghi chú────┤
└─ [Lưu] [Hủy] [→ Xem MAIN-CFO-05] ───────────────────────────────────────────────┘
```

*Wire §4 — mở rộng 2026-07-18 (Screen Ecosystem Design): "Mốc thời gian áp dụng" (1 mốc) → grid đa năm 2024-2029, đúng như `legacy fst002/b`/`frs002/b` từng thiết kế ("time-series read-only grid").*

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `LoTrinhHanMuc[]` | Lộ trình % hạn mức 2024-2029 | Grid | | 2024:14%/23% → 2029:10%/15%; chỉ dòng năm hiện tại sửa được, các năm khác readonly để tra cứu |
| `TyLeHanMuc1KH` | % hạn mức áp dụng 1 khách hàng (năm hiện tại) | % | ✓ | Nguồn: Giả định (mốc lộ trình VB-11: 14% 2024 → 10% 2029) — đọc từ dòng năm hiện tại trong `LoTrinhHanMuc[]` |
| `TyLeHanMucNhomLienQuan` | % hạn mức nhóm khách hàng liên quan (năm hiện tại) | % | | Lộ trình riêng 23%→15% |
| `TenTCTD` | Ngân hàng | Text | ✓ | |
| `VonTuCoNH` | Vốn tự có TCTD | Tiền | ✓ | Nguồn: Tham chiếu — công bố NHNN/BCTC ngân hàng |
| `HanMucToiDa` | Hạn mức tối đa (tính) | Tiền | | Auto = VonTuCoNH × TyLeHanMuc1KH — Phân tích |

## 6. Table · Chart · Đa kỳ

N/A — tham số scalar theo lộ trình pháp luật, không phải chuỗi thời gian.

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Lưu** | Persist, MAIN-CFO-05 tính lại | QTV, CFO |
| **Hủy** | Discard | CFO |
| **→ Xem MAIN-CFO-05** | Deep-link | CFO |

## 8. Quy tắc & validation

1. `TyLeHanMuc1KH` phải nằm trong dải lộ trình hợp lệ theo năm hiện tại (10–14%) — cảnh báo nếu QTV nhập ngoài dải mà không có văn bản hướng dẫn NHNN đính kèm.
2. `VonTuCoNH` là số **của ngân hàng** (không phải của DN) — lấy từ báo cáo công khai vốn tự có theo quy định NHNN, cập nhật định kỳ (không phải mỗi kỳ phân tích).
3. `HanMucToiDa` chỉ là trần lý thuyết — không đảm bảo NH thực cấp đúng số này.
4. **`LoTrinhHanMuc[]` chỉ dòng năm hiện tại được sửa** — các năm khác (quá khứ/tương lai theo lộ trình đã ban hành) readonly, dùng để `MAIN-CFO-05`/phân tích kỳ quá khứ tra đúng % hạn mức áp dụng tại thời điểm đó, không áp nhầm % năm hiện tại cho kỳ lịch sử khác.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cfo/credit-limit-params` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa có TCTD nào | *"Chưa cấu hình TCTD nào — thêm ít nhất 1 để MAIN-CFO-05 tính hạn mức."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCFO03-01 | Đổi % hạn mức 1 KH | Lưu | MAIN-CFO-05 tính lại HanMucToiDa mọi NH |
| UAT-SETCFO03-02 | % ngoài dải lộ trình hợp lệ | Lưu | Cảnh báo xác nhận |
| UAT-SETCFO03-03 | Xem grid lộ trình | Mở màn | 6 dòng 2024-2029, chỉ dòng 2026 (hiện tại) có ô nhập, các dòng khác readonly |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Import Vốn tự có TCTD tự động (feed từ nguồn công khai NHNN) | P2 | Hiện nhập tay |
| 2 | ~~Grid lộ trình đa năm~~ | ✅ Done | Mở rộng 2026-07-18 (Screen Ecosystem Design) — trước chỉ có 1 mốc hiện tại, nay có đủ 2024-2029 đúng thiết kế legacy `fst002/b` |

**Đã đóng:** Backport từ artifact thiết kế trước — VB-11 Điều 136.

**Sửa 19/07/2026 (Prototype Refactor — CFO first):** `index.html` không có `<script>` nào — 4 nút
"Sửa" bảng TCTD và "Thêm TCTD" đều không phản hồi (chỉ dòng năm 2026 ở lộ trình vốn đã có `<input>`
sống nhưng không đâu dùng tới). Đã thêm JS: "Sửa" chuyển ô "Vốn tự có" của đúng hàng đó sang input
sửa tại chỗ, "Xong" tính lại `HanMucToiDa` = Vốn tự có × % hạn mức 2026 hiện hành; đổi % hạn mức 2026
trên lộ trình cũng tính lại toàn bộ `HanMucToiDa` các hàng theo tỷ lệ mới; "Thêm TCTD" thêm hàng mới
(prompt tên + vốn tự có, tự tính hạn mức) — cùng đúng con số 17.040 tỷ VCB đã đối chiếu khớp
MAIN-CFO-05 (không đổi số liệu, chỉ thêm khả năng sửa).

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- MAIN-CFO-05: [MAIN-CFO-05.md](../MAIN-CFO-05/)
