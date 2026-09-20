# MAIN-CFO-03 — Thẩm định Dự án Đầu tư

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Thẩm định đầu tư |
| **Persona chính** | CFO |
| **Priority MVP** | P1 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Thẩm định dự án đầu tư bằng 4 kỹ thuật: NPV/IRR (Tab1), Mô phỏng Monte Carlo VaR/CVaR (Tab2), Kịch
bản Best/Base/Worst + Hòa vốn (Tab3), Cây quyết định/Quyền chọn thực cho đầu tư theo giai đoạn (Tab4)
— lãi suất chiết khấu từ WACC (SET-CFO-01) dùng chung cả 4 tab.

## 2. User story

> Là **CFO**, tôi muốn **nhập dòng tiền dự kiến và xem NPV/IRR**, để **quyết định có nên đầu tư dự án mới**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Menu CFO | — | CFO-03 |
| Thiếu WACC | Banner | SET-CFO-01 |

## 4. Bố cục (wire)

```
┌─ Tab: [NPV/IRR] [Monte Carlo #266–275] [Kịch bản & Hòa vốn] [Cây quyết định] ─────┐
│ Tab1 — Thông tin dự án ───────────────┬─ Kết quả ──────────────────────────────┐
│ Tên dự án *                          │ NPV:  +3,2 tỷ ₫  ✓ Khả thi             │
│ Chi phí đầu tư ban đầu *             │ IRR:  22,5%                             │
│ Lãi suất chiết khấu * [WACC 12% ▼]   │ Thời gian hoàn vốn: 3,2 năm            │
├─ Dòng tiền dự kiến (grid) ───────────┴────────────────────────────────────────┤
│ Năm | Dòng tiền ròng (₫) │ + Danh sách dự án đã lưu (list+compare) ───────────┤
├─ Tab2 — Cấu hình mô phỏng: Số vòng lặp * | Seed | Phân phối biến (Doanh thu/Chi phí)│
│ Kết quả: NPV kỳ vọng | VaR 95% | CVaR 95% | Xác suất NPV<0 · Histogram NPV        │
├─ Tab3 — Bảng Best/Base/Worst (#396) | Bảng hòa vốn kế toán/tiền/tài chính ────────┤
├─ Tab4 — Cây quyết định giai đoạn hóa (#240 proxy) | NPV có/không quyền chọn ──────┤
└─ [Tính toán] [Chạy mô phỏng] [Lưu dự án] [So sánh dự án] [? Explain] ────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TenDuAn` | Tên dự án | Text | ✓ | |
| `MoTaDuAn` | Mô tả | Textarea | | |
| `ChiPhiDauTu` | Chi phí đầu tư ban đầu | Tiền | ✓ | CapEx |
| `LaiSuatChietKhau` | Lãi suất chiết khấu | % | ✓ | SET-CFO-01 WACC |
| `DongTienNamN` | Dòng tiền từng năm | Grid | ✓ | N ≥ 1 |
| `NPV` | NPV | Tiền out | | `#62` — Xanh nếu > 0 |
| `IRR` | IRR | % out | | `#63` |
| `ThoiGianHoanVon` | Thời gian hoàn vốn | Năm out | | `#67` Discounted Payback (đã đổi từ `#66` Payback thường 19/07/2026 — bảng dòng tiền chiết khấu ở side-panel vốn đã là bản chiết khấu) |
| `MIRR` | MIRR (tái đầu tư ở WACC) | % out | | `#64` — thêm 19/07/2026 (Formula Coverage Check §12.3) |
| `PI` | Chỉ số sinh lời (Profitability Index) | Số out | | `#65` — thêm 19/07/2026, PV dòng vào / \|CapEx\| |
| `KetLuan` | Khuyến nghị | Label | | Nên / Không nên — kèm ghi chú "biên an toàn mỏng" nếu IRR−WACC < 2 đ% |
| `SoVongLap` | Số vòng lặp mô phỏng | Số | ✓ | Tab2 — GD, mặc định 10.000 |
| `SeedNgauNhien` | Seed | Số | | Tab2 — tái lập kết quả |
| `PhanPhoiDoanhThu` / `PhanPhoiChiPhi` | Phân phối biến | Enum + tham số | ✓ | Tab2 — Normal/Triangular, μ/σ từ TK lịch sử hoặc GD |
| `NpvKyVong` | NPV kỳ vọng (mô phỏng) | Tiền out | | `#266` GBM terminal → NPV mỗi vòng lặp, lấy trung bình |
| `VaR95` | VaR 95% | Tiền out | | `#267` |
| `CVaR95` | CVaR 95% (Expected shortfall) | Tiền out | | `#268` |
| `XacSuatNpvAm` | Xác suất NPV < 0 | % out | | Đếm tỷ lệ vòng lặp NPV âm |
| `KichBan` | Kịch bản (Tab3) | Enum | ✓ | Worst / Base / Best — `#396` |
| `HoaVonKeToan` / `HoaVonTienMat` / `HoaVonTaiChinh` | Sản lượng hòa vốn | Số out | | Tab3 — EBIT=0 / loại khấu hao / NPV=0 |
| `SavedProjects[]` | Danh sách dự án đã lưu | List | | Tab1 — dùng chung pattern list+compare với CFO-04/06 |
| `XacSuatThanhCong` | Xác suất giai đoạn 1 thành công (Tab4) | % | ✓ | GD — dùng cho backward induction |
| `NpvCoQuyenChon` | NPV có quyền chọn (giai đoạn hóa) | Tiền out | | Tab4 — auto = NPV giai đoạn 1 + PV(giá trị kỳ vọng mở rộng) |
| `GiaTriQuyenChonThuc` | Giá trị quyền chọn thực (Real Option Value) | Tiền out | | `#240` proxy — auto = `NpvCoQuyenChon` − `NPV` (Tab1, cam kết ngay) |

