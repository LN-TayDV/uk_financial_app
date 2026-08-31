# Quy tắc chung — Bảng · Time-series · Phân tích đa kỳ

> **SSOT UX/nghiệp vụ dữ liệu phân tích.** Áp dụng mọi màn Core (HOME, DATA, CFO, CF, APAR, FORM, GOV).  
> Định hướng sản phẩm: **không** chỉ “một kỳ snapshot” — mặc định hỗ trợ **nhiều tháng / nhiều quý / nhiều năm**.

**Đọc cùng:** [00-nguyen-tac-chung.md](./00-nguyen-tac-chung.md) · [09-phan-he-phan-tich-da-ky.md](./09-phan-he-phan-tich-da-ky.md) · [catalog charts-timeseries](../ba-prototype/catalog/charts-timeseries.md)

---

## 1. Ba trụ cột bắt buộc trên mọi màn insight

| Trụ | Bắt buộc | Mô tả |
|-----|:--------:|-------|
| **A. Bảng (Table-first)** | ✓ | Luôn có lưới số — kỳ là cột hoặc hàng; xuất Excel |
| **B. Time-series (Chart)** | ✓ | ≥1 biểu đồ theo thời gian gắn cùng metric với bảng |
| **C. Đa kỳ (Multi-period)** | ✓ | Bộ lọc khoảng kỳ + so sánh; không khóa UI chỉ 1 kỳ |

```text
[Bộ lọc kỳ / grain / so sánh] 
        ↓
   KPI cards (kỳ gốc + Δ vs kỳ trước / YoY)
        ↓
   ┌──────────────┬────────────────┐
   │ Bảng đa kỳ   │ Chart chuỗi     │
   │ (cột = kỳ)   │ (cùng series)   │
   └──────────────┴────────────────┘
        ↓
   Explain / CERT / drill → DATA version
```

---

## 2. Period spine (xương kỳ) — SSOT thời gian

| Thuật ngữ | Định nghĩa |
|-----------|------------|
| `periodId` | `YYYY-MM` (tháng) · `YYYY-Qn` (quý) · `YYYY` (năm) |
| `grain` | `M` \| `Q` \| `Y` \| `W` \| `D` (D/W chủ yếu CF) |
| `analyticCalendar` | Dải kỳ từ năm TC bắt đầu → năm hiện tại +N (SET) |
| `horizonBack` | Số kỳ lùi mặc định theo màn (vd 24M, 12Q, 5Y) |
| `horizonFwd` | Kỳ tương lai (forecast) — tách scenario |

**Quy tắc:** Mọi fact phân tích (`KpiSnapshot`, import BCTC, series điểm) **phải** gắn `periodId` + `grain`. Cấm metric “treo” không kỳ.

### 2.1 Dải kỳ tối thiểu hệ thống hỗ trợ

| Grain | Tối thiểu lưu | Mặc định hiển thị |
|-------|---------------|-------------------|
| Tháng `M` | **60 tháng** (5 năm) | 12 / 24 / 36 tháng |
| Quý `Q` | **20 quý** (5 năm) | 8 / 12 quý |
| Năm `Y` | **10 năm** | 5 / 10 năm |
| Tuần `W` | 13–26 tuần (CF) | 13 tuần |
| Ngày `D` | 90–365 ngày (CF) | 30 / 90 ngày |

Cấu hình: SET-SYS-05 + SET-DATA (giới hạn import lịch sử).

---

## 3. Chế độ phân tích kỳ (Analysis mode)

| Mã mode | Nhãn VN | Hành vi bảng | Hành vi chart |
|---------|---------|--------------|---------------|
| `SINGLE` | Một kỳ | 1 cột giá trị + thành phần | Point / gauge |
| `COMPARE_2` | So 2 kỳ | Cột Kỳ A · Kỳ B · Δ · Δ% | Dual bar / slope |
| `RANGE` | Dải kỳ | **Mỗi kỳ một cột** | Line / area |
| `YOY` | Cùng kỳ năm trước | Kỳ · Năm-1 · Δ · Δ% | Paired columns |
| `TTM` | 12 tháng lăn | Metric TTM theo tháng cuối | Line TTM |
| `MATRIX_METRIC` | Nhiều chỉ tiêu × kỳ | Hàng = metric, cột = kỳ | Heatmap tùy chọn |

**Mặc định mở màn CFO/APAR:** `RANGE` 12–24 tháng hoặc 8 quý (không mặc định SINGLE).

### 3.1 Component thanh kỳ — UI-PERIOD-BAR (G1)

SSOT control: [`screens/UI-PERIOD-BAR/SPEC.md`](./screens/UI-PERIOD-BAR/SPEC.md).

| Bắt buộc | Chi tiết |
|----------|----------|
| Props tối thiểu | `grain`, `from`/`to` (hoặc anchor), `analysisMode` |
| Preset | 12M · 24M · 8Q · 5Y · 13W (theo `allowedGrains` màn) |
| Emit | `PeriodQuery` → màn cha reload (TC-01) |
| Không | Nhúng nút nghiệp vụ màn (Import, PDF…) vào bar |

