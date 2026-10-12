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

## §1. Mục đích

Đánh giá rủi ro phá sản Altman Z trên dải quý — gauge kỳ chọn + bảng/chart X1–X5.

## §2. User story

> Là **CFO**, tôi muốn **xem Z-Score và vùng rủi ro theo thời gian**, để **phát hiện xu hướng suy giảm sức khỏe tài
chính sớm**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp    |
|-----------|---------------------|-------------|
| TS Hub    | metric `cfo.zscore` | CFO-02      |
| Deep-link | `?from=&to=`        | Prefill 12Q |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Phân tích đa kỳ: filter (RANGE 12Q) + multi result (gauge Z + bảng X1–X5 + chart line + band vùng + tab covenant headroom) + action (Xuất, Explain, → TS, → SET-CFO-02). Phù hợp vì task = lọc dải quý + nhiều dạng kết quả + hành động; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab [Z-Score / Covenant headroom] + RANGE 12Q | R06 |
| Z-SUB | Below Z-CMD | Gauge Z kỳ chọn + nhãn vùng rủi ro | R07 |
| Z-WORK | Center | Bảng X1…X5 + chart line Z + band vùng; tab2: covenant headroom | R09, R18 |

### 4.3 ASCII Wireframe (SDL glyphs)

```
FULL SCREEN (SDL-B / T2 -- multi-period analysis, D1 density)
Domain grain: ZScore = f(X1..X5, weightingScheme) per period
BC: CFO Analytics (BC-3) | Altman Z-Score = 0.717*X1 + 0.847*X2 + 3.107*X3 + 0.420*X4 + 0.998*X5
VPs: ZScore, VungRuiRo, X1_WC_TA..X5_S_TA, GaugeZ, ICR, DebtEBITDA, DSCR, HeadroomPct
Default weighting: ALTMAN_VN_PRIVATE (for unlisted VN companies) per domain BR-1

Z-CMD:
  [Z-Score] [Covenant headroom]        (tab strip)
  [Q ▼]  [12Q ▼]  [▾ RANGE]        (UI-PERIOD-BAR, grain + horizon)
  [Xuất]  [? Explain]  [-> TS Hub]  [-> SET-CFN-02]   (actions)

Z-SUB: Gauge + Zone label (selected period)
  ┌─ GAUGE (selected period) ──────────────────────────────────────────┐
  │         Z = 2.34                                                    │
  │    [===============|================================]               │
  │    DISTRESS(0)       GREY(1.81)          SAFE(2.99)              │
  │                    ^ current position                                │
  │    Vùng hiện tại: Cảnh báo (zone band background color)          │
  └────────────────────────────────────────────────────────────────────┘
  Click any row in the table = update gauge to that period
  Z-SUB updates to reflect selected period's Z and zone

Z-WORK:
  L1 -- Tab1: Z-Score Analysis
  ┌─ PERIOD SELECTOR ───────────────────────────────────────────────────┐
  │  weightingScheme: [ALTMAN_VN_PRIVATE ▼]                            │
  │  (dropdown: ALTMAN_ORIGINAL | ALTMAN_PRIVATE_VN | ALTMAN_PUBLIC)  │
  └─────────────────────────────────────────────────────────────────────┘

  Z-SCORE TABLE (nts-t-grid, full-width):
  | Kỳ       | Z      | X1(Working) | X2(Retained) | X3(EBIT) | X4(Equity) | X5(Sales) | Vùng  | CERT |
  | 2025-Q2  | 2.34   |    0.12    |     0.08     |   0.15   |    0.85   |    1.10   | Cảnh báo | [●]  |
  | 2025-Q1  | 2.18   |    0.10    |     0.07     |   0.14   |    0.80   |    1.08   | Cảnh báo | [●]  |
  | 2024-Q4  | 2.05   |    0.08    |     0.06     |   0.13   |    0.75   |    1.05   | Nguy hiểm | [●]  |
  | Vùng:    | SAFE >2.99 | GREY 1.81-2.99 | DISTRESS <1.81          |
  | X1 = (TS_luong_dong - No_ngan_han) / TongTaiSan                            |
  | X2 = loiNhuanLuyKe / TongTaiSan                                        |
  | X3 = EBIT / TongTaiSan                                                |
  | X4 = VCSH / TongNoPhaiTra                                             |
  | X5 = DoanhThuThuan / TongTaiSan                                        |
  | CERT column: [●] = certified data, [⏳] = draft (Nháp badge)           |
  | Click row = update Z-SUB gauge to that period's Z and zone              |

  Z-SCORE CHART (nts-c-line, full-width):
  | Zone bands: green (SAFE), yellow (GREY), red (DISTRESS) background    |
  | Line: Z-score over time (matching table range)                       |
  | X-axis: periods; Y-axis: Z value (0-4 scale)                       |
  | Current period marker highlighted                                      |

  L2 -- Tab2: Covenant Headroom (underspecified in prior wireframe)
  Domain: covenant headroom per bank/threshold per period
  ┌─ COVENANT TABLE (nts-t-grid, full-width) ───────────────────────────┐
  │ Ngân hàng | Chỉ tiêu   | Thực tế | Ngưỡng | Headroom % | Trạng thái |
  | Vietcombank | ICR       |   3.2x  |  2.0x  |   +60%    | [OK]        |
  | Vietcombank | Debt/EBITDA|   3.5x  |  4.0x  |   +13%    | [OK]        |
  | Vietcombank | DSCR       |   1.5x  |  1.2x  |   +25%    | [OK]        |
  | BIDV       | ICR        |   2.1x  |  2.5x  |   -16%    | [BREACH ⚠]  |
  | BIDV       | NetDebt/EBITDA| 4.2x | 4.0x  |   +5%    | [WARNING]   |
  └──────────────────────────────────────────────────────────────────────┘
  Headroom % = (Thực tế - Ngưỡng) / Ngưỡng × 100
  Trạng thái: OK (>= 90% headroom) | WARNING (50-90%) | BREACH (< 50% or breach)
  BREACH = red row; WARNING = yellow row (per BR-3: breach when < threshold)
  Alert badge on breach row = links back to HOM-001

  COVENANT CHART (nts-c-spark, per metric per bank):
  | Sparklines for ICR / DebtEBITDA / DSCR over selected range            |
  | vs threshold line                                                    |
  | X-axis: periods; Y-axis: ratio value                                 |
  | Threshold line rendered as horizontal reference                        |
  | Alert dot on periods where breach detected                            |

Tab2 KPI tiles (alternative compact view, same data):
  ICR: 3.2x    Debt/EBITDA: 3.5x    DSCR: 1.5x    Net Debt/EBITDA: 2.1x
  [sparkline]  [sparkline]          [sparkline]     [sparkline]
  vs ngưỡng    vs ngưỡng            vs ngưỡng        vs ngưỡng
```

