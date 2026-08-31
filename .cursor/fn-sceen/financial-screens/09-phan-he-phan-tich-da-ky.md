# Phân hệ 9 — Không gian Phân tích đa kỳ (Table & Time-series Hub)

> **File:** `09-phan-he-phan-tich-da-ky.md`  
> **Mã phân hệ:** TS  
> **Mục tiêu:** Workspace phân tích **nhiều tháng / quý / năm** — bảng × chuỗi thời gian × so sánh — trên mọi metric đã có từ DATA/FORM/CFO.  
> **Rule gốc:** [00-quy-tac-bang-time-series-da-ky.md](./00-quy-tac-bang-time-series-da-ky.md)

**Đọc trước:** [00-nguyen-tac-chung.md](./00-nguyen-tac-chung.md) · [04-nguon-du-lieu.md](./04-nguon-du-lieu.md) · [08-quan-tri…](./08-quan-tri-so-lieu-va-giai-thich.md)

---

## 1. Tổng quan

| Hạng mục | Nội dung |
|----------|----------|
| **Tên** | Phân tích đa kỳ (Table & Time-series) |
| **Vì sao cần phân hệ riêng** | CFO pack theo “màn chuyên đề”; cần **1 chỗ** chọn metric + dải kỳ + pivot bảng linh hoạt (kiểu CPM/BI) |
| **User** | CFO, KTT, GD (xem) |
| **Nguồn** | KpiSnapshot / series đã publish·CERT + FORM evaluate hàng loạt theo kỳ |

### 1.1 Danh sách màn

| Mã | Loại | Tên |
|----|------|-----|
| MAIN-TS-01 | Main | Workspace Đa kỳ (bảng × chart) |
| MAIN-TS-02 | Main | Ma trận chỉ tiêu × kỳ (heatmap/table) |
| MAIN-TS-03 | Main | So sánh kỳ & YoY / TTM / CAGR |
| SET-TS-01 | Setting | Bộ metric yêu thích & dải kỳ mặc định |
| SET-TS-02 | Setting | Period spine & horizon hệ thống |

**Số màn:** 3 Main + 2 Setting.

---

## 2. MAIN-TS-01 — Workspace Đa kỳ

### 2.1 Bố cục (bắt buộc Table + Chart)

```
┌─ Grain: ( ) Tháng (•) Quý ( ) Năm   Dải: [2023-Q1] → [2026-Q2]   Mode: RANGE ▼ ─┐
│ Metric: [ROE #30 ▼] [+ Thêm series]   Scenario: Actual ▼   Chỉ CERT: ☑          │
├─ KPI tóm tắt: Kỳ cuối | Δ QoQ | Δ YoY | CAGR dải | TTM (nếu M) ────────────────┤
├────────────────────────────┬────────────────────────────────────────────────────┤
│ BẢNG (cột = từng kỳ)       │ CHART line/area đa series                          │
│ Kỳ │ ROE │ Δ% │ CERT       │                                                    │
│ …  │     │    │            │  [brush chọn → lọc bảng]                           │
├────────────────────────────┴────────────────────────────────────────────────────┤
│ [Xuất Excel] [Mở Explain ô đang chọn] [Lưu view] [Gửi sang CFO-01 với cùng dải] │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Trường

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `Grain` | Tháng/Quý/Năm | |
| `TuKy` / `DenKy` | Dải | Max theo SET-TS-02 |
| `AnalysisMode` | SINGLE/COMPARE/RANGE/YOY/TTM | |
| `MetricIds[]` | 1..N | `#CT` hoặc kpiCode |
| `OnlyCertified` | bool | |
| `Scenario` | Actual/… | |
| `TablePivot` | Kỳ=cột (default) hoặc Kỳ=hàng | |

### 2.3 Quy tắc

- TC-01…05 (file quy tắc).  
- Tối đa 8 series trên 1 chart; bảng không giới hạn cột kỳ (scroll ngang).  
- Kỳ thiếu: `—` trên bảng; chart gap.

---

## 3. MAIN-TS-02 — Ma trận chỉ tiêu × kỳ

### 3.1 Mục đích

Bảng kiểu “financial model”: **hàng = metric**, **cột = kỳ** (12–60 cột).

### 3.2 Hàng metric gợi ý (preset packs)

