# SET-CF-03 — TCTD được cấp phép giao dịch phái sinh ngoại hối

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | CF |
| **Parent** | [CF/README.md](../../CF/README.md) |
| **Menu** | Dòng tiền → Cài đặt → TCTD phái sinh ngoại hối |
| **Persona chính** | CFO, QTV |
| **Priority MVP** | P2 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Danh sách TCTD được NHNN cấp phép giao dịch phái sinh ngoại hối (VB-17) và tỷ giá tham chiếu — feed MAIN-CF-04 để đối chiếu tính hợp lệ từng hợp đồng.

## 2. User story

> Là **QTV**, tôi muốn **duy trì danh sách TCTD được phép giao dịch phái sinh ngoại hối**, để **MAIN-CF-04 tự động phát hiện hợp đồng nào đang giao dịch với đối tác không hợp lệ**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| MAIN-CF-04 | Hợp đồng TCTD chưa xác minh | SET-CF-03 |

## 4. Bố cục (wire)

```
┌─ Danh sách TCTD được cấp phép: TCTD | Loại hình được phép | Ghi chú ───────────┐
├─ Tỷ giá tham chiếu: Nguồn tỷ giá trung tâm (readonly) | Biên độ giao dịch (%) ─┤
└─ [Lưu] [Hủy] [→ Xem MAIN-CF-04] ────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TenTCTD` | TCTD | Text | ✓ | |
| `LoaiHinhDuocPhep` | Loại hình được phép | Multi-select | ✓ | Forward / Swap / Option |
| `GhiChu` | Ghi chú | Text | | |
| `NguonTyGiaTrungTam` | Nguồn tỷ giá trung tâm | Label | | Nguồn: Thị trường — NHNN công bố hàng ngày, readonly |
| `BienDoGiaoDich` | Biên độ giao dịch | % | ✓ | Mặc định ±5%, theo quy định NHNN hiện hành |

## 6. Table · Chart · Đa kỳ

N/A — danh mục cấu hình, không phải chuỗi thời gian.

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Lưu** | Persist, MAIN-CF-04 đối chiếu lại | QTV, CFO |
| **Hủy** | Discard | CFO |
| **→ Xem MAIN-CF-04** | Deep-link | CFO |

## 8. Quy tắc & validation

1. `TenTCTD` phải là TCTD thực tế được NHNN cấp phép giao dịch phái sinh ngoại hối (VB-17) — QTV chịu trách nhiệm xác minh trước khi thêm vào danh sách.
2. `BienDoGiaoDich` phải khớp biên độ NHNN công bố hiện hành — đổi biên độ ảnh hưởng cảnh báo lệch tỷ giá kỳ hạn trên MAIN-CF-04.
3. Xóa 1 TCTD khỏi danh sách → mọi hợp đồng đang mở với TCTD đó trên MAIN-CF-04 chuyển badge cảnh báo ngay (không xóa hợp đồng, chỉ đổi trạng thái).

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cf/authorized-fx-counterparties` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa có TCTD nào | *"Chưa cấu hình TCTD được phép — mọi hợp đồng phái sinh trên MAIN-CF-04 sẽ bị cảnh báo."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCF03-01 | Thêm 1 TCTD mới | Lưu | MAIN-CF-04 nhận diện hợp đồng với TCTD đó là hợp lệ |
| UAT-SETCF03-02 | Xóa 1 TCTD đang có hợp đồng mở | Lưu | MAIN-CF-04 badge hợp đồng đó chuyển cảnh báo |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Đồng bộ danh sách TCTD cấp phép tự động từ NHNN (hiện nhập tay) | P3 | Cần nguồn dữ liệu công khai đáng tin cậy |
| 2 | **Interactivity, đã sửa 19/07/2026 (Prototype Refactor pass 2)** | ✅ Done | 0 `<script>` — 4 nút "Sửa" + "Thêm TCTD" không có form nào để mở (gap thiết kế, không chỉ thiếu JS — §4 layout gốc không có khối add/edit), "Lưu"/"Hủy" biên độ giao dịch không phản hồi. Đã thêm modal dùng lại `.modalMask`/`.modalBox` (`_shared/app-ui.css`, cùng pattern MAIN-CF-01/CFO-09) cho Thêm/Sửa TCTD (tên + checkbox Forward/Swap/Option + ghi chú); wire Lưu/Hủy biên độ giao dịch |

**Đã đóng:** Backport từ artifact thiết kế trước — VB-17.

## 13. Liên kết

- Parent: [CF/README.md](../../CF/README.md)
- MAIN-CF-04: [MAIN-CF-04.md](../MAIN-CF-04/)
