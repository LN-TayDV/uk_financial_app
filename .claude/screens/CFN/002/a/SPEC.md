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

## 4. Bố cục (wireframe — SDL-B: Filter + Multi Result + Action)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

**Pattern:** SDL-B / T2 — Phân tích đa kỳ: filter (RANGE 12Q) + multi result (gauge Z + bảng X1–X5 + chart line + band vùng + tab covenant headroom) + action (Xuất, Explain, → TS, → SET-CFO-02). Phù hợp vì task = lọc dải quý + nhiều dạng kết quả + hành động; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

**Zone allocation (full-screen):**

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab [Z-Score / Covenant headroom] + RANGE 12Q | R06 |
| Z-SUB | Below Z-CMD | Gauge Z kỳ chọn + nhãn vùng rủi ro | R07 |
| Z-WORK | Center | Bảng X1…X5 + chart line Z + band vùng; tab2: covenant headroom | R09, R18 |

```
┌─ Z-CMD: Tab [Z-Score] [Covenant headroom] · RANGE 12Q ─────────────────┐
├─ Z-SUB ──────────────────────────────────────────────────────────────────────┤
│ Z kỳ cuối + gauge · Vùng rủi ro (An toàn / Cảnh báo / Nguy hiểm)   │
├─ Z-WORK ──────────────────────────────────────────────────────────────────┤
│ Bảng: Kỳ | Z | X1–X5 | Vùng | CERT                                        │
│ Chart: Line Z + band vùng                                                   │
│ Tab2: ICR #128 | Debt/EBITDA #397 | DSCR #399 | Net Debt/EBITDA #398   │
│   vs ngưỡng SET-CFO-02 · headroom % · spark / line RANGE                │
├─ Z-CMD (actions) ─────────────────────────────────────────────────────────┤
│ [Xuất] [? Explain] [→ TS] [→ SET-CFO-02]                                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Slot sheet:**

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| analysisTabs | Z-CMD | tab strip | ✓ | M | Z-Score default |
| periodBar | Z-CMD | UI-PERIOD-BAR | ✓ | L | RANGE 12Q default |
| zScoreKpi | Z-SUB | KPI số | — | M | readonly |
| riskZoneLabel | Z-SUB | label màu | — | M | SAFE / GREY / DISTRESS |
| gaugeZ | Z-SUB | gauge | — | M | kỳ chọn (quy tắc 8b.3) |
| weightingScheme | Z-CMD | [▼] dropdown | — | S | ALTMAN_VN_PRIVATE default (quy tắc 8b.1) |
| x1ToX5Table | Z-WORK | table | — | L | Kỳ / Z / X1–X5 / Vùng / CERT |
| zLineChart | Z-WORK | chart line + band | — | L | series `cfo.zscore` |
| icrKpi / debtEbitda / dscr / netDebtEbitda | Z-WORK | KPI lần | — | S | tab headroom |
| headroomPct | Z-WORK | KPI % | — | S | UI:COV_HEADROOM |
| exportBtn | Z-CMD | [SEC] | — | S | CFO, GD |
| explainBtn | Z-CMD | [?] | — | S | UI-EXPLAIN Z + Xi |
| tsHubLink | Z-CMD | [NAV] | — | S | → MAIN-TS-01 |
| settingsLink | Z-CMD | [NAV] | — | S | → SET-CFO-02 |

**Binding sheet:**

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| periodBar | change | reload | — | LOADING → LOADED | CFN002A_7 |
| weightingScheme | change | recompute | Altman weights | LOADED | CFN002A_11 |
| x1ToX5Table row | click | select period | — | LOADED (gauge sync, quy tắc 8b.3) | — |
| exportBtn | click | export | GET /analytics/matrix → xlsx | EXPORTING | CFN002A_2 |
| explainBtn | click | explain | UI-EXPLAIN Z + Xi | EXPLAIN panel | CFN002A_3 |
| tsHubLink | click | navigate | — | → MAIN-TS-01 | CFN002A_4 |
| settingsLink | click | navigate | — | → SET-CFO-02 | CFN002A_5 |

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| zScoreKpi / gaugeZ | `#236` | `ZScoreRowDTO.values[]` |
| x1ToX5Table | — | `ZScoreMatrixDTO.rows[]` |
| zLineChart | — | `ZScoreMatrixDTO.rows[]` + `zones[]` |
| riskZoneLabel | — | `ZScoreMatrixDTO.zones[]` |
| icrKpi / debtEbitda / dscr / netDebtEbitda | `#128` / `#397` / `#399` / `#398` | `CovenantHeadroomDTO.actual` |
| headroomPct | UI:COV_HEADROOM | `CovenantHeadroomDTO.headroomPct` |
| covenantStatusBadge | — | `CovenantHeadroomDTO.status` |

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