| Pack | Hàng |
|------|------|
| Sinh lời | ROE, ROA, biên ròng, biên EBIT |
| Thanh khoản | Current, Quick, tiền/TS |
| WC | DSO, DPO, CCC (N/A DIO) |
| Đòn bẩy | TS/VCSH, Debt/EBITDA (nếu có) |
| Distress | Z-Score |
| Dòng tiền | OCF, FCF |

Preset lưu SET-TS-01.

### 3.3 Visual phụ

Heatmap Δ% (xanh/đỏ) overlay tùy chọn — không thay bảng số gốc.

---

## 4. MAIN-TS-03 — So sánh & chỉ số biến động

| Chế độ | Input | Output bảng |
|--------|-------|-------------|
| So 2 kỳ | Kỳ A, Kỳ B | Metric \| A \| B \| Δ \| Δ% |
| YoY | Dải | Mỗi kỳ vs kỳ−1năm |
| TTM | Grain M | Cột TTM |
| CAGR | Dải ≥3 kỳ | 1 cột CAGR |

Chart: slope chart (2 kỳ) hoặc line YoY%.

---

## 5. Setting

### SET-TS-01 — View & preset

| Mã | Mô tả |
|----|-------|
| `DefaultGrain` | Q |
| `DefaultHorizonBack` | 12Q / 24M / 5Y |
| `FavoriteMetrics[]` | |
| `PresetPacks` | JSON packs §3.2 |
| `OpenMode` | RANGE mặc định |

### SET-TS-02 — Period spine hệ thống

| Mã | Mô tả | Mặc định |
|----|-------|----------|
| `MaxHistoryMonths` | | 60 |
| `MaxHistoryYears` | | 10 |
| `FiscalYearStartMonth` | từ SYS-01 | 1 |
| `AllowFutureActual` | | false |
| `ShowUncertified` | CFO được xem nháp | true (badge) |

---

## 6. API / query logic (outline)

```
GET /analytics/matrix
  ?metrics=ROE,DSO,Z
  &grain=Q
  &from=2023-Q1&to=2026-Q2
  &scenario=Actual
  &certifiedOnly=true
→ { columns: periodId[], rows: [{ metric, formulaRef, values[] }] }
```

```
GET /analytics/series
  ?series_id=cfo.roe&from=&to&grain=
→ points[]
```

Batch evaluate FORM: `POST /formulas/evaluate-range { formulaId, periodIds[] }`.

---

## 7. Liên kết nguồn

| Nguồn | Vai trò |
|-------|---------|
| DATA + GOV | Fact theo kỳ đã nạp/chốt |
| FORM | Tính metric thiếu trên dải |
| CFO màn chuyên đề | Deep-link cùng `from/to/grain` |
| CF / APAR | Series chuyên biệt |

---

## 8. Phân quyền

| Màn | KTT | CFO | GD | QTV |
|-----|:---:|:---:|:--:|:---:|
| TS-01/02/03 | ✓ | ✓ | ✓ (xem) | ✓ |
| SET-TS-* | ✓ | ✓ | — | ✓ |

---

## 9. UAT đa kỳ (bổ sung)

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-TS-01 | 8 quý ROE CERT | RANGE | Bảng 8 cột + line 8 điểm |
| UAT-TS-02 | Thiếu 1 quý giữa | Hiển thị | Cột `—`, không bịa số |
| UAT-TS-03 | Đổi grain Q→M | | Query M; horizon 24M |
| UAT-TS-04 | COMPARE 2 kỳ | | Δ Δ% đúng |
| UAT-TS-05 | Brush chart | | Bảng lọc kỳ |
| UAT-TS-06 | Only CERT | | Ẩn quý nháp |
| UAT-TS-07 | Export | | Excel = bảng |

---

## 10. DoD phân hệ TS

- [ ] Spine ≥5 năm  
- [ ] TS-01 Table+Chart đồng bộ  
- [ ] TS-02 matrix metric×period  
- [ ] TS-03 YoY/TTM/CAGR  
- [ ] Deep-link từ CFO/HOME  
- [ ] Không phụ thuộc EXP/ACC  

---

*Phân hệ TS = “Excel model đa kỳ” có governance — trái tim trải nghiệm table & time-series.*
