# MAIN-CFO-04 — Buồng Chỉ huy Chiến lược

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Buồng chỉ huy |
| **Persona chính** | CFO |
| **Priority MVP** | P1 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Mô phỏng what-if WC + **cơ cấu vốn / APV (Phase 5 #456–495)** → ROE, WACC, FCFE và gợi ý chiến lược
tiếng Việt; tab 3 **Thuê vs Mua tài sản** (VAS thuê tài chính/hoạt động, VB-18) khi cân nhắc tài trợ
tài sản cố định.

## 2. User story

> Là **CFO**, tôi muốn **kéo giả định WC hoặc kịch bản nợ/APV và xem tác động**, để **đề xuất hành động WC và cơ cấu vốn**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Menu CFO | — | CFO-04 |
| APAR/CF | Insight link | CFO-04 prefill DSO/DPO |

## 4. Bố cục (wire)

```
┌─ Tab: [WC what-if] [Cơ cấu vốn / APV #456–495] [Thuê vs Mua #246–248] [Đòn bẩy & Hòa vốn] ─┐
│ Tab1: Slider DSO/DPO/leverage · FCFE chart · heatmap · gợi ý VN                   │
│ Tab2: Scenario EBIT stress #488 · max APV #493 · debt path #491–495               │
│       Bảng so sánh Cơ sở vs Kịch bản · line/APV                                  │
│ Tab3: Loại hợp đồng thuê * · Lịch thanh toán * · Lãi suất chiết khấu * · Giá mua  │
│       Bảng so sánh Thuê TC vs Mua đứt: Nợ thuê #246 · ROU #248 · Tổng lãi #255    │
│ Tab4: %CP biến đổi (nhập tay) · CM/Breakeven/MoS (auto) · DOL/DFL/DCL #91–93/394–396/403 │
└─ [Chạy] [Lưu kế hoạch] [So sánh] [? FORM #n] ────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `GiaDinhDSO` | Giả định DSO (ngày) | Slider | ✓ | `#17` baseline |
| `GiaDinhDPO` | Giả định DPO (ngày) | Slider | ✓ | `#19` |
| `GiaDinhTyLeVay` | Tỷ lệ nợ/(nợ+VCSH) | Slider % | ✓ | |
| `ROEMoPhong` | ROE mô phỏng | % out | | |
| `WACCMoPhong` | WACC mô phỏng | % out | | `#88` SET-CFO-01 |
| `FCFEMoPhong` | FCFE | Chart out | | `#166` |
| `ScenarioId` | Kịch bản Phase5 | Enum | | `#456–495` pack |
| `EbitStress` | Stress EBIT | % | | `#488` |
| `MaxApv` | Max APV / kết quả | Tiền | | `#493` |
| `HeatmapNhay` | Ma trận nhạy | Heatmap | | ±10% |
| `DeXuatChienLuoc` | Gợi ý | Text out | | Bullet VN |
| `EbitdaMoPhong` | EBITDA kỳ mô phỏng | Tiền | | Đổi theo `EbitStress` |
| `TranLaiVayMoPhong` | Trần 30% EBITDA (mô phỏng) | Tiền | | Auto = 30% × `EbitdaMoPhong` — **NĐ132/VB-06**, tính lại mỗi kịch bản, không dùng lại số đã cap ở baseline |
| `LaiVayDuocLaChanThue` | Lãi vay được tính lá chắn thuế | Tiền | | Auto = min(Lãi vay thực tế, `TranLaiVayMoPhong`) — feed `#189/191–192` trước khi cộng `#493` |
| `LoaiHopDongThue` | Loại hợp đồng thuê (Tab3) | Radio | ✓ | Thuê tài chính (vốn hóa) / Thuê hoạt động (chi phí thẳng) — **VB-18 VAS, rẽ nhánh hoàn toàn khác** |
| `LichThanhToanThue` | Lịch thanh toán thuê | Grid | ✓ | Số kỳ × số tiền/kỳ |
| `LaiSuatChietKhauThue` | Lãi suất chiết khấu ngụ ý | % | ✓ | Dùng cho `#246` PV(lease payments) |
| `NoThueGhinnhan` | Nợ thuê ghi nhận | Tiền out | | `#246` — chỉ tính nếu chọn "Thuê tài chính" |
| `TaiSanQuyenSuDung` | Tài sản quyền sử dụng (ROU) | Tiền out | | `#248` = Nợ thuê + chi phí trực tiếp ban đầu + trả trước − ưu đãi |
| `TongLaiThoiHanThue` | Tổng lãi trong thời hạn thuê | Tiền out | | `#255` — so sánh với tổng lãi nếu vay NH mua đứt |
| `GiaMuaNeuTuMua` | Giá mua nếu tự mua (đối chứng) | Tiền | | GD — phương án thay thế |
| `TyLeChiPhiBienDoi` | % Chi phí biến đổi/Doanh thu (Tab4) | % | ✓ | 75% — **ước lượng quản trị nội bộ, `Nhập tay tối thiểu`** (VAS P&L không tách biến phí/định phí) |
| `ContributionMargin` | Contribution Margin (Tab4) | Tiền out | | `#138` — Auto = Doanh thu − CP biến đổi |
| `DiemHoaVon` | Điểm hòa vốn (Breakeven Revenue) | Tiền out | | `#396` — Auto = CP cố định / CM ratio |
| `BienAnToan` | Margin of Safety | % out | | Auto = (Doanh thu − Điểm hòa vốn)/Doanh thu |
| `DOL` | Đòn bẩy hoạt động | Lần out | | `#394` — Auto = CM/EBIT |
| `DFL` | Đòn bẩy tài chính | Lần out | | `#395` — Auto = EBIT/LNTT |
| `DCL` | Đòn bẩy tổng hợp | Lần out | | `#403`/`#93` — Auto = DOL × DFL |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | SINGLE (kỳ SET-SYS-05) |
| Grain · Horizon | Q · 1 kỳ base + projection |
| Bảng | Heatmap biến × KPI |
| Chart | FCFE Cơ sở vs Mô phỏng |
| series_id | `cfo.fcfe.sim` |
| TC-01…05 | N/A (simulation) |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Chạy mô phỏng** | Tính lại KPI | CFO |
| **Lưu thành kế hoạch** | Khóa kịch bản chỉ tiêu | CFO |
| **So sánh kịch bản** | Tab Cơ sở / Mô phỏng / Đã lưu | CFO |

## 8. Quy tắc & validation

1. Slider giới hạn ±30 ngày DSO/DPO so baseline.
2. WACC mô phỏng phụ thuộc tỷ lệ vay + SET-CFO-01.
3. Gợi ý chiến lược rule-based tiếng Việt.
4. **Tab Cơ cấu vốn/APV — bắt buộc tính lại trần khấu trừ 30% EBITDA (NĐ132/NĐ20-2025, VB-06) ở mỗi
   kịch bản**, không cap 1 lần rồi tái sử dụng: khi `EbitStress` làm EBITDA giảm, nếu Lãi vay thực tế
   vượt trần mới thì phần vượt **không được vào lá chắn thuế** trước khi cộng vào `#493` (Max APV).
   Đây là bug nếu bỏ qua — engine cap đã có sẵn ở SET-CFO-01, tab này phải gọi lại, không tính Interest
   thô song song.
5. **Tab Thuê vs Mua — 2 nhánh dùng công thức hoàn toàn khác nhau (VB-18 VAS), không được gộp chung**:
   "Thuê tài chính" bắt buộc qua `#246–248` (vốn hóa Nợ thuê + ROU); "Thuê hoạt động" **không dùng
   công thức nào** — chỉ ghi nhận thẳng chi phí thuê từng kỳ vào KQKD, không lên bảng cân đối. Đổi
   `LoaiHopDongThue` phải xoá kết quả nhánh cũ, không giữ lại số của nhánh trước đó.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| POST | `/cfo/command/simulate` |
| POST | `/cfo/command/save-plan` |
| GET | `/cfo/command/plans` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiếu baseline DSO/DPO | *"Chưa có DSO/DPO — nạp AR/AP."* |
| Chưa WACC | *"Cần tham số WACC."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO04-01 | Baseline đủ | Chạy mô phỏng | ROE/WACC/FCFE cập nhật |
| UAT-CFO04-02 | Tăng DPO +5 | Chạy | Gợi ý giảm thiếu hụt CF |
| UAT-CFO04-03 | Lưu kế hoạch | Reload | Tab Đã lưu có bản ghi |
| UAT-CFO04-04 | EBIT stress đủ sâu để Lãi vay thực tế > trần 30% EBITDA mô phỏng | Chạy kịch bản Phase5 | `LaiVayDuocLaChanThue` < Lãi vay thực tế; APV không cộng lá chắn thuế cho phần vượt |
| UAT-CFO04-05 | Chọn "Thuê tài chính" | Tab3 | Hiện `NoThueGhinnhan`/`TaiSanQuyenSuDung`/`TongLaiThoiHanThue` từ `#246/248/255` |
| UAT-CFO04-06 | Đổi từ "Thuê tài chính" sang "Thuê hoạt động" | Tab3 | Kết quả nhánh cũ bị xoá, chỉ còn chi phí thuê thẳng theo kỳ, không hiện Nợ thuê/ROU |
| UAT-CFO04-07 | Doanh thu 238,9 tỷ, EBIT 27,833 tỷ (khớp CFO-01), %CP biến đổi 75% | Tab4 | CM=59,725 tỷ (CM ratio 25%), Breakeven=127,568 tỷ, MoS=46,6%, DOL=2,15, DFL=1,14, DCL=2,44 |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | ~~Entity persistence list kế hoạch~~ | ✅ Done | Bảng "Danh sách kế hoạch đã lưu" thêm 2026-07-18 (Screen Ecosystem Design), dùng chung pattern list+compare với CFO-03/06 |
| 2 | Subset UX Phase5 (không expose full 55 CT) | P0 | Wizard 3–5 scenario presets |

**Đã chốt tận dụng:** tab APV/CS `#456–495` trên CFO-04 (không để Phase 5 chỉ trong FORM).

**Đã sửa 16/07/2026 (rà lại 510 CT, `formulas-map.md` §9–§11):** bảng metric tab APV trước đó nhảy
thẳng từ EBIT stress sang APV, không hề hiện bước trần 30% EBITDA (NĐ132/VB-06) — rủi ro cao nhất vì
đây là tab duy nhất Interest thay đổi theo kịch bản (EBIT stress), nếu không tính lại trần mỗi lần
chạy thì APV sai so với luật thuế dù công thức #493 đúng toán. Đã thêm 3 hàng (EBITDA mô phỏng / Trần
30% / Lãi vay được lá chắn thuế) + UAT-CFO04-04.

