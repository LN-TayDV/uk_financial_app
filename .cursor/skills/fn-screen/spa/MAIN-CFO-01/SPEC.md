# MAIN-CFO-01 — Phân tích Dupont (ROE)

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Dupont |
| **Persona chính** | CFO, GD, KTT |
| **Priority MVP** | P0 |
| **Độ chín** | A |

---

## 1. Mục đích (1–2 câu)

Phân tích ROE và 3 nhân tố Dupont trên dải nhiều kỳ — bảng cột=kỳ + chart time-series.

## 2. User story

> Là **CFO**, tôi muốn **theo dõi ROE và đòn bẩy theo từng quý**, để **giải thích biến động lợi nhuận cho HĐQT**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOME | Phân tích Dupont | CFO-01 |
| HOME-00 (đa kỳ) | Gửi sang CFO | CFO-01 cùng dải/metric |
| Deep-link | `?from=&to=&grain=Q` | Prefill dải |

## 4. Bố cục (wire)

```
┌─ Tab: [Dupont ROE] [ROIC / Kinh tế]  · UI-PERIOD-BAR RANGE 8Q ──────────────────┐
│ ROE kỳ cuối 18,5%  | ΔQoQ | ΔYoY | CAGR · Tree Dupont                          │
├─ Tab2: ROIC #234 | Spread ROIC−WACC #233 | EVA #141 | WACC #88 (SET) ───────────┤
├─ BẢNG đa kỳ + CHART (cùng dải) ─────────────────────────────────────────────────┤
│ [→ TS Hub] [Xuất Excel] [? Explain] [→ BCTC kỳ]                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TuKy` / `DenKy` | Dải kỳ | Period | ✓ | Mặc định 8Q |
| `Grain` | Grain | Q/M | ✓ | |
| `AnalysisMode` | Chế độ | Enum | ✓ | RANGE default |
| `OnlyCertified` | Chỉ CERT | Checkbox | | |
| `ROE` | ROE | % | | `#30` |
| `BienLoiNhuanRong` | Biên LN ròng | % | | `#22–25` pack |
| `VongQuayTaiSan` | Vòng quay TS | Lần | | |
| `HeSoDonBay` | Đòn bẩy | Lần | | |
| `ROIC` | ROIC | % | | `#234` — tab Kinh tế |
| `EconomicSpread` | ROIC − WACC | điểm % | | `#233` |
| `EVA` | EVA / LN kinh tế | Tiền | | `#141` P1 |
| `RevGrowth` / `SGR` | Tăng trưởng DT / SGR | % | | `#133` / `#146` — SGR = ROE × Tỷ lệ giữ lại; cảnh báo khi RevGrowth > SGR |
| `DeltaQoQ` / `DeltaYoY` / `CAGR` | Biến động | % | | |
| `DoanhThuThuan` / `LNST` | Fact | Tiền | | Drill DATA |
| `GanhNangThue` | Gánh nặng thuế (LNST/LN trước thuế) | Số | | `#358` Extended DuPont — toggle "Mở rộng 5 nhân tố" |
| `GanhNangLaiVay` | Gánh nặng lãi vay (LN trước thuế/EBIT) | Số | | `#358` |
| `BienLNHoatDong` | Biên LN hoạt động (EBIT/Doanh thu) | % | | `#358` — cùng `BienLoiNhuanRong` = `GanhNangThue`×`GanhNangLaiVay`×`BienLNHoatDong` |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | RANGE 8Q |
| Grain · Horizon | Q · 8Q default |
| Bảng | Hàng chỉ tiêu, cột kỳ + Δ/YoY/CERT |
| Chart | Line ROE + 3 nhân tố; waterfall COMPARE_2 |
| series_id | `cfo.roe`, `cfo.margin`, `cfo.turnover`, `cfo.leverage`, `cfo.roic`, `cfo.spread` |
| TC-01…05 | Có |

