# MAIN-CFO-06 — Thẩm định M&A

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Thẩm định M&A |
| **Persona chính** | CFO |
| **Priority MVP** | P2 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Thẩm định thương vụ M&A bằng DCF 2 giai đoạn + Synergy NPV (4 cấu phần: doanh thu/chi phí/thuế/tài chính), đồng thời kiểm tra ngưỡng thông báo tập trung kinh tế theo Luật Cạnh tranh trước khi khuyến nghị thực hiện.

## 2. User story

> Là **CFO**, tôi muốn **nhập giá đề xuất và các cấu phần synergy để tính NPV thương vụ**, để **quyết định có nên mua công ty mục tiêu và biết trước có phải nộp hồ sơ tập trung kinh tế hay không**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Menu CFO | — | MAIN-CFO-06 |
| Thiếu WACC | Banner | SET-CFO-01 |

## 4. Bố cục (wire)

```
┌─ Thông tin thương vụ ─────────────────┬─ Kết quả thẩm định ────────────────────┐
│ Công ty mục tiêu * | Giá đề xuất *    │ NPV thương vụ (gồm synergy)             │
│ Cấu trúc thanh toán * | Discount rate │ Giá trị standalone | Premium           │
├─ Synergy NPV — 4 cấu phần (grid) ─────┤ Ngưỡng tập trung kinh tế (VB-15)        │
│ DT | Chi phí | Thuế | Tài chính | Tổng│ Thị phần | Tổng TS | Tổng DT kết hợp    │
└─ [Xuất Excel] [→ SET-CFO-01] [→ CFO-04] ─────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `CongTyMucTieu` | Công ty mục tiêu | Text | ✓ | |
| `GiaDeXuat` | Giá đề xuất | Tiền | ✓ | Nguồn: Giả định (đàm phán) |
| `CauTrucThanhToan` | Cấu trúc thanh toán | Dropdown | ✓ | Tiền mặt / Cổ phiếu / hỗn hợp |
| `LaiSuatChietKhau` | Lãi suất chiết khấu | % | | Mặc định WACC (SET-CFO-01) |
| `SynergyDoanhThu` | Synergy doanh thu (#117 EV liên quan) | Tiền | | PV cross-sell/mở rộng thị trường |
| `SynergyChiPhi` | Synergy chi phí | Tiền | | PV hợp nhất vận hành, giảm trùng lặp G&A |
| `SynergyThue` | Synergy thuế | Tiền | | PV bù trừ lỗ lũy kế mục tiêu — #196 NOL |
| `SynergyTaiChinh` | Synergy tài chính | Tiền | | PV giảm WACC hợp nhất |
| `NpvThuongVu` | NPV thương vụ (gồm synergy) | Tiền out | | Auto — Phân tích |
| `GiaTriStandalone` | Giá trị standalone mục tiêu | Tiền out | | DCF 2 giai đoạn — #230 |
| `Premium` | Premium trả thêm | % out | | Auto = (GiaDeXuat/GiaTriStandalone − 1) |
| `ThiPhanKetHop` | Thị phần kết hợp | % | ✓ | Nguồn: BCTC + Tham chiếu ngành |
| `TongTaiSanKetHop` / `TongDoanhThuKetHop` | Tổng TS/DT kết hợp | Tiền | ✓ | Nguồn: BCTC |
| `NguongTapTrungKinhTe` | Cảnh báo ngưỡng thông báo | Badge | | Auto — ngưỡng đọc từ `SET-CFO-04`, không hard-code |
| `EpsTruoc` / `EpsSau` | EPS trước/sau M&A | Tiền/CP | | Auto — #237 accretion/dilution |
| `AccretionDilutionPct` | Accretion/(Dilution) EPS | % out | | Auto = (EpsSau/EpsTruoc − 1); dương = Tích lũy, âm = Pha loãng |
| `SoLuongCPPhatHanhMoi` | Số CP phát hành mới (nếu trả 1 phần CP) | Số | | = phần thanh toán CP / giá thị trường |
| `SavedDeals[]` | Danh sách thương vụ đã lưu | List | | Dùng chung pattern list+compare với CFO-03/04 |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | N/A — thương vụ đơn |
| Bảng | Grid 4 cấu phần Synergy |
| Chart | N/A — P2 |
| TC-01…05 | N/A |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Xuất Excel** | Bảng synergy + kết quả | CFO |
| **→ SET-CFO-01** | Xem/đổi WACC | CFO |
| **→ MAIN-CFO-04** | Xem cơ cấu vốn/APV sau M&A | CFO |

## 8. Quy tắc & validation

1. `NpvThuongVu` = DCF 2 giai đoạn công ty mục tiêu + Tổng Synergy NPV − Premium trả thêm so với giá trị standalone.
2. Kiểm tra 3 tiêu chí ngưỡng tập trung kinh tế (thị phần kết hợp, tổng tài sản kết hợp, tổng doanh thu kết hợp) theo Luật Cạnh tranh 2018 / NĐ hướng dẫn — **vượt bất kỳ 1 trong 3** → badge cảnh báo "cần nộp hồ sơ tập trung kinh tế trước khi thực hiện".
3. Chi phí tuân thủ + độ trễ xin phép (nếu vượt ngưỡng) phải cộng vào dòng tiền ra kỳ 0 trước khi tính NPV — không được bỏ qua. Cả 2 giá trị đọc từ `SET-CFO-04`, không hard-code trong màn.
4. `Premium` > 20% → cảnh báo mềm (thường vượt xa giá trị synergy hợp lý, rà soát lại giả định).
5. **Accretion/(Dilution) #237:** `AccretionDilutionPct` = EpsSau/EpsTruoc − 1. Dương → badge "Tích lũy (Accretive)"; âm → badge "Pha loãng (Dilutive)" — không tự động kết luận "nên đầu tư" chỉ dựa vào accretive, đây là 1 tín hiệu bổ sung cạnh NPV/Premium.
6. **Hiệu ứng đồng bảo hiểm (co-insurance):** khi đòn bẩy hợp nhất dự kiến thấp hơn đòn bẩy riêng lẻ của cả 2 bên, hiển thị banner cảnh báo giá trị có thể "chuyển" từ cổ đông sang trái chủ — đặc biệt liên quan khi `Premium` gần ngưỡng 20% (rule #4).

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| POST | `/cfo/ma/evaluate` |
| GET | `/settings/cfo/wacc` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa WACC | *"Chưa cấu hình WACC. [Tham số WACC]"* |
| Vượt ngưỡng tập trung kinh tế | *"Thương vụ vượt ngưỡng thông báo tập trung kinh tế — cần nộp hồ sơ trước khi thực hiện."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO06-01 | 4 cấu phần synergy nhập đủ | Tính toán | NPV thương vụ = Tổng Synergy − Premium (giá trị standalone không cộng vào NPV thương vụ — nó là mốc nền để tính Premium, không phải số hạng của NPV) |
| UAT-CFO06-02 | Thị phần kết hợp > ngưỡng | Xem kết quả | Badge cảnh báo tập trung kinh tế hiện |
| UAT-CFO06-03 | Premium > 20% | Xem kết quả | Cảnh báo mềm rà soát giả định |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | ~~Lưu/so sánh nhiều thương vụ~~ | ✅ Done | Bảng "Danh sách thương vụ đã lưu" thêm 2026-07-18 (Screen Ecosystem Design) |
| 2 | Chart NPV theo kịch bản premium | P2 | UX |

**Sửa 19/07/2026 (Enterprise UI Refactor):** `index.html` hiển thị `NpvThuongVu` = 21,2 tỷ ₫ (trùng
đúng giá trị Premium tuyệt đối 185,0−163,8=21,2 tỷ — dấu hiệu gõ nhầm) trong khi công thức §8 rule 1
(Standalone 163,8 + Synergy 48,4 − Premium 21,2) cho ra 27,2 tỷ. Đã sửa cả 2 chỗ hiển thị (KPI panel
+ bảng "Danh sách thương vụ đã lưu").

**Sửa thêm 19/07/2026 (Prototype Refactor — CFO first, phát hiện khi audit toàn module CFO):** chính
prose công thức trong lần sửa trên (Standalone 163,8 + Synergy 48,4 − Premium 21,2 = 27,2 tỷ) **cộng
sai** — 163,8+48,4−21,2 = 191,0, không phải 27,2. Con số hiển thị 27,2 tỷ thực ra khớp với
**Synergy 48,4 − Premium 21,2 = 27,2** (giá trị standalone không phải số hạng của NPV thương vụ — nó
chỉ là mốc nền để tính % Premium, cộng thêm vào là tính trùng giá trị công ty mục tiêu đã có sẵn dù
không mua). Đã sửa UAT-CFO06-01 (§11) khớp đúng công thức; **không đổi số 27,2 tỷ đang hiển thị**
(số đó vốn đã đúng), chỉ sửa lại phần diễn giải bằng lời cho khớp.

**Đã đóng:** Backport từ artifact thiết kế trước — VB-15 ngưỡng tập trung kinh tế đã kiểm tra đủ 3 tiêu chí. **2026-07-18:** thêm Accretion/Dilution #237 + bridge chart, banner hiệu ứng đồng bảo hiểm, ngưỡng VB-15 tách sang `SET-CFO-04` (không hard-code), danh sách thương vụ đã lưu, reciprocal link Premium → MAIN-CFO-07 — đóng các gap do Screen Ecosystem Design phát hiện.

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- SET-CFO-01: [SET-CFO-01.md](../SET-CFO-01/)
- MAIN-CFO-04: [MAIN-CFO-04.md](../MAIN-CFO-04/)
- SET-CFO-04 (ngưỡng VB-15): [SET-CFO-04.md](../SET-CFO-04/)
- MAIN-CFO-07 (so ngành Premium): [MAIN-CFO-07.md](../MAIN-CFO-07/)
