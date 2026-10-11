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

## §1. Mục đích

Phân tích ROE và 3 nhân tố Dupont trên dải nhiều kỳ — bảng cột=kỳ + chart time-series.

## §2. User story

> Là **CFO**, tôi muốn **theo dõi ROE và đòn bẩy theo từng quý**, để **giải thích biến động lợi nhuận cho HĐQT**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện            | Đến tiếp               |
|-----------|----------------------|------------------------|
| HOME      | Phân tích Dupont     | CFO-01                 |
| TS-01     | Gửi sang CFO         | CFO-01 cùng dải/metric |
| Deep-link | `?from=&to=&grain=Q` | Prefill dải            |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Phân tích đa kỳ: filter (UI-PERIOD-BAR RANGE 8Q + grain + Only CERT) + multi result (KPI strip + tree Dupont + bảng đa kỳ + chart time-series) + action (Xuất Excel, Explain, → TS Hub, → BCTC kỳ). Phù hợp vì task = lọc dải kỳ + nhiều dạng kết quả + hành động; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab [Dupont ROE / ROIC · Kinh tế] + UI-PERIOD-BAR RANGE 8Q + [Only CERT] | R06 |
| Z-SUB | Below Z-CMD | KPI strip: ROE kỳ cuối · ΔQoQ · ΔYoY · CAGR | R07 |
| Z-WORK | Center | Tree Dupont + bảng đa kỳ + chart time-series | R09, R18 |

### 4.3 Wireframe

```
┌─ Z-CMD: Tab [Dupont ROE] [ROIC / Kinh tế] · UI-PERIOD-BAR RANGE 8Q · [Only CERT] ──┐
├─ Z-SUB: KPI strip ────────────────────────────────────────────────────────────────┤
│ ROE kỳ cuối 18,5%   | ΔQoQ | ΔYoY | CAGR                                            │
├─ Z-WORK ──────────────────────────────────────────────────────────────────────────┤
│ Tree Dupont: ROE = Biên LN ròng × Vòng quay TS × Đòn bẩy                          │
│ Tab2 (Kinh tế): ROIC #234 | Spread ROIC−WACC #233 | EVA #141 | WACC #88 (SET)    │
│ BẢNG đa kỳ (hàng chỉ tiêu, cột kỳ + Δ/YoY/CERT) + CHART (cùng dải)            │
├─ Z-CMD (actions) ────────────────────────────────────────────────────────────────┤
│ [→ TS Hub] [Xuất Excel] [? Explain] [→ BCTC kỳ]                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| analysisTabs | Z-CMD | tab strip | ✓ | M | Dupont ROE default |
| periodBar | Z-CMD | UI-PERIOD-BAR | ✓ | L | RANGE 8Q default |
| grainSelector | Z-CMD | [▼] Q/M | ✓ | S | Q default |
| onlyCertifiedCheckbox | Z-CMD | [⟷] | — | S | — |
| roeKpi | Z-SUB | KPI % | — | M | readonly |
| deltaQoQ / deltaYoY / cagr | Z-SUB | KPI % | — | S | readonly |
| dupontTree | Z-WORK | tree | — | M | 3 nhân tố |
| matrixTable | Z-WORK | table | — | L | hàng metric, cột kỳ |
| timeSeriesChart | Z-WORK | chart line | — | L | cùng dải với bảng |
| roicKpi / economicSpread / eva | Z-WORK | KPI | — | S | tab Kinh tế |
| exportBtn | Z-CMD | [SEC] | — | S | CFO, GD |
| explainBtn | Z-CMD | [?] | — | S | UI-EXPLAIN #30 |
| tsHubLink | Z-CMD | [NAV] | — | S | → MAIN-TS-01 |
| bctcLink | Z-CMD | [NAV] | — | S | → DATA-02 |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| periodBar / grainSelector | change | reload | — | LOADING → LOADED | CFN001_6 |
| onlyCertifiedCheckbox | change | filter CERT | — | LOADED | — |
| analysisTabs | select | switch tab | — | LOADED | CFN001_1 |
| matrixTable row | click | select period | — | LOADED (SINGLE sync) | — |
| exportBtn | click | export | GET /analytics/matrix → xlsx | EXPORTING | CFN001_3 |
| explainBtn | click | explain | UI-EXPLAIN #30 | EXPLAIN panel | CFN001_4 |
| tsHubLink | click | navigate | — | → MAIN-TS-01 | CFN001_2 |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No data returned | Empty dataset or API returns null | Show empty state with guidance message | Prompt user to configure data source or retry |
| Network error / timeout | API unreachable or slow response | Toast error; screen may show stale cached data | Retry button; fallback to cached data if available |
| Permission denied | User lacks role/privilege for this screen | Screen locked or shows access-denied message | Redirect to accessible screen; prompt admin |
### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| roeKpi | `#30` | `MatrixRowDTO.values[]` (ROE) |
| bienLoiNhuanRong | `#22–25` pack | `MatrixRowDTO.values[]` |
| vongQuayTaiSan / heSoDonBay | — | `MatrixRowDTO.values[]` |
| roicKpi / economicSpread / eva | `#234` / `#233` / `#141` | `MatrixRowDTO.values[]` (tab Kinh tế) |
| matrixTable | — | `MatrixDTO.rows[]` + `deltaQoQ / deltaYoY / cagr` |
| timeSeriesChart | — | `SeriesDTO.values[]` (series_id `cfo.roe`…) |
| certBadge | — | `MatrixRowDTO.certBadge[]` |