**Đã thêm Tab3 16/07/2026 (đóng gap Phase 2, `formulas-map.md` §11):** module IFRS16_LEASE (#246–255)
không có màn Main nào trong 47 màn hiện tại (chỉ ở legacy `frs003`) — thay vì tạo màn mới, gộp làm
Tab3 của CFO-04 (cùng nhóm quyết định tài trợ tài sản/vốn với Tab1-2). Rẽ nhánh VAS thuê tài chính/
hoạt động (VB-18) đã ghi rõ 2 công thức khác nhau hoàn toàn, không dùng chung.

**Sửa 19/07/2026 (Prototype Refactor — CFO first):**
- **Đồng bộ WACC** theo [SET-CFO-01 §12 item 4](../SET-CFO-01/SPEC.md) (11,1% thay vì 12,4% sai) —
  cập nhật sensitivity "Nợ/vốn → WACC" (10,9/11,1/12,5, giữ nguyên spread gốc), bảng APV "WACC mô
  phỏng" (11,1→11,7, giữ Δ+0,6), 3 KPI/bảng slider Tab1 (`COSO_WACC`/`ANCHOR_WACC` trong JS đổi
  12,4/13,1 → 11,1/11,8, giữ nguyên Δ+0,7 vs cơ sở — chỉ dời điểm neo, không đổi độ nhạy), và 2 dòng
  "WACC mô phỏng" trong bảng so sánh kế hoạch đã lưu.
