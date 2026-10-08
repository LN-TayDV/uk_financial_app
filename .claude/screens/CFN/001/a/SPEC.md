# CFN-001 — Phân tích Dupont (ROE)

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Main                                                             |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Dupont                                           |
| **Persona chính** | CFO, GD, KTT                                                     |
| **Priority MVP**  | P0                                                               |
| **Độ chín**       | A                                                                |

---

## 1. Mục đích (1–2 câu)

Phân tích ROE và 3 nhân tố Dupont trên dải nhiều kỳ — bảng cột=kỳ + chart time-series.

## 2. User story

> Là **CFO**, tôi muốn **theo dõi ROE và đòn bẩy theo từng quý**, để **giải thích biến động lợi nhuận cho HĐQT**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện            | Đến tiếp               |
|-----------|----------------------|------------------------|
| HOME      | Phân tích Dupont     | CFO-01                 |
| TS-01     | Gửi sang CFO         | CFO-01 cùng dải/metric |
| Deep-link | `?from=&to=&grain=Q` | Prefill dải            |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tab: [Dupont ROE] [ROIC / Kinh tế]  · UI-PERIOD-BAR RANGE 8Q ──────────────────┐
│ ROE kỳ cuối 18,5%  | ΔQoQ | ΔYoY | CAGR · Tree Dupont                          │
├─ Tab2: ROIC #234 | Spread ROIC−WACC #233 | EVA #141 | WACC #88 (SET) ───────────┤
├─ BẢNG đa kỳ + CHART (cùng dải) ─────────────────────────────────────────────────┤
│ [→ TS Hub] [Xuất Excel] [? Explain] [→ BCTC kỳ]                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                               | Nhãn VN              | Kiểu     | BB | Nguồn / Ghi chú      |
|----------------------------------|----------------------|----------|:--:|----------------------|
| `TuKy` / `DenKy`                 | Dải kỳ               | Period   | ✓  | Mặc định 8Q          |
| `Grain`                          | Grain                | Q/M      | ✓  |                      |
| `AnalysisMode`                   | Chế độ               | Enum     | ✓  | RANGE default        |
| `OnlyCertified`                  | Chỉ CERT             | Checkbox |    |                      |
| `ROE`                            | ROE                  | %        |    | `#30`                |
| `BienLoiNhuanRong`               | Biên LN ròng         | %        |    | `#22–25` pack        |
| `VongQuayTaiSan`                 | Vòng quay TS         | Lần      |    |                      |
| `HeSoDonBay`                     | Đòn bẩy              | Lần      |    |                      |
| `ROIC`                           | ROIC                 | %        |    | `#234` — tab Kinh tế |
| `EconomicSpread`                 | ROIC − WACC          | điểm %   |    | `#233`               |
| `EVA`                            | EVA / LN kinh tế     | Tiền     |    | `#141` P1            |
| `RevGrowth` / `SGR`              | Tăng trưởng DT / SGR | %        |    | `#133` / `#146` P1   |
| `DeltaQoQ` / `DeltaYoY` / `CAGR` | Biến động            | %        |    |                      |
| `DoanhThuThuan` / `LNST`         | Fact                 | Tiền     |    | Drill DATA           |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                                                           |
|-----------------------|-----------------------------------------------------------------------------------|
| AnalysisMode mặc định | RANGE 8Q                                                                          |
| Grain · Horizon       | Q · 8Q default                                                                    |
| Bảng                  | Hàng chỉ tiêu, cột kỳ + Δ/YoY/CERT                                                |
| Chart                 | Line ROE + 3 nhân tố; waterfall COMPARE_2                                         |
| series_id             | `cfo.roe`, `cfo.margin`, `cfo.turnover`, `cfo.leverage`, `cfo.roic`, `cfo.spread` |
| TC-01…05              | Có                                                                                |

## 7. API / DTO

| Method | Resource                                              | DTO                        |
|--------|-------------------------------------------------------|----------------------------|
| GET    | `/analytics/matrix?metrics=ROE,...&grain=Q&from=&to=` | `MatrixQuery` → `MatrixDTO` |
| GET    | `/analytics/series?series_id=cfo.roe&...`             | `SeriesQuery` → `SeriesDTO` |

### 7.1 Request DTO

```typescript
interface MatrixQuery {
    metrics: string[];
    grain: 'Q' | 'M' | 'Y';
    from: string;
    to: string;
    onlyCertified?: boolean;
}

interface SeriesQuery {
    series_id: string[];
    from: string;
    to: string;
    grain: 'Q' | 'M' | 'Y';
}
```

### 7.2 Result DTO