**⚠ Ràng buộc pháp lý Tab2 (kế thừa Phase 1 — `formulas-map.md` §10):** nếu dự án có giao dịch liên
kết và mô phỏng làm EBITDA thay đổi theo từng vòng lặp, **trần khấu trừ lãi vay 30% EBITDA (NĐ132,
VB-06) phải tính lại mỗi vòng lặp** trước khi đưa vào dòng tiền sau thuế của vòng đó — không cap 1
lần rồi tái sử dụng cho toàn bộ 10.000 vòng lặp.

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | N/A — dự án đơn |
| Grain · Horizon | Năm · N năm dự án |
| Bảng | Grid dòng tiền theo năm |
| Chart | Bar/line dòng tiền (P1) |
| series_id | N/A |
| TC-01…05 | N/A |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Tính toán** | Tính NPV/IRR/Payback | CFO |
| **Lưu dự án** | Persist entity | CFO |
| **So sánh dự án** | Tab so sánh 2+ dự án | CFO |
| **? Explain** | WACC + NPV lineage | CFO |

## 8. Quy tắc & validation

1. NPV > 0 và IRR > WACC → *Nên đầu tư* (xanh).
2. Lãi suất chiết khấu mặc định WACC; override được.
3. Grid dòng tiền ít nhất 1 năm.
4. Tab2 (Monte Carlo): `SoVongLap` tối thiểu 1.000, mặc định 10.000, tối đa 100.000 (giới hạn hiệu năng mock).
5. Tab2: nếu dự án có giao dịch liên kết (checkbox kế thừa từ SET-CFO-01), **bắt buộc** tính lại trần NĐ132 mỗi vòng lặp — xem ràng buộc §5.
6. **Dòng tiền dự án (Tab1/3) không trừ lãi vay** — lãi vay đã nằm trong chiết khấu WACC, trừ lần nữa sẽ tính trùng chi phí vốn nợ (VB-05, Ross Ch.4-7).
7. Tab3: `HoaVonTaiChinh` (NPV=0) luôn ≥ `HoaVonKeToan` ≥ `HoaVonTienMat` do thứ tự khắt khe tăng dần (chiết khấu > kế toán > tiền mặt thuần).
8. Tab4: `GiaTriQuyenChonThuc` dương → đầu tư theo giai đoạn tạo giá trị hơn cam kết toàn bộ ngay; âm hoặc ≈0 → giai đoạn hóa không đáng, nên quyết định luôn theo Tab1.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| POST | `/cfo/projects/evaluate` |
| GET/POST | `/cfo/projects` |
| GET | `/settings/cfo/wacc` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa WACC | *"Chưa cấu hình WACC. [Tham số WACC]"* |
| IRR không hội tụ | *"Không tính được IRR — kiểm tra dòng tiền."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO03-01 | NPV+ dòng tiền | Tính toán | Khuyến nghị *Nên đầu tư* |
| UAT-CFO03-02 | WACC 12%, IRR 22% | Tính | IRR > WACC xanh |
| UAT-CFO03-03 | Lưu dự án | Reload | Giữ grid dòng tiền |
| UAT-CFO03-04 | Tab2, 10.000 vòng lặp | Chạy mô phỏng | Có NpvKyVong/VaR95/CVaR95/XacSuatNpvAm |
| UAT-CFO03-05 | Tab2, dự án có giao dịch liên kết, EBITDA mô phỏng giảm dưới lãi vay thực tế ở 1 số vòng lặp | Chạy mô phỏng | Các vòng lặp đó tính lại trần NĐ132 riêng, không dùng chung 1 trần cho cả 10.000 vòng |
| UAT-CFO03-06 | Tab3, kịch bản Worst | Xem bảng | NPV âm, badge "Không khả thi" |
| UAT-CFO03-07 | Tab4, xác suất thành công 60% | Xem cây quyết định | Giá trị kỳ vọng + giá trị quyền chọn thực tính đúng backward induction |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | ~~Chart dòng tiền tích lũy~~ | ✅ Done | Đã có ở side-panel Tab1 |
| 2 | ~~List dự án đã lưu~~ | ✅ Done | Bảng "Danh sách dự án đã lưu" thêm 2026-07-18, dùng chung pattern list+compare với CFO-04/06 |
| 3 | Histogram NPV (chart Tab2) | ✅ Done | Đã có ở Tab2 |

