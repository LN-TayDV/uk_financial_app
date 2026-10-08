# CFN-002 — Đánh giá Sức khỏe Tài chính (Z-Score)

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Main                                                             |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Z-Score                                          |
| **Persona chính** | CFO, GD, KTT                                                     |
| **Priority MVP**  | P0                                                               |
| **Độ chín**       | B                                                                |

---

## 1. Mục đích (1–2 câu)

Đánh giá rủi ro phá sản Altman Z trên dải quý — gauge kỳ chọn + bảng/chart X1–X5.

## 2. User story

> Là **CFO**, tôi muốn **xem Z-Score và vùng rủi ro theo thời gian**, để **phát hiện xu hướng suy giảm sức khỏe tài
chính sớm**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp    |
|-----------|---------------------|-------------|
| TS Hub    | metric `cfo.zscore` | CFO-02      |
| Deep-link | `?from=&to=`        | Prefill 12Q |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tab: [Z-Score] [Covenant headroom]  · RANGE 12Q ────────────────────────────────┐
│ Z kỳ cuối + gauge · Bảng X1…X5                                                   │
├─ Tab2: ICR #128 | Debt/EBITDA #397 | DSCR #399 | Net Debt/EBITDA #398 (opt)      │
│   vs ngưỡng SET-CFO-02 · headroom % · spark / line RANGE                         │
└─ [Xuất] [? Explain] [→ TS] [→ SET-CFO-02] ───────────────────────────────────────┘
```

## 5. Trường & control

| Mã                      | Nhãn VN           | Kiểu      | BB | Nguồn / Ghi chú                |
|-------------------------|-------------------|-----------|:--:|--------------------------------|
| `TuKy` / `DenKy`        | Dải               | Period    | ✓  | Mặc định 12Q                   |
| `ZScore`                | Điểm Z            | Số        |    | `#236`                         |
| `VungRuiRo`             | Vùng rủi ro       | Label màu |    | An toàn / Cảnh báo / Nguy hiểm |
| `X1_WC_TA` … `X5_DT_TA` | Thành phần Altman | Số        |    | Tooltip VN                     |
| `BoTrongSo`             | Bộ trọng số       | Dropdown  |    | Altman gốc / Điều chỉnh VN     |
| `GaugeZ`                | Đồng hồ Z         | Gauge     |    | Kỳ chọn                        |
| `ICR`                   | Khả năng trả lãi  | Lần       |    | `#128` · tab headroom          |
| `DebtEBITDA`            | Nợ / EBITDA       | Lần       |    | `#397`                         |
| `DSCR`                  | DSCR              | Lần       |    | `#399`                         |
| `HeadroomPct`           | % còn tới ngưỡng  | %         |    | UI:COV_HEADROOM                |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                          |
|-----------------------|----------------------------------|
| AnalysisMode mặc định | RANGE 12Q                        |
| Grain · Horizon       | Q · 12Q                          |
| Bảng                  | Kỳ \| Z \| X1–X5 \| Vùng \| CERT |
| Chart                 | Line Z + band vùng               |
| series_id             | `cfo.zscore`                     |
| TC-01…05              | Có                               |

## 7. API / DTO

| Method | Resource                                    | DTO                              |
|--------|---------------------------------------------|----------------------------------|
| GET    | `/analytics/matrix?metrics=ZScore,X1,...`   | `ZScoreQuery` → `ZScoreMatrixDTO` |
| GET    | `/explain?kpiCode=ZScore&periodId=`         | `ExplainQuery` → `ExplainDTO`     |
| GET    | `/analytics/covenant/headroom?periodId=`    | `HeadroomQuery` → `CovenantHeadroomDTO` |

### 7.1 Request DTO

```typescript
interface ZScoreQuery {
    metrics: string[];
    grain: 'Q' | 'M' | 'Y';
    from: string;
    to: string;
    weightingScheme: 'ALTMAN_ORIGINAL' | 'ALTMAN_VN_PRIVATE';
}

interface ExplainQuery {
    kpiCode: string;
    periodId: string;
}

interface HeadroomQuery {
    periodId: string;
    organizationId?: string;
}
```

### 7.2 Result DTO