```typescript
interface MatrixDTO {
    periods: string[];
    rows: MatrixRowDTO[];
    deltaQoQ: (number | null)[][];
    deltaYoY: (number | null)[][];
    cagr: (number | null)[];
}

interface MatrixRowDTO {
    metric: string;
    label: string;
    values: (number | null)[];
    unit: '%' | 'lan' | 'ty';
    certBadge: boolean[];
}

interface SeriesDTO {
    series_id: string;
    periods: string[];
    values: (number | null)[];
    unit: string;
}
```

### 7.3 Command DTO

```typescript
interface RunAnalysisCommand {
    from: string;
    to: string;
    grain: 'Q' | 'M' | 'Y';
    onlyCertified: boolean;
    metrics: string[];
}
```

### 7.4 Enums

| Enum            | Values                                  |
|-----------------|-----------------------------------------|
| `AnalysisMode`  | `RANGE` (Đa kỳ), `SINGLE` (Đơn kỳ), `COMPARE_2` (So sánh 2 kỳ) |
| `Grain`         | `Q` (Quý), `M` (Tháng), `Y` (Năm)    |

## 8. Hành động

| Nút                    | Kết quả          | Quyền      |
|------------------------|------------------|------------|
| **Xuất Excel**         | Bảng đa kỳ       | CFO, GD    |
| **Xem BCTC gốc**       | → DATA-02        | KTT, CFO   |
| **Mở Phân tích đa kỳ** | → MAIN-TS-01     | CFO        |
| **? Explain**          | UI-EXPLAIN `#30` | Tất cả Xem |

## 8. Quy tắc & validation

1. Thiếu kỳ giữa dải → cột `—`.
2. Thiếu BCTC → redirect soft DATA-01.
3. Không mặc định chỉ SINGLE.

## 9. API / dữ liệu

| Method | Resource                                              |
|--------|-------------------------------------------------------|
| GET    | `/analytics/matrix?metrics=ROE,...&grain=Q&from=&to=` |
| GET    | `/analytics/series?series_id=cfo.roe&...`             |

## §13 I18N Keys

| Key | Label |
|---|---|
|CFN001A_1|Phân tích Dupont ROE|
|CFN001A_2|→ Trung tâm TS|
| CFN001A_3 | Xuất Excel |
|CFN001A_4|? Giải thích|
| CFN001A_5 | Giá trị |
|CFN001A_6|Độ mịn · Dải kỳ|
| CFN001A_7 | Bảng |
|CFN001A_8|Biểu đồ|
| CFN001A_9 | Có |
|CFN001A_10|Phương pháp|
|CFN001A_11|Danh sách|
| CFN001A_12 | Dải có lỗ dữ liệu — cột hiển thị — |
| CFN001A_13 | Tải |
| CFN001A_14 | Thử lại |
| CFN001A_15 | Đóng |
| CFN001A_16 | Đang tải... |
| CFN001A_17 | Không có dữ liệu |
| CFN001A_18 | Đã xảy ra lỗi |

**§13 total: 18 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. Empty / Error / Stale

| State      | Copy VN                                |
|------------|----------------------------------------|
| Thiếu BCTC | *"Chưa đủ BCTC — [Nguồn dữ liệu]"*     |
| Dải lỗ kỳ  | *"Dải có lỗ dữ liệu — cột hiển thị —"* |

## 11. UAT tối thiểu

| ID           | Given        | When     | Then                     |
|--------------|--------------|----------|--------------------------|
| UAT-CFO01-01 | 8Q CERT ROE  | RANGE    | Bảng 8 cột + line 8 điểm |
| UAT-CFO01-02 | Thiếu 1 quý  | Hiển thị | Cột `—`                  |
| UAT-CFO01-03 | COMPARE 2 kỳ | Chọn     | Waterfall ΔROE           |
| UAT-CFO01-04 | ? ROE        | Explain  | Panel #30 + lineage      |
| UAT-CFO01-05 | Tab ROIC     | RANGE    | `#234` + `#233` cùng dải |

## 12. Cần bổ sung? (review)

| # | Thiếu                               | Mức | Đề xuất             |
|---|-------------------------------------|:---:|---------------------|
| 1 | NOPAT / Invested Capital field DATA | P1  | Mapping SET-DATA-02 |
| 2 | EVA `#141` đầy đủ                   | P1  | formulas-map §8     |

**Đã chốt tận dụng:** tab ROIC/Kinh tế (`#234`/`#233`). G1 PERIOD-BAR Done.

## 13. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)
- DATA: [MAIN-DATA-02.md](../MAIN-DATA-02/)
