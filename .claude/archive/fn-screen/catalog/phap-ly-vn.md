# Catalog — Gói pháp lý Việt Nam (Risk Intelligence / Decision Analytics)

> Căn cứ cần hiện trên sản phẩm **phân tích** — không phải tuân thủ sổ KT đầy đủ.  
> **Sửa 2026-07-24 (Phase 1):** chỉnh các gán văn bản sai sự thật đã phản biện BA.  
> Spine: [`../product/18-risk-intelligence-vn-spine.md`](../product/18-risk-intelligence-vn-spine.md) · Roadmap: [`../IMPROVEMENT_ROADMAP.md`](../IMPROVEMENT_ROADMAP.md).

---

## 0. Quy tắc gán văn bản (bắt buộc)

| Được | Không |
|------|-------|
| Gắn VB đúng **đối tượng & chủ thể** (DN / NH / CQNN) | Dùng VB làm ngưỡng chiến lược nếu sai chủ thể |
| Phân biệt: ràng buộc tính toán · điều kiện quyết định · chỉ tham chiếu | Radio “3 chế độ” nếu văn bản không phải 3 chế độ song song |
| Ghi ngày hiệu lực / phiên bản | Hard-code một thông tư mãi mãi |

---

## 1. Đọc BCTC đúng chế độ

| Văn bản | Vai trò đúng | Trên sản phẩm |
|---------|--------------|---------------|
| **TT 200/2014/TT-BTC** | Chế độ KT DN (quy mô lớn) — mẫu B01/B02/B03/B09 | Chọn chế độ + map mã dòng |
| **TT 133/2016/TT-BTC** | Chế độ KT rút gọn DNNVV — mẫu khác TT200 | Chọn chế độ + map mã dòng |
| **TT 99/2025/TT-BTC** | **Thay thế TT200** từ năm TC ≥ 2026 (không phải “chế độ thứ 3” cạnh 133/200) | Lộ trình chuyển 200 → 99/2025; không radio 133/200/99 như 3 lựa chọn ngang hàng |
| **TT 99/2018/TT-BTC** | BCTC **tổng hợp đơn vị kế toán nhà nước** — **không** áp DN tư nhân thông thường | **Không** đưa vào radio chế độ DN |
| VAS / mẫu B01–B03 | Chuẩn mực + biểu mẫu theo thông tư đang chọn | Import & hiển thị theo `CheDoKeToan` |

**UI gợi ý:** `CheDoKeToan` = `TT133` | `TT200` | `TT99_2025` (khi áp dụng), kèm năm TC — **không** còn giá trị mơ hồ `TT99`.

---

## 2. Thuế trong mô hình (không tờ khai)

| Văn bản | UI / mô hình |
|---------|----------------|
| Luật TNDN | `ThueSuatTNDN` hiệu dụng (ưu đãi ngành/địa bàn) → WACC / FCF — **không mặc định 20% im lặng** |
| NĐ 132/2020 (+ NĐ 20/2025) | Trần lãi vay 30% EBITDA — **chỉ DN có giao dịch liên kết**; không nhét vào mọi WACC |
| TT 219 VAT | Meta tham chiếu dòng tiền (không EXP/HĐĐT) |
| TT 78 HĐĐT | **Out** sản phẩm này |

---

## 3. Thanh khoản, nợ, tín dụng (insight — đúng chủ thể)

| Văn bản | Vai trò đúng | Trên sản phẩm |
|---------|--------------|---------------|
| TT NHNN / quy định sao kê–thanh toán (vd hệ thống feed NH) | Nguồn import số dư/GD | DATA feed — **không** gắn nhầm TT202 |
| **TT 202/2014/TT-BTC** | **BCTC hợp nhất tập đoàn** | Chỉ khi làm hợp nhất / mẹ–con — **không** dùng cho aging APAR |
| Aging AR/AP | Thực hành quản trị + thuyết minh BCTC | Bucket nội bộ sản phẩm (không viện TT202) |
| **Luật các TCTD Điều 136** | Giới hạn cấp tín dụng **của một NH** với một KH (% vốn tự có NH) | Cảnh báo phía **điều kiện vay/NH** — **không** = “trần vay pháp lý của DN” |
| QĐ 13/2018/QĐ-TTg (D/E tham chiếu) | Điều kiện xét vượt hạn mức phía TCTD | Tham chiếu covenant ngân hàng — không chuẩn bắt buộc mọi DN |
| Luật Phá sản (nợ quá hạn >3 tháng) | Định nghĩa mất khả năng thanh toán / thủ tục | Cờ pháp lý riêng — **không** gộp thành “điểm Z lớp 2” |
| NĐ kiểm toán nội bộ / phân quyền | Tham chiếu kiểm soát | Không ép làm căn cứ feature phân quyền sản phẩm |

---

## 4. Kỳ phân tích

Badge kỳ = **kỳ số liệu phân tích** (có / thiếu / stale) — không khóa bút toán trong app.

---

## 5. Định dạng VN

`dd/MM/yyyy` · `###.### ₫` · thuật ngữ VN.

---

## 6. Checklist Phase 1

- [x] Bỏ hiểu sai TT99 như chế độ DN thứ 3 cạnh 133/200  
- [x] Tách TT 99/2018 (CQNN) vs TT 99/2025 (thay 200)  
- [x] Gỡ TT202 khỏi aging APAR  
- [x] Điều 136 = giới hạn phía NH, không trần vay DN  
- [x] NĐ132 phạm vi liên kết; Phá sản ≠ Z-score  
- [x] Đồng bộ MASTER §6 / SET-SYS wording (cùng phase / follow-up)  

---

*Không thay thế tư vấn pháp lý.*
