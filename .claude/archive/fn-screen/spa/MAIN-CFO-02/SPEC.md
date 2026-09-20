# MAIN-CFO-02 — Đánh giá Sức khỏe Tài chính (Z-Score)

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Z-Score |
| **Persona chính** | CFO, GD, KTT |
| **Priority MVP** | P0 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Đánh giá rủi ro phá sản Altman Z trên dải quý — gauge kỳ chọn + bảng/chart X1–X5.

## 2. User story

> Là **CFO**, tôi muốn **xem Z-Score và vùng rủi ro theo thời gian**, để **phát hiện xu hướng suy giảm sức khỏe tài chính sớm**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| TS Hub | metric `cfo.zscore` | CFO-02 |
| Deep-link | `?from=&to=` | Prefill 12Q |

## 4. Bố cục (wire)

```
┌─ Tab: [Z-Score] [Covenant headroom]  · RANGE 12Q ────────────────────────────────┐
│ ⚠ Lớp cảnh báo 2 — Nợ quá hạn >3 tháng (VB-14, độc lập với Z-Score) ─────────────┤
│ Z kỳ cuối + gauge · Bảng X1…X5                                                   │
├─ Tab2: ICR #128 | Debt/EBITDA #397 | DSCR #399 | Net Debt/EBITDA #398 (opt)      │
│   vs ngưỡng SET-CFO-02 · headroom % · spark / line RANGE                         │
└─ [Xuất] [? Explain] [→ TS] [→ SET-CFO-02] ───────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TuKy` / `DenKy` | Dải | Period | ✓ | Mặc định 12Q |
| `ZScore` | Điểm Z | Số | | `#256` (mặc định — Z″, DN chưa niêm yết) |
| `VungRuiRo` | Vùng rủi ro | Label màu | | An toàn / Cảnh báo / Nguy hiểm |
| `X1_WC_TA` … `X5_DT_TA` | Thành phần Altman | Số | | Tooltip VN — X4 = **BVE/TL** (giá trị sổ sách VCSH/Nợ phải trả) khi dùng `#256`, khác X4 = MVE/TL (vốn hóa thị trường) của `#236` |
| `BoTrongSo` | Bộ trọng số | Dropdown | | Điều chỉnh DN VN chưa niêm yết (`#256`, mặc định) / Altman gốc (`#236`, chỉ chọn nếu DN có giá cổ phiếu giao dịch) |
| `GaugeZ` | Đồng hồ Z | Gauge | | Kỳ chọn |
| `ICR` | Khả năng trả lãi | Lần | | `#128` · tab headroom |
| `DebtEBITDA` | Nợ / EBITDA | Lần | | `#397` |
| `DSCR` | DSCR | Lần | | `#399` |
| `HeadroomPct` | % còn tới ngưỡng | % | | UI:COV_HEADROOM |
| `CoNoQuaHan` | Có khoản vay quá hạn &gt;3 tháng | Boolean | | Lớp cảnh báo 2 — đọc từ MAIN-CFO-05, độc lập `ZScore` |
| `NguongKichHoatLop2` | Ngưỡng kích hoạt Lớp 2 | Ngày | | Mặc định 90 ngày — Luật Phá sản 2014 Điều 4/87 (VB-14) |
| `MertonDD` | Khoảng cách vỡ nợ (DD, proxy) | Số (σ) out | | `#260` — **proxy DN chưa niêm yết**: dùng độ lệch chuẩn dòng tiền HĐKD 12 quý gần nhất làm biến động tài sản thay cho biến động vốn hoá thị trường (bản gốc Merton/KMV cần giá cổ phiếu giao dịch, DN mục tiêu không có) |
| `MertonPD` | Xác suất vỡ nợ ngụ ý (PD, proxy) | %/năm out | | `#261` — suy từ `MertonDD` proxy, không phải PD thị trường thật |
| `HeSoBetaNganh` | Hệ số hiệu chỉnh theo beta ngành | Số | | GD/Tham chiếu ngành — hiệu chỉnh proxy biến động tài sản cho đúng đặc thù ngành DN mục tiêu |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | RANGE 12Q |
| Grain · Horizon | Q · 12Q |
| Bảng | Kỳ \| Z \| Δ \| YoY \| X1–X5 \| Vùng \| CERT |
| Chart | Line Z + band vùng |
| series_id | `cfo.zscore` |
| TC-01…05 | Có |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Xuất Excel** | Export bảng | CFO, GD |
| **? Explain** | UI-EXPLAIN Z + Xi | Xem |
| **→ TS Hub** | HOME-00 `#home00-multiseries` | CFO |

