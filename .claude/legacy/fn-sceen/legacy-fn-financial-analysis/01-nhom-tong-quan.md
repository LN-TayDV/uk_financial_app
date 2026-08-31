# fn-ovw — Nhóm Tổng quan

> Đọc [00-khung-phap-ly.md](./00-khung-phap-ly.md) trước. File này là PHẦN 2 (thiết kế màn).

## PHẦN 1 — Văn bản liên quan (tham chiếu)

| Mã | Vai trò trong nhóm này |
|---|---|
| VB-09 | Lịch tuân thủ thuế → nhắc hạn nộp ở Trung tâm thông báo |
| (Đèn "Tuân thủ pháp lý" tổng hợp trạng thái từ VB-06, VB-10, VB-11, VB-14 do các nhóm khác quản) |

Chi tiết từng văn bản: PHẦN 1 tổng.

---

## PHẦN 2 — Thiết kế màn

### `fov001/a` — Dashboard tổng quan (MAIN)

| Tab | Nội dung hiển thị | Công thức / nguồn | Tham chiếu |
|---|---|---|---|
| Dashboard 5 đèn | 5 đèn tín hiệu màu (xanh/vàng/đỏ): **Thanh khoản · Hiệu quả · Đòn bẩy · Sinh lời · Tuân thủ pháp lý** | Mỗi đèn = so sánh chỉ số thực tế vs ngưỡng cấu hình (Setting các nhóm) | Ngưỡng: frs001/b, fst002/b |
| Trung tâm thông báo | Danh sách cảnh báo tự động khi **vượt ngưỡng**: D/E vượt trần, lãi vay vượt 30% EBITDA, nợ quá hạn >3 tháng, đến hạn nộp thuế | Kéo trạng thái từ các màn nhóm Rủi ro + lịch VB-09 | VB-09, VB-06, VB-14 |
| Chọn DN/kỳ | Chuyển workspace (đa DN), chọn kỳ báo cáo & kỳ so sánh | — | — |

**Nguyên tắc:** Dashboard **chỉ đọc** — không tính lại công thức, chỉ tổng hợp kết quả & so ngưỡng. Đèn "Tuân thủ pháp lý" đỏ khi bất kỳ ràng buộc cứng nào bị vi phạm (trần lãi vay, hạn mức tín dụng, D/E, nợ quá hạn).

### `fov001/b` — Setting: Cấu hình dashboard & thông báo

| Tham số | Dùng cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Bật/tắt từng đèn tín hiệu (5 đèn) | Hiển thị Dashboard | `nts-checkbox` × 5 — mặc định: tất cả **bật** | — |
| Kênh nhận cảnh báo | Trung tâm thông báo (in-app / email) | `nts-multi-checkbox` (In-app, Email) — mặc định: **In-app bật**, Email tắt | ít nhất 1 kênh phải bật |
| Kỳ so sánh mặc định | Tab Chọn DN/kỳ | `nts-combo-box` (Kỳ liền trước \| Cùng kỳ năm trước) — mặc định: **Kỳ liền trước** | required |
| Mức độ đèn (ngưỡng xanh–vàng–đỏ) | Tổng hợp | *(không có field nhập số)* — chỉ bảng ánh xạ tĩnh tone→màu, đọc ngưỡng thật từ Setting nhóm | **Không đặt ngưỡng nghiệp vụ ở đây** — ngưỡng gốc nằm ở Setting từng nhóm; màn này chỉ ánh xạ ngưỡng → màu |

> Ngưỡng nghiệp vụ thật (D/E, TIE, trần lãi vay…) **không** cấu hình tại đây mà ở Setting của nhóm tương ứng — tránh 2 nguồn sự thật. Màn này chỉ quyết định cách **hiển thị** trạng thái.
> Layout: `app-page-layout` (`:max-width="720"`) bọc `app-form-layout` — xem [vue-ui-components/01](../vue-ui-components/01-screen-layouts.md).