**Đã thêm 16/07/2026 (rà lại 510 CT — đóng gap Phase 2 `formulas-map.md` §11):** tab Monte Carlo
Simulation (`#266–275`) — module này không có màn Main nào trong 47 màn hiện tại (chỉ ở legacy
`fst002/c`), thay vì tạo màn mới, gộp làm Tab2 của CFO-03 (đúng vị trí legacy fst002/a từng đặt
Monte Carlo cạnh NPV/IRR trong cùng màn).

**Đã thêm 2026-07-18 (Screen Ecosystem Design):** Tab3 "Kịch bản & Hòa vốn" (`#396`, Best/Base/Worst
+ 3 loại hòa vốn) và Tab4 "Cây quyết định / Quyền chọn thực" (`#240` proxy, backward induction đầu tư
theo giai đoạn) — đóng 2 gap `legacy fst002/a` mà bộ màn mới chưa từng cover (xác nhận qua đối chiếu
`legacy-fn-financial-analysis/04-nhom-chien-luoc.md`). Đồng thời phục hồi rule "dòng tiền dự án không
trừ lãi vay" (VB-05) — legacy có nêu tường minh nhưng SPEC bản trước không ghi lại thành business rule
riêng.

**Sửa 19/07/2026 (Prototype Refactor — CFO first):**
- **Bug số học Tab1 (mới phát hiện, không phải re-open):** NPV/IRR/Payback hiển thị (+3,2 tỷ / 22,5% /
  3,2 năm) không khớp với chính bảng "Dòng tiền dự kiến" trên cùng Tab1 (CapEx 15,0 tỷ; CF năm
  1–5: 3,2/4,8/5,6/4,2/3,1 tỷ) ở bất kỳ discount rate nào — tính lại đúng theo dòng tiền hiển thị
  tại WACC 11,1% (đồng bộ từ [SET-CFO-01 §12 item 4](../SET-CFO-01/SPEC.md)): **NPV +441.000.000₫,
  IRR 12,3%, discounted payback 4,8 năm**. Bổ sung 2 KPI card **MIRR `#64` (11,7%)** và **PI `#65`
  (1,03)** — 2 công thức CAPITAL_BUDGETING cùng module đã evaluate-ready nhưng chưa từng lên KPI
  (Formula Coverage Check §12.3 `formulas-map.md`), đứng cạnh NPV/IRR/Payback đã có. Khuyến nghị đổi
  từ "Nên đầu tư" đơn thuần → "Nên đầu tư — biên an toàn mỏng" (NPV/IRR vẫn dương nhưng sát WACC).
- **Đồng bộ theo:** Tab2 Monte Carlo (NPV kỳ vọng +0,5 tỷ, VaR95 −3,8 tỷ, CVaR95 −5,0 tỷ, xác suất lỗ
  35% — **là hiệu chỉnh minh hoạ theo baseline Tab1 mới, không phải chạy lại simulation thật**, vì mock
  này không có engine random thật); Tab3 hàng Base (441tr/12,3%, dòng Worst/Best giữ nguyên vì là
  kịch bản CF độc lập, không suy ra được từ CF Tab1 nếu không có tách doanh thu/chi phí); Tab4 cây
  quyết định (PV giá trị kỳ vọng mở rộng 5,4/1,111≈4,86 tỷ; NPV giai đoạn hóa +1.861.000.000₫; NPV cam
  kết ngay đồng bộ Tab1 +441.000.000₫; Real Option Value +1.420.000.000₫).
- **Nhãn sai phạm vi:** tab/badge "Mô phỏng Monte Carlo #266–275" chỉ thực sự tính `#266/#267/#268`
  (NPV kỳ vọng/VaR/CVaR) — sửa nhãn còn `#266–268`, rồi **bỏ hẳn khỏi UI** theo quy tắc không hiện
  `#CT` cạnh KPI/tab/cột bảng (`02-khung-thiet-ke-man-hinh-erp.md §5`, ngoại lệ chỉ FORM/Explain) —
  mã `#266–268`, `#396`, `#240 proxy` giữ trong SPEC này (mục trên), không hiện trên `index.html` nữa.

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- SET-CFO-01: [SET-CFO-01.md](../SET-CFO-01/)