## 8. Quy tắc & validation

1. Mặc định trọng số **điều chỉnh DN VN chưa niêm yết (`#256`, module CREDIT_RISK)** — **không** dùng
   `#236` (Altman bản gốc, module VALUATION_MODELS, X4 = vốn hóa thị trường/nợ phải trả) làm mặc định,
   vì đa số DN mục tiêu (SME/TNHH) không có giá cổ phiếu giao dịch để tính X4 kiểu này.
2. Chỉ cho chọn "Altman gốc (`#236`)" ở dropdown `BoTrongSo` khi DN xác nhận có cổ phiếu niêm yết/giao
   dịch — nếu không, X4 sẽ sai vì thiếu input vốn hóa thị trường thật (tính bằng book value sẽ méo kết quả).
3. Tooltip X1–X5 tiếng Việt.
4. Click kỳ sync gauge + bảng thành phần.
5. **Lớp cảnh báo 2 (VB-14) kích hoạt hoàn toàn độc lập với `ZScore`** — chỉ cần 1 khoản vay quá hạn > `NguongKichHoatLop2` (mặc định 90 ngày) là kích hoạt, bất kể Z-Score đang ở vùng An toàn/Cảnh báo/Nguy hiểm. Không được gộp chung logic với `VungRuiRo` — đây là 2 lớp cảnh báo tách biệt theo đúng thiết kế gốc (định lượng vs pháp lý).

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/analytics/matrix?metrics=ZScore,X1,...` |
| GET | `/explain?kpiCode=ZScore&periodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiếu EBIT/WC | *"Thiếu chỉ tiêu BCTC cho Z-Score."* |
| Nháp | Badge *Nháp* trên bảng |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO02-01 | 12Q Z đủ | RANGE | Line + bảng 12 cột |
| UAT-CFO02-02 | Click kỳ Q1 | Select row | Gauge cập nhật Z Q1 |
| UAT-CFO02-03 | Z < ngưỡng xám | Hiển thị | Vùng *Cảnh báo* màu vàng |
| UAT-CFO02-04 | Z ở vùng An toàn nhưng có khoản vay quá hạn 95 ngày | Xem Tab1 | Lớp cảnh báo 2 vẫn kích hoạt dù Z-Score an toàn |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Export PDF one-pager | P1 | P1-2 gap |
| 2 | Ngưỡng vùng VN chính xác | P1 | BA sign-off |
| 3 | ~~Lớp cảnh báo 2 (VB-14)~~ | ✅ Done | Thêm 2026-07-18 (Screen Ecosystem Design) — MASTER.md §5.3/§12 từng ghi nhận gap này, nay đã đóng |

**Đã chốt tận dụng:** tab Covenant headroom `#128/#397/#399` (formulas-map §8).

**Đã sửa 16/07/2026 (rà lại 510 CT từ source thật, `formulas-map.md` §9.2):** mock trước đó gắn
nhầm `#236` (Altman bản gốc — public manufacturing, X4 cần vốn hóa thị trường) làm công thức mặc
định dù dropdown `BoTrongSo` đã chọn sẵn "Điều chỉnh DN VN chưa niêm yết" — sai đối tượng vì SME/TNHH
đa số không có giá cổ phiếu giao dịch để tính X4 kiểu #236. Đổi mặc định sang `#256` (Z″, module
CREDIT_RISK, X4 = giá trị sổ sách VCSH/Nợ phải trả), giữ `#236` làm lựa chọn phụ chỉ khi DN xác nhận
đã niêm yết.