```typescript
interface ZScoreMatrixDTO {
    periods: string[];
    rows: ZScoreRowDTO[];
    zones: VungRuiRo[][];
}

interface ZScoreRowDTO {
    metric: string;
    label: string;
    values: (number | null)[];
    unit: 'Diem' | 'Lan';
    certBadge: boolean[];
}

interface CovenantHeadroomDTO {
    covenantId: string;
    tenNganHangVay: string;
    metricName: string;
    actual: number | null;
    threshold: number;
    headroomPct: number | null;
    status: 'OK' | 'WARNING' | 'BREACH';
}

interface ExplainDTO {
    kpiCode: string;
    formula: string;
    lineage: string[];
    tooltipText: string;
}
```

### 7.3 Command DTO

```typescript
interface RunZScoreAnalysisCommand {
    from: string;
    to: string;
    grain: 'Q' | 'M' | 'Y';
    weightingScheme: 'ALTMAN_ORIGINAL' | 'ALTMAN_VN_PRIVATE';
}

interface SelectGaugePeriodCommand {
    periodId: string;
}
```

### 7.4 Enums

| Enum             | Values                                                                 |
|------------------|------------------------------------------------------------------------|
| `VungRuiRo`     | `SAFE` (An toàn, Z>2.99), `GREY` (Cảnh báo, 1.81≤Z≤2.99), `DISTRESS` (Nguy hiểm, Z<1.81) |
| `BoTrongSo`      | `ALTMAN_ORIGINAL` [1.2,1.4,3.3,0.6,1.0], `ALTMAN_VN_PRIVATE` [0.717,0.847,3.107,0.420,0.998] |
| `CovenantStatus` | `OK` (Tốt), `WARNING` (Cảnh báo), `BREACH` (Vi phạm)                |

## 8. Hành động

| Nút            | Kết quả           | Quyền   |
|----------------|-------------------|---------|
| **Xuất Excel** | Export bảng       | CFO, GD |
| **? Explain**  | UI-EXPLAIN Z + Xi | Xem     |
| **→ TS Hub**   | MAIN-TS-01        | CFO     |

## 8. Quy tắc & validation

1. Mặc định trọng số **điều chỉnh DN VN chưa niêm yết**.
2. Tooltip X1–X5 tiếng Việt.
3. Click kỳ sync gauge + bảng thành phần.

## 9. API / dữ liệu

| Method | Resource                                  |
|--------|-------------------------------------------|
| GET    | `/analytics/matrix?metrics=ZScore,X1,...` |
| GET    | `/explain?kpiCode=ZScore&periodId=`       |

## §13 I18N Keys

| Key | Label |
|---|---|
|CFN002A_1|Dư địa covenant|
| CFN002A_2 | Xuất |
|CFN002A_3|Giải thích|
| CFN002A_4 | Trung tâm phân tích |
| CFN002A_5 | Cài đặt WACC |
| CFN002A_6 | Giá trị |
|CFN002A_7|Độ mịn · Dải kỳ|
| CFN002A_8 | Bảng |
|CFN002A_9|Biểu đồ|
| CFN002A_10 | Có |
|CFN002A_11|Phương pháp|
|CFN002A_12|Danh sách|
| CFN002A_13 | Tải |
| CFN002A_14 | Thử lại |
| CFN002A_15 | Đóng |
| CFN002A_16 | Đang tải... |
| CFN002A_17 | Không có dữ liệu |
| CFN002A_18 | Đã xảy ra lỗi |

**§13 total: 18 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. Empty / Error / Stale

| State         | Copy VN                              |
|---------------|--------------------------------------|
| Thiếu EBIT/WC | *"Thiếu chỉ tiêu BCTC cho Z-Score."* |
| Nháp          | Badge *Nháp* trên bảng               |

## 11. UAT tối thiểu

| ID           | Given          | When       | Then                     |
|--------------|----------------|------------|--------------------------|
| UAT-CFO02-01 | 12Q Z đủ       | RANGE      | Line + bảng 12 cột       |
| UAT-CFO02-02 | Click kỳ Q1    | Select row | Gauge cập nhật Z Q1      |
| UAT-CFO02-03 | Z < ngưỡng xám | Hiển thị   | Vùng *Cảnh báo* màu vàng |

## 12. Cần bổ sung? (review)

| # | Thiếu                    | Mức | Đề xuất     |
|---|--------------------------|:---:|-------------|
| 1 | Export PDF one-pager     | P1  | P1-2 gap    |
| 2 | Ngưỡng vùng VN chính xác | P1  | BA sign-off |

**Đã chốt tận dụng:** tab Covenant headroom `#128/#397/#399` (formulas-map §8).

## 13. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- FORM `#236`: [MAIN-FORM-01.md](../MAIN-FORM-01/)
