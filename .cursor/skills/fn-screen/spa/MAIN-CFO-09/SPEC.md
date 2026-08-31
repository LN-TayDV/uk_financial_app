# MAIN-CFO-09 — Cổ tức, Mua lại cổ phần & Phát hành chứng khoán

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Cổ tức & Phát hành |
| **Persona chính** | CFO |
| **Priority MVP** | P2 |
| **Độ chín** | B |
| **Nguồn gốc** | Screen Ecosystem Design cho Module CFO (2026-07-18) — đóng phần còn lại của `frs002` (cổ tức phần dư, mua lại cổ phần, điều kiện phát hành) mà MASTER.md §5.3 tự ghi "vẫn chưa cover" sau khi MAIN-CFO-05 tách riêng phần hạn mức tín dụng (2026-07-16) |

---

## 1. Mục đích (1–2 câu)

Phân tích chính sách cổ tức phần dư, so sánh mua lại cổ phần vs cổ tức tiền mặt (VB-16), và đối chiếu điều kiện tiên quyết trước khi phát hành trái phiếu riêng lẻ (VB-12) hoặc IPO (VB-13).

## 2. User story

> Là **CFO**, tôi muốn **biết nên chia cổ tức, mua lại cổ phần hay giữ lại lợi nhuận**, và **đã đủ điều kiện phát hành trái phiếu/IPO chưa**, để tư vấn HĐQT về chính sách vốn dài hạn.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| MAIN-CFO-08 | Xem giả định `TyLeChiTraCoTuc` (d) dùng cho EFN | CFO-09 Tab1 |
| MAIN-CFO-03 | Dự án đã duyệt cần VCSH | CFO-09 Tab1 (residual dividend) |
| Menu | Phân tích CFO → Cổ tức & Phát hành | CFO-09 |

## 4. Bố cục (wire)

```
┌─ Tab: [Cổ tức & Mua lại] [Điều kiện phát hành] ───────────────────────────────────┐
│ Tab1: KPI Payout | LN giữ lại | Nhu cầu VCSH dự án ────────────────────────────────┤
│       Phân tích cổ tức phần dư | Bảng so sánh Mua lại vs Cổ tức ──────────────────┤
│       [Popup xác nhận điều kiện VB-16] ────────────────────────────────────────────┤
│ Tab2: Checklist trái phiếu (VB-12) | Checklist IPO (VB-13) ───────────────────────┤
│       Tham chiếu giá Gordon (thu hẹp) ─────────────────────────────────────────────┤
└─ [Xuất Excel] [? Explain] [↔ CFO-08] ─────────────────────────────────────────────┘
```