**Sửa 19/07/2026 (Prototype Refactor — CFO first, phát hiện qua audit toàn module CFO):**
- **Bug lệch dữ liệu 12Q/4Q:** period-bar mặc định "12 quý" (2023-Q3 → 2026-Q2) nhưng bảng chỉ render
  4 dòng (2025-Q3 → 2026-Q2) — vi phạm chính rule §3.2 mục 3 (Rolling) và §4 (Δ/YoY/CAGR bắt buộc
  trên bảng đa kỳ) của `00-quy-tac-bang-time-series-da-ky.md`. Bổ sung đủ 8 quý còn thiếu
  (2023-Q3 → 2025-Q2), nối tiếp mượt vào 4 quý đã có, dựng chuỗi Z giảm dần từ 3,35 (An toàn) → 2,71
  (Cảnh báo hiện tại) — đúng câu chuyện "phát hiện xu hướng suy giảm sớm" mà chính màn này theo đuổi
  (mục 2 SPEC). CAGR 12Q = **−6,8%/năm**.
- **Bug phân vùng rủi ro:** 2 dòng 2025-Q3 (Z=2,85) và 2025-Q4 (Z=2,78) trước đó gắn badge **"An
  toàn"** dù ngưỡng chart tự ghi "An toàn (Z ≥ 2,9)" — 2,85 và 2,78 đều < 2,9, phải là **"Cảnh báo"**.
  Đã sửa cả 2 dòng; điểm chuyển vùng thực tế rơi vào 2025-Q1 (Z=2,88, quý đầu tiên < 2,9) trong chuỗi
  12 quý mới bổ sung.
- **Bổ sung Δ/YoY/CAGR** (Formula Coverage + Time-series evaluation §6b khung 02): thêm 2 cột `Δ`
  (kỳ trước) và `YoY` vào bảng Z, thêm KPI strip (Z hiện tại/ΔQoQ/YoY/CAGR 12Q) phía trên bảng — trước
  đây bảng 12 kỳ hứa hẹn nhưng không có bất kỳ phép so kỳ nào, sai rule "hầu hết bảng đa kỳ nên có ít
  nhất 1 loại Δ" (§3.2 mục 4). Tab Covenant headroom cũng thêm cột `Δ headroom`.
- **Merton/KMV chưa có trong SPEC + mâu thuẫn phương pháp luận:** section "Tín hiệu độc lập thứ 2"
  tồn tại trên `index.html` nhưng chưa từng khai báo field ở §5, và nội dung gốc ghi "biến động giá
  trị thị trường vốn hoá" — mâu thuẫn trực tiếp với chính rule 1 mục §8 (SME/TNHH không có giá cổ
  phiếu giao dịch). Đã thêm field `MertonDD`/`MertonPD`/`HeSoBetaNganh` vào §5, đổi phương pháp sang
  **proxy DN chưa niêm yết**: dùng độ lệch chuẩn dòng tiền HĐKD 12 quý làm biến động tài sản thay
  biến động vốn hoá, hiệu chỉnh theo beta ngành — giữ đúng tinh thần "2 lớp cảnh báo độc lập" mà
  không cần dữ liệu thị trường DN không có.
- **Chuẩn hoá thuật ngữ:** bỏ `#256`/`#128`/`#397`/`#399`/`#262`/`#260–261` khỏi tab label, subtitle,
  KPI card, section header trên `index.html` (vi phạm `02-khung-thiet-ke-man-hinh-erp.md §5`, ngoại
  lệ chỉ FORM/Explain) — mã số giữ nguyên trong SPEC này. Dropdown `BoTrongSo` (#256/#236) **giữ
  nguyên có mã** vì đây là control chọn đúng biến thể công thức, không phải KPI trang trí.

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- FORM `#256` (mặc định) / `#236` (nếu DN niêm yết): [MAIN-FORM-01.md](../MAIN-FORM-01/)
- Lớp cảnh báo 2 (dữ liệu nợ quá hạn): [MAIN-CFO-05.md](../MAIN-CFO-05/)