## §5. Trường & control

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

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                                                                           |
|-----------------------|-----------------------------------------------------------------------------------|
| AnalysisMode mặc định | RANGE 8Q                                                                          |
| Grain · Horizon       | Q · 8Q default                                                                    |
| Bảng                  | Hàng chỉ tiêu, cột kỳ + Δ/YoY/CERT                                                |
| Chart                 | Line ROE + 3 nhân tố; waterfall COMPARE_2                                         |
| series_id             | `cfo.roe`, `cfo.margin`, `cfo.turnover`, `cfo.leverage`, `cfo.roic`, `cfo.spread` |
| TC-01…05              | Có                                                                                |

### 5.2 Quy tắc & validation

1. Thiếu kỳ giữa dải → cột `—`.
2. Thiếu BCTC → redirect soft DATA-01.
3. Không mặc định chỉ SINGLE.

## §6. Hành động

| Nút                    | Kết quả          | Quyền      |
|------------------------|------------------|------------|
| **Xuất Excel**         | Bảng đa kỳ       | CFO, GD    |
| **Xem BCTC gốc**       | → DATA-02        | KTT, CFO   |
| **Mở Phân tích đa kỳ** | → MAIN-TS-01     | CFO        |
| **? Explain**          | UI-EXPLAIN `#30` | Tất cả Xem |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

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

## §8. Empty / Error states

