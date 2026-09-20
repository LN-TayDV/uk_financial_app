# SET-CFO-02 — Cam kết Tín dụng (Covenant)

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Cài đặt → Covenant |
| **Persona chính** | KTT, CFO, QTV |
| **Priority MVP** | P1 |
| **Độ chín** | C |

---

## 1. Mục đích (1–2 câu)

Nhập ngưỡng covenant hợp đồng vay (ICR, Nợ/EBITDA, DSCR, LGD) — feed cảnh báo HOME và headroom analytics.

## 2. User story

> Là **KTT**, tôi muốn **ghi cam kết tín dụng từ hợp đồng vay**, để **HOME cảnh báo khi gần vi phạm**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOME covenant widget | Cấu hình | SET-CFO-02 |

## 4. Bố cục (wire)

```
┌─ Danh mục covenant theo ngân hàng (bảng) ──────────────────────────────────────────┐
├─ Ngưỡng pháp lý tham chiếu: D/E ≤ 3,0 (VB-10, read-only, không phải covenant) ─────┤
├─ Thêm / sửa covenant ───────────────────────────────────────────────────────────────┐
│ NH cho vay * | ICR min * | Nợ/EBITDA max * | DSCR min * | Ngưỡng CB % | LGD %      │
│ [Lưu] [Hủy]                                                                        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — khớp `index.html` hiện tại (form 1 card, không phải grid CRUD nhiều dòng như bản invented cũ). Thêm khối "Ngưỡng pháp lý tham chiếu" 2026-07-18.*

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TenNganHangVay` | Ngân hàng cho vay | Dropdown | ✓ | |
| `ICRToiThieu` | Hệ số khả năng trả lãi vay tối thiểu (ICR) | Số | ✓ | VD ≥ 3,0 — ngưỡng cho `#128` (TIE) — đồng bộ MAIN-CFO-02 |
| `NoTrenEBITDAToiDa` | Nợ/EBITDA tối đa | Số | ✓ | VD ≤ 3,5 — ngưỡng cho `#397` |
| `DSCRToiThieu` | Hệ số khả năng trả nợ tối thiểu (DSCR) | Số | ✓ | VD ≥ 1,25 — ngưỡng cho `#399` — đồng bộ MAIN-CFO-02 |
| `NguongCanhBao` | Ngưỡng cảnh báo | % | | 90% → vàng HOME |
| `TyLeTonThatVoNo` | Tỷ lệ tổn thất khi vỡ nợ (LGD) | % | | Nguồn: Giả định (benchmark ngành, chưa có lịch sử vỡ nợ thật) — feed Tổn thất kỳ vọng (EL) `#262` trên MAIN-CFO-02 |
| `NguongPhapLyDE` | Ngưỡng pháp lý D/E tham chiếu | Số readonly | | Cố định 3,0 — VB-10 QĐ13/2018, hiển thị tách biệt khỏi bảng covenant |

**Ghi chú pháp lý:** đây là ngưỡng **hợp đồng vay** (covenant tự thỏa thuận với từng NH), không phải
ngưỡng luật định — khác D/E≤3 (VB-10 QĐ13/2018, chỉ là điều kiện NH xét cấp tín dụng vượt hạn mức,
không phải covenant hợp đồng). Không nhầm 2 loại ngưỡng này khi hiển thị cảnh báo.

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Lưu** | Persist | KTT, CFO, QTV |
| **Hủy** | Discard | |
| **Thêm covenant** | Row mới | KTT, QTV |
| **Xóa** | Modal xác nhận | QTV |

## 8. Quy tắc & validation

1. Mỗi NH cho vay tối đa 1 bộ covenant active (hoặc multi-HĐ — P1).
2. NguongCanhBao mặc định 90%.
3. HOME đếm số covenant trong vùng cảnh báo.
4. `NguongPhapLyDE` **luôn readonly**, không cho sửa qua form "Thêm/sửa covenant" — chỉ đổi khi văn bản pháp luật thay thế QĐ13/2018 (khác hẳn covenant, vốn sửa được tự do theo đàm phán NH).

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cfo/covenants` |
| GET | `/analytics/covenant/headroom?periodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa cấu hình | HOME ẩn hoặc *"Chưa cấu hình cam kết tín dụng"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCFO02-01 | ICR min 2, thực tế 1,9 | HOME | Covenant cảnh báo |
| UAT-SETCFO02-02 | Lưu covenant | Reload | Giữ giá trị |
| UAT-SETCFO02-03 | Xem khối ngưỡng pháp lý | Mở màn | D/E≤3 hiển thị readonly, tách biệt khỏi bảng covenant, không lẫn ICR/Nợ-EBITDA/DSCR |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Multi HĐ vay / NH | P1 | Phase 1.1 |
| 2 | ~~CRUD layout~~ | ✅ Done | §4 đã đồng bộ đúng `index.html` (form 1 card) |
| 3 | ~~Hiển thị ngưỡng D/E≤3 (VB-10)~~ | ✅ Done | Thêm khối "Ngưỡng pháp lý tham chiếu" 2026-07-18 (Screen Ecosystem Design) — trước đây chỉ có ghi chú trong SPEC, chưa lên `index.html` |

**Đã sửa 16/07/2026:** SPEC trước đó ghi field thứ 3 là "Current ratio" (`#11`) — sai, đối chiếu lại
`index.html` thật thì đây là **DSCR** (`#399`), đã có sẵn trên mock cùng field LGD chưa được ghi vào
SPEC. Đồng bộ lại §5 cho khớp `index.html` (nguồn thật, không phải suy diễn từ tên field cũ).

**Sửa 19/07/2026 (Prototype Refactor — CFO first):** `index.html` không có `<script>` nào — 3 nút
"Sửa" theo hàng đều không phản hồi, form "Thêm/sửa covenant" bên dưới luôn tĩnh 1 bộ giá trị VCB bất
kể bấm "Sửa" ở hàng nào, phá đúng luồng CRUD mà chính card ghi rõ là mục đích ("xem toàn bộ ở đây
thay vì sửa từng ngân hàng rời rạc"). Đã thêm JS: "Sửa" nạp đúng giá trị hàng đó vào form (badge tên
NH đổi theo), "Thêm covenant" xoá trắng form, "Lưu" ghi giá trị form ngược lại đúng hàng NH tương ứng
trong bảng trên. Đồng thời bỏ mã `#262` khỏi toolbar-note field LGD (không hiện `#CT` ngoài FORM/
Explain, theo `02-khung-thiet-ke-man-hinh-erp.md §5`).

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- HOME: [HOME-00.md](../HOME-00/)