*Wire §4 — **invented**, màn mới hoàn toàn.*

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TyLeChiTraCoTuc` (d) | Tỷ lệ chi trả cổ tức | % | | Phải khớp giá trị dùng ở MAIN-CFO-08 (SGR) |
| `LoiNhuanGiuLai` | Lợi nhuận giữ lại kỳ này | Tiền | | = LNST × (1−d) |
| `NhuCauVCSHDuAn` | Nhu cầu VCSH cho dự án đã duyệt | Tiền | | Từ MAIN-CFO-03 × tỷ trọng VCSH mục tiêu |
| `CoTucPhanDu` | Cổ tức đề xuất (residual) | Tiền | | Auto = max(0, LNST − NhuCauVCSHDuAn) |
| `SoLuongCPMuaLai` / `GiaMuaLai` | Số lượng / Giá mua lại | Số / Tiền | ✓* | *khi chọn phương án B |
| `TyLeMuaLaiToiDa` | % vốn điều lệ tối đa được mua lại | % | | 30% (VB-16), khoá cứng |
| `DieuKienVB16[]` | Checklist điều kiện mua lại | Checkbox[] | ✓ | 4 điều kiện §8 |
| `DieuKienTraiPhieu[]` | Checklist phát hành trái phiếu | Checkbox[] | | VB-12 |
| `DieuKienIPO[]` | Checklist IPO | Checkbox[] | | VB-13 |
| `D1` / `k` / `g` | Cổ tức kỳ tới / chi phí vốn CP / tăng trưởng dài hạn | Tiền/%/% | | Gordon — `k` lấy từ `Re` SET-CFO-01 |
| `GiaThamChieu` (P0) | Giá tham chiếu Gordon | Tiền | | Auto = D1/(k−g) |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode | SINGLE (quyết định kỳ này) |
| Bảng | Tab1: so sánh 2 phương án (Mua lại / Cổ tức) |
| Chart | N/A (P2) |
| TC-01…05 | N/A |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Đề xuất phương án B — xác nhận điều kiện VB-16** | Mở popup checklist | CFO |
| **Xác nhận đủ điều kiện** (popup) | Đóng popup, đánh dấu đủ điều kiện | CFO |
| **Xuất Excel** | Bảng so sánh | CFO |
| **? Explain** | UI-EXPLAIN | Tất cả Xem |

## 8. Quy tắc & validation

1. `CoTucPhanDu` (residual dividend) = max(0, LNST − NhuCauVCSHDuAn × tỷ trọng VCSH mục tiêu) — nếu khác chính sách `TyLeChiTraCoTuc` đang áp dụng, hiển thị badge "Khác chính sách hiện hành" + giải thích, **không tự động ghi đè** chính sách CFO đang chọn.
2. Mua lại cổ phần chỉ được đề xuất khi **cả 4 điều kiện VB-16** đã tick — nút "Xác nhận đủ điều kiện" disabled nếu còn điều kiện chưa tick.
3. `TyLeMuaLaiToiDa` = 30% vốn điều lệ đã bán — khoá cứng theo Luật DN 2020, không cho nhập vượt.
4. `GiaThamChieu` (Gordon) chỉ hiển thị khi `k > g` — nếu `k ≤ g`, hiển thị "N/A — giả định tăng trưởng không hợp lệ", không chia cho số âm/0.
5. **Phạm vi Gordon bị giới hạn có chủ đích:** chỉ dùng làm 1 điểm tham chiếu giá mua lại/phát hành, không mở rộng thành công cụ định giá cổ phiếu/trái phiếu đầy đủ (YTM, P/E, P/B nằm ngoài phạm vi sản phẩm theo MASTER.md §7) — **đã xác nhận với user (2026-07-18)** trước khi build màn này.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/cfo/dividend/residual?periodId=` |
| POST | `/cfo/dividend/buyback-check` (VB-16 checklist) |
| GET | `/cfo/issuance/conditions?type=bond\|ipo` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa đủ điều kiện VB-16 | *"Chưa đủ điều kiện mua lại cổ phần — xem checklist"* |
| k ≤ g (Gordon) | *"Giả định tăng trưởng không hợp lệ so với chi phí vốn — không tính được giá tham chiếu"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO09-01 | LN giữ lại < nhu cầu VCSH dự án | Mở Tab1 | Residual dividend = 0, badge "Khác chính sách hiện hành" |
| UAT-CFO09-02 | Chưa tick đủ 4 điều kiện VB-16 | Mở popup | Nút "Xác nhận" disabled |
| UAT-CFO09-03 | Nhập tỷ lệ mua lại > 30% | Nhập | Chặn, hiển thị ngưỡng tối đa |
| UAT-CFO09-04 | k=14,8%, g=5% | Xem Gordon | P0 = D1/(k−g) đúng công thức |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Lịch sử chi trả cổ tức nhiều kỳ (bảng đa kỳ) | P2 | Chỉ thêm khi đủ dữ liệu CERT tích lũy nhiều kỳ |
| 2 | Setting riêng cho ngưỡng VB-12/13 | P2 | Hiện đang là checklist tĩnh trong màn — tách Setting nếu điều kiện pháp lý đổi thường xuyên |

**Sửa 19/07/2026 (Prototype Refactor — CFO first):** `index.html` hiển thị `k` = 14,8% cho Gordon
nhưng SPEC §5 ghi rõ "`k` lấy từ `Re` SET-CFO-01" — SET-CFO-01 hiện tính `Re` = **12,825%** (đúng
CAPM, đã xác nhận ở [SET-CFO-01 SPEC §12 item 4](../SET-CFO-01/SPEC.md)), không phải 14,8%. Đã sửa
`k` → 12,825% và tính lại `GiaThamChieu` P0 = 3.200/(0,12825−0,05) = **40.895 ₫/CP** (trước
32.653 ₫/CP, tính theo `k` sai).

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- Nguồn: `legacy-fn-financial-analysis/03-nhom-rui-ro-don-bay.md` (frs002), Screen Ecosystem Design CFO (2026-07-18)
- Deep-link: [MAIN-CFO-08](../MAIN-CFO-08/), [MAIN-CFO-03](../MAIN-CFO-03/), [SET-CFO-01](../SET-CFO-01/)