**Time-series evaluation (00-quy-tac §3.2) — Seasonality:** không áp dụng — DT/LNST DN demo (sản
xuất/dịch vụ B2B) chưa ghi nhận pattern mùa vụ rõ trong SPEC/nghiệp vụ, và dải hiện tại (8Q = 2 năm)
chưa đủ 2 chu kỳ năm đầy đủ để kết luận có/không mùa vụ — giữ nguyên N/A, xem lại nếu RANGE mở rộng
≥12Q và có tín hiệu lặp lại theo quý.

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Xuất Excel** | Bảng đa kỳ | CFO, GD |
| **Xem BCTC gốc** | → DATA-02 | KTT, CFO |
| **Mở Phân tích đa kỳ** | → HOME-00 `#home00-multiseries` | CFO |
| **? Explain** | UI-EXPLAIN `#30` | Tất cả Xem |

## 8. Quy tắc & validation

1. Thiếu kỳ giữa dải → cột `—`.
2. Thiếu BCTC → redirect soft DATA-01.
3. Không mặc định chỉ SINGLE.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/analytics/matrix?metrics=ROE,...&grain=Q&from=&to=` |
| GET | `/analytics/series?series_id=cfo.roe&...` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiếu BCTC | *"Chưa đủ BCTC — [Nguồn dữ liệu]"* |
| Dải lỗ kỳ | *"Dải có lỗ dữ liệu — cột hiển thị —"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO01-01 | 8Q CERT ROE | RANGE | Bảng 8 cột + line 8 điểm |
| UAT-CFO01-02 | Thiếu 1 quý | Hiển thị | Cột `—` |
| UAT-CFO01-03 | COMPARE 2 kỳ | Chọn | Waterfall ΔROE |
| UAT-CFO01-04 | ? ROE | Explain | Panel #30 + lineage |
| UAT-CFO01-05 | Tab ROIC | RANGE | `#234` + `#233` cùng dải |
| UAT-CFO01-06 | RevGrowth (YoY) > SGR | Tab ROIC | Banner "Cần huy động vốn ngoài" hiện |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | NOPAT / Invested Capital field DATA | P1 | Mapping SET-DATA-02 |
| 2 | EVA `#141` đầy đủ | P1 | formulas-map §8 |

**Đã chốt tận dụng:** tab ROIC/Kinh tế (`#234`/`#233`). G1 PERIOD-BAR Done. SGR (`#146`) đã lên mock — cảnh báo huy động vốn ngoài khi tăng trưởng DT thực tế vượt SGR; deep-link sang [MAIN-CFO-05](../MAIN-CFO-05/).

**Sửa 19/07/2026 (Prototype Refactor — CFO first):** đồng bộ WACC theo giá trị đã tính lại đúng ở
[SET-CFO-01 SPEC §12 item 4](../SET-CFO-01/SPEC.md) (11,1% kỳ 26Q2, trước đây 12,4% sai) — cập nhật
KPI Spread (+3,1 đ%, trước +1,8), hàng "WACC (SET)"/"Spread ROIC−WACC" ở tab ROIC/Kinh tế (giờ biến
động theo kỳ thay vì flat 12,4% giả), và toàn bộ dòng EVA ở tab 3 (WACC×Vốn đầu tư đổi theo, EVA kỳ
hiện tại 4.283.000.000₫, trước 2.400.000.000₫ tính sai theo WACC cũ).

**Bổ sung cùng đợt — Formula Coverage Check (`formulas-map.md §9.2` FINANCIAL_RATIOS đã đề xuất
sẵn "`#358` chưa gắn tab nào, có thể thêm CFO-01"):** thêm toggle "Mở rộng 5 nhân tố (Extended
DuPont)" dưới cây 3 nhân tố ở Tab1 — tách "Biên LN ròng" thành Gánh nặng thuế × Gánh nặng lãi vay ×
Biên LN hoạt động (0,80×0,88×11,65%≈8,2%, khớp giá trị đã có), giúp CFO thấy phần sụt giảm lợi nhuận
đến từ thuế/lãi vay hay từ hoạt động kinh doanh — không tạo tab mới, chỉ mở rộng nội dung trong Tab1
hiện có (đúng nguyên tắc "tận dụng màn đã có" §8.4 `formulas-map.md`).

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)
- DATA: [MAIN-DATA-02.md](../MAIN-DATA-02/)