- **Chuẩn hoá thuật ngữ:** bỏ hẳn cột `#CT` khỏi bảng metric Tab2 (APV) và bảng so sánh Tab3 (lease) —
  vi phạm rõ nhất quy tắc "không hiện `#CT` cạnh cột bảng" (`02-khung-thiet-ke-man-hinh-erp.md §5`,
  ngoại lệ chỉ FORM/Explain) trong toàn bộ module CFO; mã `#488/#493/#88/#491–495` (APV) và
  `#246/#248/#255/#456–459` (lease) giữ nguyên trong SPEC này (mục trên + §5), không hiện trên
  `index.html` nữa. Đồng thời bỏ hậu tố `#17/#19/#166`, `#456–495`, `#246–248` khỏi 3 tab label.

**Thêm Tab4 20/07/2026 (Financial Methods & Decision Models Check, `formulas-map.md §12` bước 3.5):**
grep trực tiếp `finance-formula-full-catalog.ts` xác nhận cụm DOL/DFL/DTL/Breakeven/Contribution Margin
(`#91–93` module CAPITAL_STRUCTURE, `#137–139` ADDITIONAL_CORE, `#394–396`/`#403` CAPITAL_STRUCTURE
"at point", `#429–430` ACADEMIC_FINANCE) **có sẵn trong catalog nhưng chưa từng gắn vào bất kỳ màn nào
trong 46 màn hiện có** — kể cả module CFO đã "chốt Definition of Done" 19/07/2026 chưa hề chạy qua lăng
kính này (khung 02 §5c trước đó chỉ rà theo catalog #1–510 module-by-module, chưa có bước rà riêng
"Financial Methods phổ biến"). Vì CFO-04 đã đúng vai "buồng chỉ huy cấu trúc vốn/rủi ro tài chính",
đây là vị trí tự nhiên nhất để thêm Tab4 (không tạo màn mới, đúng nguyên tắc "ưu tiên mở rộng màn hiện
có"). Số liệu Doanh thu/EBIT/LNTT lấy đúng từ chuỗi Extended DuPont đã có ở CFO-01 (Doanh thu 238,9 tỷ,
biên EBIT 11,65%, gánh nặng lãi vay 0,88) để đảm bảo khớp số chéo — không bịa input mới. Riêng
`#137/#139` (Breakeven Quantity/Accounting Break-even theo **đơn vị sản phẩm**) đánh giá **không áp
dụng** — sản phẩm này là "CFO Decision Analytics" cấp doanh nghiệp, không phải cost-accounting theo
từng SKU (không có dữ liệu giá bán/sản lượng đơn vị ở bất kỳ đâu trong DATA module) — chỉ dùng biến thể
cấp doanh nghiệp `#396` (Breakeven Revenue = FC/CM ratio), đúng cách CFO thực tế vẫn phân tích
hòa vốn ở cấp tổng thể.

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- APAR: [MAIN-APAR-01.md](../MAIN-APAR-01/)
- CF-02: [MAIN-CF-02.md](../MAIN-CF-02/)