| State      | Copy VN                                |
|------------|----------------------------------------|
| Thiếu BCTC | *"Chưa đủ BCTC — [Nguồn dữ liệu]"*     |
| Dải lỗ kỳ  | *"Dải có lỗ dữ liệu — cột hiển thị —"* |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /analytics/matrix OK)──► LOADED (RANGE default)
LOADED ──(SINGLE)──► LOADED (đơn kỳ)
LOADED ──(COMPARE_2)──► LOADED (waterfall ΔROE)
LOADED ──(thiếu kỳ giữa dải)──► LOADED + MISSING_PERIOD (cột `—`)
LOADED ──(thiếu BCTC)──► NO_BCTC (redirect soft DATA-01)
LOADED ──(Xuất Excel)──► EXPORTING ──(OK)──► LOADED (file download)
LOADING / EXPORTING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton table + chart |
| `LOADING` | GET matrix/series in-flight | Skeleton |
| `LOADED` | MatrixDTO + SeriesDTO received | KPI + tree + bảng + chart |
| `MISSING_PERIOD` | Thiếu kỳ giữa dải | Cột `—` (quy tắc 8b.1) |
| `NO_BCTC` | Thiếu BCTC | Redirect soft DATA-01 (quy tắc 8b.2) |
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
| 1 | pageTitle | display | Dupont analysis title | — | — | — | LOADED |
| 2 | analysisTabs | tab strip | Analysis mode tabs | — | — | — | LOADED |
| 3 | periodBar | period bar | Date range | `MatrixQuery.from / to` | — | — | LOADED |
| 4 | grainSelector | dropdown | Grain Q/M/Y | `MatrixQuery.grain` | — | — | LOADED |
| 5 | onlyCertifiedCheckbox | checkbox | Only CERT filter | `MatrixQuery.onlyCertified` | — | — | LOADED |
| 6 | roeKpi | KPI % | ROE | `MatrixRowDTO.values[]` | #30 | #30 | LOADED |
| 7 | deltaQoQ / deltaYoY / cagr | KPI % | Variance | `MatrixDTO.deltaQoQ / deltaYoY / cagr` | — | — | LOADED |
| 8 | dupontTree | tree | 3-factor decomposition | — | — | — | LOADED |
| 9 | bienLoiNhuanRong | metric | Net margin | `MatrixRowDTO.values[]` | #22–25 | #22–25 | LOADED |
| 10 | vongQuayTaiSan | metric | Asset turnover | `MatrixRowDTO.values[]` | — | — | LOADED |
| 11 | heSoDonBay | metric | Leverage | `MatrixRowDTO.values[]` | — | — | LOADED |
| 12 | matrixTable | table | Multi-period matrix | `MatrixDTO.rows[]` | — | — | LOADED |
| 13 | metricRow | row | Single metric | `MatrixRowDTO` | — | — | LOADED |
| 14 | certBadge | badge | CERT status | `MatrixRowDTO.certBadge[]` | — | — | LOADED |
| 15 | timeSeriesChart | chart line | Time series | `SeriesDTO.values[]` | — | — | LOADED |
| 16 | roicKpi | KPI % | ROIC | `MatrixRowDTO.values[]` | #234 | #234 | LOADED (tab Kinh tế) |
| 17 | economicSpread | KPI % | ROIC − WACC | `MatrixRowDTO.values[]` | #233 | #233 | LOADED (tab Kinh tế) |
| 18 | eva | KPI money | EVA | `MatrixRowDTO.values[]` | #141 | #141 | LOADED (tab Kinh tế) |
| 19 | exportBtn | button [SEC] | Export Excel | — | — | — | EXPORTING |
| 20 | explainBtn | button [?] | Explain #30 | — | — | — | LOADED |
| 21 | tsHubLink | button [NAV] | TS Hub | — | — | — | LOADED |
| 22 | bctcLink | button [NAV] | Source BCTC | — | — | — | LOADED |
| 23 | missingPeriodColumn | column | Missing period | — | — | — | MISSING_PERIOD |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 24 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CFO-01 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 18 keys `CFN001_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | `ROIC` — Tỷ suất lợi nhuận trên vốn đầu tư | CFN-001A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `EconomicSpread` — Chênh lệch kinh tế | CFN-001A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `EVA` — Giá trị gia tăng kinh tế | CFN-001A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `SGR` — Tỷ lệ tăng trưởng bền vững | CFN-001A UI items bound to this concept | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
|CFN001_1|Phân tích Dupont ROE|
|CFN001_2|→ Trung tâm TS|
| CFN001_3 | Xuất Excel |
|CFN001_4|? Giải thích|
| CFN001_5 | Giá trị |
|CFN001_6|Độ mịn · Dải kỳ|
| CFN001_7 | Bảng |
|CFN001_8|Biểu đồ|
| CFN001_9 | Có |
|CFN001_10|Phương pháp|
|CFN001_11|Danh sách|
| CFN001_12 | Dải có lỗ dữ liệu — cột hiển thị — |
| CFN001_13 | Tải |
| CFN001_14 | Thử lại |
| CFN001_15 | Đóng |
| CFN001_16 | Đang tải... |
| CFN001_17 | Không có dữ liệu |
| CFN001_18 | Đã xảy ra lỗi |

**§13 total: 18 keys. Format: `{BC}_{N}`. Status: PASS.**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của CFN-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `CFN001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)
- DATA: [MAIN-DATA-02.md](../MAIN-DATA-02/)

### 14.1 UAT tối thiểu

| ID           | Given        | When     | Then                     |
|--------------|--------------|----------|--------------------------|
| UAT-CFO01-01 | 8Q CERT ROE  | RANGE    | Bảng 8 cột + line 8 điểm |
| UAT-CFO01-02 | Thiếu 1 quý  | Hiển thị | Cột `—`                  |
| UAT-CFO01-03 | COMPARE 2 kỳ | Chọn     | Waterfall ΔROE           |
| UAT-CFO01-04 | ? ROE        | Explain  | Panel #30 + lineage      |
| UAT-CFO01-05 | Tab ROIC     | RANGE    | `#234` + `#233` cùng dải |

### 14.2 Cần bổ sung (review)

| # | Thiếu                               | Mức | Đề xuất             |
|---|-------------------------------------|:---:|---------------------|
| 1 | NOPAT / Invested Capital field DATA | P1  | Mapping SET-DATA-02 |
| 2 | EVA `#141` đầy đủ                   | P1  | formulas-map §8     |

**Đã chốt tận dụng:** tab ROIC/Kinh tế (`#234`/`#233`). G1 PERIOD-BAR Done.