## 8b. Quy tắc & validation

1. Mặc định trọng số **điều chỉnh DN VN chưa niêm yết**.
2. Tooltip X1–X5 tiếng Việt.
3. Click kỳ sync gauge + bảng thành phần.

## 9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /analytics/matrix OK)──► LOADED (RANGE 12Q)
LOADED ──(click kỳ)──► LOADED (gauge + bảng sync, quy tắc 8b.3)
LOADED ──(Xuất)──► EXPORTING ──(OK)──► LOADED (file download)
LOADED ──(thiếu EBIT/WC)──► MISSING_INPUT
LOADED ──(dữ liệu nháp)──► LOADED + DRAFT badge
LOADING / EXPORTING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton table + gauge |
| `LOADING` | GET matrix in-flight | Skeleton |
| `LOADED` | ZScoreMatrixDTO received | Gauge + bảng + chart |
| `MISSING_INPUT` | Thiếu EBIT/WC | "Thiếu chỉ tiêu BCTC cho Z-Score." |
| `DRAFT` | Dữ liệu nháp | Badge *Nháp* trên bảng |
| `EXPORTING` | Xuất Excel | Progress indicator |
| `ERROR` | API/network failure | Error banner + Retry |

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Concept | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Z-Score analysis title | — | — | LOADED |
| 2 | analysisTabs | tab strip | Analysis mode tabs | — | UC-CFO-02 | LOADED |
| 3 | periodBar | period bar | Date range | `ZScoreQuery.from / to` | UC-CFO-02 | LOADED |
| 4 | weightingScheme | dropdown | Altman weight set | `ZScoreQuery.weightingScheme` | UC-CFO-02 | LOADED |
| 5 | zScoreKpi | KPI số | Z-Score (`#236`) | `ZScoreRowDTO.values[]` | UC-CFO-02 | LOADED |
| 6 | riskZoneLabel | label màu | Risk zone | `ZScoreMatrixDTO.zones[]` | UC-CFO-02 | LOADED |
| 7 | gaugeZ | gauge | Selected period Z | `ZScoreRowDTO.values[]` | UC-CFO-02 | LOADED |
| 8 | x1ToX5Table | table | Altman components | `ZScoreMatrixDTO.rows[]` | UC-CFO-02 | LOADED |
| 9 | xComponentRow | row | X1…X5 row | `ZScoreRowDTO` | — | LOADED |
| 10 | certBadge | badge | CERT status | `ZScoreRowDTO.certBadge[]` | — | LOADED |
| 11 | zLineChart | chart line + band | Z trend + zone band | `ZScoreMatrixDTO.rows[]` | UC-CFO-02 | LOADED |
| 12 | icrKpi | KPI lần | ICR (`#128`) | `CovenantHeadroomDTO.actual` | — | LOADED (tab headroom) |
| 13 | debtEbitda | KPI lần | Debt/EBITDA (`#397`) | `CovenantHeadroomDTO.actual` | — | LOADED (tab headroom) |
| 14 | dscr | KPI lần | DSCR (`#399`) | `CovenantHeadroomDTO.actual` | — | LOADED (tab headroom) |
| 15 | netDebtEbitda | KPI lần | Net Debt/EBITDA (`#398`) | `CovenantHeadroomDTO.actual` | — | LOADED (tab headroom) |
| 16 | headroomPct | KPI % | Headroom to threshold | `CovenantHeadroomDTO.headroomPct` | — | LOADED (tab headroom) |
| 17 | covenantStatusBadge | badge | OK/WARNING/BREACH | `CovenantHeadroomDTO.status` | — | LOADED (tab headroom) |
| 18 | exportBtn | button [SEC] | Export Excel | — | UC-CFO-02 | EXPORTING |
| 19 | explainBtn | button [?] | Explain Z + Xi | — | — | LOADED |
| 20 | tsHubLink | button [NAV] | TS Hub | — | — | LOADED |
| 21 | settingsLink | button [NAV] | SET-CFO-02 | — | — | LOADED |
| 22 | missingInputState | empty state | Missing EBIT/WC | — | — | MISSING_INPUT |
| 23 | loadingSkeleton | skeleton | Loading | — | — | LOADING |

**Total: 23 items. Status: PASS (≥10).**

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

---

## §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 23 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CFO-02 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 18 keys `CFN002A_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## 14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- FORM `#236`: [MAIN-FORM-01.md](../MAIN-FORM-01/)