---

## 4. Cột bảng chuẩn (Table contract)

Mọi bảng đa kỳ nên hỗ trợ (bật/tắt cột):

| Cột | Công thức / ý |
|-----|----------------|
| Giá trị kỳ t | Fact |
| `Δ` kỳ trước | t − t−1 |
| `Δ%` kỳ trước | (t − t−1)/\|t−1\| |
| `YoY` | t − t−n (n=12M hoặc 4Q) |
| `YoY%` | |
| `CAGR` (dải) | trên RANGE ≥3 kỳ |
| `TTM` | Σ 12 tháng (nếu grain M) |
| `CERT` | Badge Nháp/Chốt theo kỳ |
| `Nguồn` | Link DATA version |

Định dạng số: [00-nguyen-tac-chung](./00-nguyen-tac-chung.md).

---

## 5. Time-series contract (điểm dữ liệu)

Mở rộng bắt buộc:

```json
{
  "series_id": "cfo.roe",
  "period_id": "2026-Q2",
  "grain": "Q",
  "value": 0.111,
  "scenario": "Actual",
  "certification_id": "CERT-2026Q2-01",
  "source_batch_id": "...",
  "quality_flag": "Confirmed"
}
```

`scenario`: `Actual` \| `Base` \| `Optimistic` \| `Pessimistic` \| `Simulation`  
Forecast **không** ghi đè Actual cùng `period_id` — tách series hoặc scenario.

---

## 6. Đồng bộ Table ↔ Chart (rule cứng)

| Rule ID | Nội dung |
|---------|----------|
| TC-01 | Bộ lọc kỳ đổi → **cả** bảng và chart reload cùng query |
| TC-02 | Click cột kỳ trên bảng → highlight điểm chart (và ngược lại) |
| TC-03 | Export Excel = đúng số trên bảng (không lấy số làm tròn chart) |
| TC-04 | Explain mở từ ô bảng hoặc điểm chart — cùng `period_id` + `#CT` |
| TC-05 | Kỳ chưa có data → cột trống + dấu `—`, không nội suy im lặng trên bảng (chart có thể interpolate với chú thích) |

---

## 7. Import & CERT đa kỳ

| Hành động | Quy tắc |
|-----------|---------|
| Nạp BCTC | Cho phép **batch nhiều kỳ** (mảng `periods[]`) — xem DATA-06 |
| Chốt số | CERT **theo từng periodId** (không chốt “cả lịch sử” một phát trừ khi chọn dải + xác nhận) |
| Stale | Từng kỳ có `asOf`; ma trận sẵn sàng theo kỳ đang chọn |
| Kỳ trống giữa dải | Cảnh báo “thiếu kỳ” trên DATA-01 |

---

## 8. Pattern màn bắt buộc cập nhật

| Màn | Table đa kỳ | Chart | Mode mặc định |
|-----|:-----------:|:-----:|---------------|
| HOME | Spark + bảng 12M top metrics | Line 12–24M | RANGE |
| CFO-01 Dupont | Bảng kỳ × (ROE, biên, VQ, đòn bẩy) | Line ROE + waterfall Δ | RANGE 8Q |
| CFO-02 Z | Bảng Z theo quý | Line Z + band vùng | RANGE 12Q |
| CFO-03 | Grid CF theo **năm dự án** | Area cumul | RANGE Y |
| CFO-04 | Bảng Base vs Sim theo kỳ | Area FCFE | COMPARE / RANGE |
| CF-01 | Bảng ngày/tuần | Column + line | RANGE 30–90D |
| CF-02 | Matrix 13W × scenario + **lịch sử Actual 12M** cạnh | Area | RANGE + Fwd |
| CF-03 | Bảng năm/quý B03 | Waterfall + line FCF | RANGE 5Y |
| APAR | DSO/DPO 24M + aging snapshot mới nhất | Line + stacked | RANGE |
| DATA-01 | Matrix pack × nguồn **và** % kỳ đủ trên dải 12–60M | — | — |
| TS Hub (09) | Workspace tự chọn metric × kỳ | Multi-series | RANGE |

---

## 9. Anti-patterns (cấm)

- Màn CFO chỉ 1 số lớn không có lịch sử  
- Chart không có bảng đi kèm  
- Hard-code 4 quý rồi hết khả năng kéo 5 năm  
- Trộn Actual và Forecast trên một cột không đánh dấu scenario  
- Nội suy số trên **bảng** khi thiếu kỳ  

---

## 10. Definition of Done (rule này)

- [ ] Period spine ≥ 5 năm M/Q/Y trong calendar  
- [ ] Mọi màn Core §8 có Table + Chart + mode RANGE  
- [ ] Import nhiều kỳ được  
- [ ] CERT theo kỳ  
- [ ] TC-01…05 phủ UAT  

Phân hệ chuyên dụng: [09-phan-he-phan-tich-da-ky.md](./09-phan-he-phan-tich-da-ky.md).