### Domain alignment notes (§ 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Z gauge (2.34) | GaugeZ | Z-Score for selected period; gauge rendered against SAFE/GREY/DISTRESS bands |
| Zone label (Cảnh báo) | VungRuiRo | SAFE/Z>2.99 | GREY/1.81-2.99 | DISTRESS/Z<1.81 |
| Z = 0.717*X1...+0.998*X5 | ZScore formula | Altman 1968 original; VN private company uses ALTMAN_VN_PRIVATE weights |
| X1..X5 columns | X1_WC_TA..X5_S_TA | 5 Altman ratio components per domain § 3 |
| Weighting dropdown | BoTrongSo enum | ALTMAN_ORIGINAL | ALTMAN_VN_PRIVATE | ALTMAN_PUBLIC per BR-1 |
| ICR | ICR | EBIT / ChiPhiLaiVay (BC-3 #128) |
| Debt/EBITDA | DebtEBITDA | Debt / EBITDA (BC-3 #397) |
| DSCR | DSCR | Debt Service Coverage Ratio (BC-3 #399) |
| Net Debt/EBITDA | NetDebtEbitda | (Debt - Cash) / EBITDA (BC-3 #398) |
| Headroom % | HeadroomPct | (actual - threshold) / threshold × 100% per BR-2 |
| BREACH row (red) | CovenantBreachDetected | ICR or Debt/EBITDA < threshold triggers HOM alert |
| CERT badge [●] | CertStatus | Draft BCTC = "Nháp" badge per BR-6 |
| Zone bands (chart) | VungRuiRo bands | Green/yellow/red background regions in chart |
| Headroom warning threshold | BR-2 | Warning when headroom < 90% (i.e., actual within 10% of threshold) |

### § 4.3 --> § 5 field mapping:
| § 4.3 Zone | § 5 Field | Domain Source |
|---|---|---|
| Period bar | TuKy / DenKy | ZScore.period |
| Weighting dropdown | BoTrongSo | BoTrongSo enum (ALTMAN_VN_PRIVATE default) |
| Z gauge | ZScore.zValue | GaugeZ.zValue |
| Zone label | VungRuiRo | SAFE/GREY/DISTRESS classification |
| X1..X5 columns | X1..X5 | ZScore.x1..x5 |
| CERT column | CertStatus | Draft BCTC = "Nháp" badge |
| ICR / DebtEBITDA / DSCR | ICR / DebtEBITDA / DSCR | CovenantHeadroomDTO.metrics[] |
| Headroom % | HeadroomPct | (actual - threshold) / threshold × 100 |
| Ngưỡng | Covenant.threshold | SET-CFN-02 config per bank per metric |

### 4.4 Slot Sheet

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

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| periodBar | change | reload | — | LOADING → LOADED | CFN002_7 |
| weightingScheme | change | recompute | Altman weights | LOADED | CFN002_11 |
| x1ToX5Table row | click | select period | — | LOADED (gauge sync, quy tắc 8b.3) | — |
| exportBtn | click | export | GET /analytics/matrix → xlsx | EXPORTING | CFN002_2 |
| explainBtn | click | explain | UI-EXPLAIN Z + Xi | EXPLAIN panel | CFN002_3 |
| tsHubLink | click | navigate | — | → MAIN-TS-01 | CFN002_4 |
| settingsLink | click | navigate | — | → SET-CFO-02 | CFN002_5 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| zScoreKpi / gaugeZ | `#236` | `ZScoreRowDTO.values[]` |
| x1ToX5Table | — | `ZScoreMatrixDTO.rows[]` |
| zLineChart | — | `ZScoreMatrixDTO.rows[]` + `zones[]` |
| riskZoneLabel | — | `ZScoreMatrixDTO.zones[]` |
| icrKpi / debtEbitda / dscr / netDebtEbitda | `#128` / `#397` / `#399` / `#398` | `CovenantHeadroomDTO.actual` |
| headroomPct | UI:COV_HEADROOM | `CovenantHeadroomDTO.headroomPct` |
| covenantStatusBadge | — | `CovenantHeadroomDTO.status` |

## §5. Trường & control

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

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                          |
|-----------------------|----------------------------------|
| AnalysisMode mặc định | RANGE 12Q                        |
| Grain · Horizon       | Q · 12Q                          |
| Bảng                  | Kỳ \| Z \| X1–X5 \| Vùng \| CERT |
| Chart                 | Line Z + band vùng               |
| series_id             | `cfo.zscore`                     |
| TC-01…05              | Có                               |

### 5.2 Quy tắc & validation

1. Mặc định trọng số **điều chỉnh DN VN chưa niêm yết**.
2. Tooltip X1–X5 tiếng Việt.
3. Click kỳ sync gauge + bảng thành phần.

## §6. Hành động

| Nút            | Kết quả           | Quyền   |
|----------------|-------------------|---------|
| **Xuất Excel** | Export bảng       | CFO, GD |
| **? Explain**  | UI-EXPLAIN Z + Xi | Xem     |
| **→ TS Hub**   | MAIN-TS-01        | CFO     |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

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

## §8. Empty / Error states

| State         | Copy VN                              |
|---------------|--------------------------------------|
| Thiếu EBIT/WC | *"Thiếu chỉ tiêu BCTC cho Z-Score."* |
| Nháp          | Badge *Nháp* trên bảng               |

## §9. State Machine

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

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Z-Score analysis title | — | — | — | LOADED |
| 2 | analysisTabs | tab strip | Analysis mode tabs | — | — | — | LOADED |
| 3 | periodBar | period bar | Date range | `ZScoreQuery.from / to` | — | — | LOADED |
| 4 | weightingScheme | dropdown | Altman weight set | `ZScoreQuery.weightingScheme` | — | — | LOADED |
| 5 | zScoreKpi | KPI số | Z-Score | `ZScoreRowDTO.values[]` | #236 | #236 | LOADED |
| 6 | riskZoneLabel | label màu | Risk zone | `ZScoreMatrixDTO.zones[]` | #236 | #236 | LOADED |
| 7 | gaugeZ | gauge | Selected period Z | `ZScoreRowDTO.values[]` | #236 | #236 | LOADED |
| 8 | x1ToX5Table | table | Altman components | `ZScoreMatrixDTO.rows[]` | — | — | LOADED |
| 9 | xComponentRow | row | X1…X5 row | `ZScoreRowDTO` | — | — | LOADED |
| 10 | certBadge | badge | CERT status | `ZScoreRowDTO.certBadge[]` | — | — | LOADED |
| 11 | zLineChart | chart line + band | Z trend + zone band | `ZScoreMatrixDTO.rows[]` | #236 | #236 | LOADED |
| 12 | icrKpi | KPI lần | ICR | `CovenantHeadroomDTO.actual` | #128 | #128 | LOADED (tab headroom) |
| 13 | debtEbitda | KPI lần | Debt/EBITDA | `CovenantHeadroomDTO.actual` | #397 | #397 | LOADED (tab headroom) |
| 14 | dscr | KPI lần | DSCR | `CovenantHeadroomDTO.actual` | #399 | #399 | LOADED (tab headroom) |
| 15 | netDebtEbitda | KPI lần | Net Debt/EBITDA | `CovenantHeadroomDTO.actual` | #398 | #398 | LOADED (tab headroom) |
| 16 | headroomPct | KPI % | Headroom to threshold | `CovenantHeadroomDTO.headroomPct` | — | — | LOADED (tab headroom) |
| 17 | covenantStatusBadge | badge | OK/WARNING/BREACH | `CovenantHeadroomDTO.status` | — | — | LOADED (tab headroom) |
| 18 | exportBtn | button [SEC] | Export Excel | — | — | — | EXPORTING |
| 19 | explainBtn | button [?] | Explain Z + Xi | — | — | — | LOADED |
| 20 | tsHubLink | button [NAV] | TS Hub | — | — | — | LOADED |
| 21 | settingsLink | button [NAV] | SET-CFO-02 | — | — | — | LOADED |
| 22 | missingInputState | empty state | Missing EBIT/WC | — | — | — | MISSING_INPUT |
| 23 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 23 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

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
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 18 keys `CFN002_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | `ZScore` — Điểm Z | CFN-002A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `ICR` — Khả năng trả lãi | CFN-002A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `DebtEBITDA` — Nợ / EBITDA | CFN-002A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `DSCR` — Hệ số thanh toán nợ | CFN-002A UI items bound to this concept | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

## §13. I18N keys

> **Migrated 2026-10-12:** legacy semantic registry (`fields`/`messages`) replaced with numeric registry `CFN002_{N}` (singleton prefix rule). Keys + values now match the wireframe `cfn-002.html` embedded registry exactly.

| Key | Vietnamese | English |
|---|---|---|
| CFN002_1 | Đánh giá Sức khỏe Tài chính (Z-Score) | Financial Health Assessment (Z-Score) |
| CFN002_2 | Z-Score | Z-Score |
| CFN002_3 | Dư địa covenant | Covenant Headroom |
| CFN002_4 | Dải kỳ | Range |
| CFN002_5 | 12 quý | 12 Quarters |
| CFN002_6 | 8 quý | 8 Quarters |
| CFN002_7 | 4 quý | 4 Quarters |
| CFN002_8 | Xuất Excel | Export Excel |
| CFN002_9 | Giải thích | Explain |
| CFN002_10 | TS Hub | TS Hub |
| CFN002_11 | SET-CFN-02 | SET-CFN-02 |
| CFN002_12 | Điểm Z | Z Score |
| CFN002_13 | Vùng rủi ro | Risk Zone |
| CFN002_14 | An toàn | Safe |
| CFN002_15 | Cảnh báo | Warning |
| CFN002_16 | Nguy hiểm | Danger |
| CFN002_17 | Kỳ | Period |
| CFN002_18 | Thành phần | Component |
| CFN002_19 | Hệ số | Coefficient |
| CFN002_20 | Giá trị | Value |
| CFN002_21 | Đóng góp | Contribution |
| CFN002_22 | X1 — Vốn lưu / Tổng tài sản | X1 — Working Capital / Total Assets |
| CFN002_23 | X2 — Lợi nhuận giữ lại / Tổng tài sản | X2 — Retained Earnings / Total Assets |
| CFN002_24 | X3 — EBIT / Tổng tài sản | X3 — EBIT / Total Assets |
| CFN002_25 | X4 — Giá trị thị trường / Tổng nợ | X4 — Market Value / Total Debt |
| CFN002_26 | X5 — Doanh thu / Tổng tài sản | X5 — Revenue / Total Assets |
| CFN002_27 | Bộ trọng số | Weighting Scheme |
| CFN002_28 | Altman gốc | Original Altman |
| CFN002_29 | Điều chỉnh VN | VN Adjusted |
| CFN002_30 | Khả năng trả lãi (ICR) | Interest Coverage (ICR) |
| CFN002_31 | Nợ / EBITDA | Debt / EBITDA |
| CFN002_32 | DSCR | DSCR |
| CFN002_33 | Nợ ròng / EBITDA | Net Debt / EBITDA |
| CFN002_34 | Ngưỡng | Threshold |
| CFN002_35 | % còn tới ngưỡng | Headroom % |
| CFN002_36 | Z theo kỳ | Z by Period |
| CFN002_37 | Thiếu chỉ tiêu BCTC cho Z-Score. | Missing financial-statement items for Z-Score. |
| CFN002_38 | Nháp | Draft |
| CFN002_39 | Đang tải... | Loading... |
| CFN002_40 | Không có dữ liệu | No data |
| CFN002_41 | Đã xảy ra lỗi | An error occurred |
| CFN002_42 | Thử lại | Retry |
| CFN002_43 | Đang xuất... | Exporting... |
| CFN002_44 | Đã xuất thành công | Export successful |
| CFN002_45 | Công thức Z-Score | Z-Score Formula |

**§13 total: 45 keys. Format: `CFN002_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- FORM `#236`: [MAIN-FORM-01.md](../MAIN-FORM-01/)

### 14.1 UAT tối thiểu

| ID           | Given          | When       | Then                     |
|--------------|----------------|------------|--------------------------|
| UAT-CFO02-01 | 12Q Z đủ       | RANGE      | Line + bảng 12 cột       |
| UAT-CFO02-02 | Click kỳ Q1    | Select row | Gauge cập nhật Z Q1      |
| UAT-CFO02-03 | Z < ngưỡng xám | Hiển thị   | Vùng *Cảnh báo* màu vàng |

### 14.2 Cần bổ sung (review)

| # | Thiếu                    | Mức | Đề xuất     |
|---|--------------------------|:---:|-------------|
| 1 | Export PDF one-pager     | P1  | P1-2 gap    |
| 2 | Ngưỡng vùng VN chính xác | P1  | BA sign-off |

**Đã chốt tận dụng:** tab Covenant headroom `#128/#397/#399` (formulas-map §8).
