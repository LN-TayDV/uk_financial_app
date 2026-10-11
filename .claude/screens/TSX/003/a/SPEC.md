# TSX-003/a — So sánh kỳ & YoY / TTM / CAGR

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Main                                                                 |
| **Phân hệ**       | TS (Treasury / Phân tích đa kỳ)                                  |
| **Parent**        | [TSX-001/a](../TSX/001/a/SPEC.md) (Workspace Dashboard)           |
| **Menu**          | Phân tích đa kỳ → So sánh kỳ                                         |
| **Persona chính** | CFO                                                                  |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | C                                                                    |
| **Bounded Context** | Time Series Analytics (Core — Analysis Service)                   |
| **Damodaran BC**  | BC-5 (Performance KPIs — Δ/Δ%) + BC-3 (Time Spine — CAGR/TTM) |
| **Screen Type**   | S1 Analysis · Density D1 · Anchor: comparisonTable · Screen Role: main · Pattern: PATTERN-007 (List Table + Action Bar) |

> **Merge note (superseded):** old SPEC declared "Portfolio: MERGE → MAIN-TS-01 (mode COMPARE/YoY/TTM/CAGR) — không phát triển wire riêng". Superseded by domain SoT: domain/design.md §6.1 defines TSX-003/a as a **standalone S1 screen** (Screen Role: main, 21 items, 4 use cases UC-TSX-030..033). The "→ TSX-001" button provides navigation back to the workspace.

---

## 1. Mục đích (1–2 câu)

So sánh kỳ theo 4 chế độ — COMPARE_2 (2 kỳ tùy chọn), YoY (cùng mùa năm trước), TTM (trailing 12 tháng), CAGR (tăng trưởng kép) — bảng Δ/Δ% theo metric.

## 2. User story

> Là **CFO**, tôi muốn **so sánh Q2 năm nay với Q2 năm trước cho nhiều metric**, để **báo cáo biến động nhanh cho HĐQT**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện             | Đến tiếp |
|-----------|-----------------------|----------|
| TSX-001/a | Menu "Phân tích đa kỳ → So sánh kỳ" | TSX-003/a |
| Deep-link | `?mode=YOY&from=&to=` | Prefill mode + dải |

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: PATTERN-007 List Table + Action Bar (domain §6.1 header).

### 4.1 Pattern Decision

**List Table + Action Bar** (PATTERN-007) — anchor `comparisonTable`.
- Action bar: mode selector (4 chế độ) + metric multi-select + grain + period inputs theo mode + export + nav.
- Domain Model: PeriodComparison AR (entity/design.md) với CompareMode enum + Grain/PeriodId VOs; ComparisonResult view model.
- **Chart removed**: old SPEC §4 có "Chart: slope (2 kỳ) hoặc line YoY%" — NOT in domain §6.1 Screen Item Traceability (no chart items) → removed from canonical wireframe. DOMAIN_GAP: pending step-2 backfill nếu chart cần thiết.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Mode + metric + grain + period inputs + export + nav | comparisonTypeSelector, metricSelector, grainSelector, periodASelector, periodBSelector, fromPeriodInput, toPeriodInput, exportBtn |
| Z-WORK | BẢNG SO SÁNH (Metric × values theo mode) + delta status | comparisonTable, metricNameCol, valueACol, valueBCol, deltaCol, deltaPctCol, cagrCol, ttmCol, positiveDelta, negativeDelta |
| Z-FB | Title + loading + error | comparisonTitle, loadingState, errorState |

### 4.3 ASCII wireframe

```
┌─ Mode: [So 2 kỳ ▼] [YoY] [TTM] [CAGR]   Chỉ tiêu: [chọn ▼]   Độ mịn: [Q ▼] ─┐
├─ (So 2 kỳ) Kỳ A [▼] Kỳ B [▼]    (YoY/CAGR) Từ kỳ [▼] Đến kỳ [▼] ───────────────┤
├─ BẢNG SO SÁNH: Metric | Kỳ A | Kỳ B | Δ | Δ% | CAGR | TTM (cột theo mode) ───────┐
│   ROE      │ 2026-Q1 │ 2025-Q1 │ +2.1 │ +8.4% │ —    │ —                          │
│   DSO      │ 45.2    │ 41.8    │ +3.4 │ +8.1% │ 5.2% │ 43.1                       │
│   (Δ%: A=0 → N/A · CAGR disable nếu dải <3 kỳ BR-TSX-002 · TTM disable grain Q/Y)  │
└─ [Xuất Excel]   [→ TSX-001 Workspace] ─────────────────────────────────────────────┘
```

### 4.4 Slot Sheet (21 slots — domain §6.1)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | comparisonTitle | DISPLAY | Z-FB |
| 2 | metricSelector | COMMAND | Z-CMD |
| 3 | comparisonTypeSelector | COMMAND | Z-CMD |
| 4 | periodASelector | COMMAND | Z-CMD |
| 5 | periodBSelector | COMMAND | Z-CMD |
| 6 | fromPeriodInput | INPUT | Z-CMD |
| 7 | toPeriodInput | INPUT | Z-CMD |
| 8 | grainSelector | COMMAND | Z-CMD |
| 9 | comparisonTable | TABLE | Z-WORK |
| 10 | metricNameCol | DISPLAY | Z-WORK |
| 11 | valueACol | DISPLAY | Z-WORK |
| 12 | valueBCol | DISPLAY | Z-WORK |
| 13 | deltaCol | DISPLAY | Z-WORK |
| 14 | deltaPctCol | DISPLAY | Z-WORK |
| 15 | cagrCol | DISPLAY | Z-WORK |
| 16 | ttmCol | DISPLAY | Z-WORK |
| 17 | positiveDelta | STATUS | Z-WORK |
| 18 | negativeDelta | STATUS | Z-WORK |
| 19 | exportBtn | COMMAND | Z-CMD |
| 20 | loadingState | FEEDBACK | Z-FB |
| 21 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| comparisonTitle | Page title | ← | Static — "So sánh kỳ" |
| metricSelector | CompareQuery.metrics | ↕ | string[] 1..8 (entity invariant); domain §6.1 says "CompareQuery.metricIds" — inconsistency flagged (§7) |
| comparisonTypeSelector | CompareQuery.mode | ↕ | CompareMode enum COMPARE_2/YOY/TTM/CAGR; domain §6.1 says "CompareQuery.type" — inconsistency flagged (§7); click → re-fetch |
| periodASelector | CompareQuery.kyA | ↕ | PeriodId — COMPARE_2 only; invariant kyA < kyB |
| periodBSelector | CompareQuery.kyB | ↕ | PeriodId — COMPARE_2 only; invariant kyA < kyB |
| fromPeriodInput | CompareQuery.from | ↕ | PeriodId — YOY/CAGR range start |
| toPeriodInput | CompareQuery.to | ↕ | PeriodId — YOY/CAGR range end; CAGR requires ≥3 kỳ (BR-TSX-002) |
| grainSelector | CompareQuery.grain | ↕ | Grain M/Q/Y; TTM requires M (BR-TSX-003) |
| comparisonTable | CompareResult[] | ← | GET /analytics/compare — ALGO-TSX003-001 comparePeriods |
| metricNameCol | CompareResult.metricId | ← | KPI code (BCTC B01..B05 + VAS 10/2006-BTC) |
| valueACol | CompareResult.valueA | ← | nullable — COMPARE_2 |
| valueBCol | CompareResult.valueB | ← | nullable — COMPARE_2 |
| deltaCol | CompareResult.delta | ← | B − A (BC-5) |
| deltaPctCol | CompareResult.deltaPct | ← | (B−A)/\|A\| × 100; A=0 → N/A (BC-5) |
| cagrCol | CompareResult.cagr | ← | (Vf/Vi)^(1/n) − 1 (BC-3) — ALGO-TSX003-002 calculateCagr |
| ttmCol | CompareResult.ttm | ← | Σ monthly_value[i], i = −11..0 (BC-3) — grain M only |
| positiveDelta | CompareResult.delta > 0 | ← | xanh |
| negativeDelta | CompareResult.delta < 0 | ← | đỏ |
| exportBtn | — | → | Export XLSX (UC-TSX-004 — stale ref, flagged §14) |
| loadingState | — | ← | LOADING |
| errorState | — | ← | ERROR + retry |

### 4.6 Exceptions + ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Δ% undefined | Kỳ A = 0 | Δ% hiển thị N/A | Domain Key Calculations |
| CAGR range too short | Dải < 3 kỳ | CAGR disable | BR-TSX-002 |
| TTM wrong grain | Grain Q/Y | TTM disable | BR-TSX-003 |
| Invalid compare pair | kyA ≥ kyB | Validation error | Entity invariant: COMPARE_2 → kyA < kyB |
| YoY no prior | Không có kỳ cùng mùa năm trước | "Không có kỳ cùng mùa năm trước." | UC-TSX-031 |
| Metric count | metricIds ngoài 1..8 | Validation error | Entity validation |

| ALGO | Mapping | UC |
|---|---|---|
| ALGO-TSX003-001 | comparePeriods — CompareQuery → CompareResult[] | UC-TSX-030..033 |
| ALGO-TSX003-002 | calculateCagr — (from, to, values) → CAGR | UC-TSX-033 |

> **ALGO index**: ALGO-TSX003-001/002 indexed in domain §10 with file paths `domain/service/ALGO-TSX003-001_compare-periods.md` + `ALGO-TSX003-002_calculate-cagr.md` — **files DO NOT EXIST** (domain/service/ contains TAX ALGOs — mismatch, see §14).

## 5. Trường & control

| Mã (canonical §36A) | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `comparisonTypeSelector` | Chế độ (So 2 kỳ/YoY/TTM/CAGR) | Dropdown | ✓ | CompareMode enum — old SPEC `AnalysisMode` |
| `metricSelector` | Chỉ tiêu | Multi-select | ✓ | CompareQuery.metrics string[] 1..8 — old SPEC `MetricIds[]` |
| `grainSelector` | Độ mịn (M/Q/Y) | Dropdown | ✓ | Grain VO — old SPEC `Grain`; TTM cần M (BR-TSX-003) |
| `periodASelector` | Kỳ A | Period dropdown | ✓* | *COMPARE_2 only — old SPEC `KyA` |
| `periodBSelector` | Kỳ B | Period dropdown | ✓* | *COMPARE_2 only — old SPEC `KyB`; invariant kyA < kyB |
| `fromPeriodInput` | Từ kỳ | Period | ✓* | *YOY/CAGR — old SPEC `TuKy` |
| `toPeriodInput` | Đến kỳ | Period | ✓* | *YOY/CAGR — old SPEC `DenKy`; CAGR ≥3 kỳ (BR-TSX-002) |
| `valueACol` | Giá trị A | Số (read-only) | | CompareResult.valueA — old SPEC `GiaTriA` |
| `valueBCol` | Giá trị B | Số (read-only) | | CompareResult.valueB — old SPEC `GiaTriB` |
| `deltaCol` | Δ | Số (read-only) | | CompareResult.delta = B − A — old SPEC `Delta` |
| `deltaPctCol` | Δ% | % (read-only) | | CompareResult.deltaPct — old SPEC `DeltaPct` |
| `cagrCol` | CAGR | % (read-only) | | CompareResult.cagr — dải ≥3 kỳ (BR-TSX-002) — old SPEC `CAGR` |
| `ttmCol` | TTM | Số (read-only) | | CompareResult.ttm — grain M only (BR-TSX-003) — old SPEC `TTM` |

> Legacy codes → canonical §36A IDs (domain §6.1 SoT): AnalysisMode→comparisonTypeSelector, MetricIds[]→metricSelector, Grain→grainSelector, KyA/KyB→periodASelector/periodBSelector, TuKy/DenKy→fromPeriodInput/toPeriodInput, GiaTriA/GiaTriB→valueACol/valueBCol, Delta/DeltaPct→deltaCol/deltaPctCol, CAGR→cagrCol, TTM→ttmCol.

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Xuất Excel** | Export bảng so sánh XLSX | CFO | UC-TSX-004 (domain §6.1 — stale ref, pending step-2 canonical export UC) |
| **→ TSX-001** | Navigate về Workspace Dashboard | CFO | Navigation (không phải domain action) |
| Selector interactions | mode/metric/grain/period change → re-fetch GET /analytics/compare | CFO | UC-TSX-030..033 |

Domain Use Cases (domain design.md): UC-TSX-030 Compare Two Periods, UC-TSX-031 YoY Comparison, UC-TSX-032 TTM Calculation, UC-TSX-033 CAGR Calculation.

> **UC gap**: domain §6.1 UC column references UC-TSX-003/UC-TSX-004 (stale pre-canonical IDs) — domain's own Use Cases section defines UC-TSX-030..033. §36A below maps to canonical UC-TSX-030..033; exportBtn keeps UC-TSX-004 per domain §6.1 with flag. usecase/ folder contains stale UC-TSX-004.md (TSX-002's UC ID).

## 7. API / dữ liệu
### 7.1 Request DTO
### 7.2 Result DTO

| Method | Resource | DTO |
|---|---|---|
| GET | `/analytics/compare?mode=&metrics=&grain=&kyA=&kyB=&from=&to=` | `CompareQuery` → `CompareResponse` (CompareResult[]) |

```typescript
// Domain API Contract + entity/design.md DTOs
interface CompareQuery {
  mode: 'COMPARE_2' | 'YOY' | 'TTM' | 'CAGR';
  metrics: string[];              // 1..8 (entity invariant)
  grain: 'M' | 'Q' | 'Y';
  kyA?: string;                   // COMPARE_2: PeriodId kỳ A (kyA < kyB)
  kyB?: string;                   // COMPARE_2: PeriodId kỳ B
  from?: string;                  // YOY/CAGR: PeriodId bắt đầu dải
  to?: string;                    // YOY/CAGR: PeriodId kết thúc dải
}

interface CompareResult {
  metricId: string;               // e.g. "ROE" (BCTC B01..B05 + VAS 10/2006-BTC)
  valueA?: number | null;         // Giá trị kỳ A (COMPARE_2)
  valueB?: number | null;         // Giá trị kỳ B (COMPARE_2)
  delta?: number | null;          // B - A (BC-5)
  deltaPct?: number | null;       // (B-A)/|A| × 100; A=0 → N/A (BC-5)
  cagr?: number | null;           // (Vf/Vi)^(1/n) - 1; dải ≥3 kỳ (BC-3, BR-TSX-002)
  ttm?: number | null;            // Σ monthly i=-11..0; grain M only (BC-3, BR-TSX-003)
}
```

> **Domain §6.1 inconsistency flagged**: §6.1 rows #2/#3 reference `CompareQuery.metricIds` + `CompareQuery.type`, but the domain API Contract + entity/design.md DTOs define `metrics` + `mode`. Contract naming (`mode`, `metrics`) is SoT — domain §6.1 DTO Field column pending step-2 correction.

## 8. Empty / Error states

| State | Trigger | Copy VN | Rule |
|---|---|---|---|
| YoY no prior period | Không có kỳ cùng mùa năm trước | "Không có kỳ cùng mùa năm trước." | UC-TSX-031 |
| CAGR range too short | Dải < 3 kỳ | CAGR disable | BR-TSX-002 |
| TTM wrong grain | Grain Q/Y | TTM disable | BR-TSX-003 |
| Δ% undefined | Kỳ A = 0 | Δ% = N/A | Domain Key Calculations |
| No data | Không có dữ liệu | "Không có dữ liệu" | i18n messages.noData |
| Loading | Đang fetch/compare | "Đang tải..." | i18n messages.loading |
| Error | API error | "Đã xảy ra lỗi" + retry | i18n messages.error |

## 9. State Machine (DOMAIN_GAP — derived)

> **DOMAIN_GAP**: domain/design.md has NO §7 Domain State Machine — despite domain §36B checklist claiming "§7 Domain State machine defined (min 5 states) PASS" (stale checklist — see §14). 4 states below DERIVED from domain §6.1 State column (Static/LOADED/LOADING/ERROR) + initial state. Pending step-2 backfill §7 vào domain/design.md.

| State | Description |
|---|---|
| `INITIAL` | Screen opened, no comparison loaded |
| `LOADING` | Fetching / computing comparison (ALGO-TSX003-001) |
| `LOADED` | CompareResult[] ready — table rendered |
| `ERROR` | Fetch/computation failed — retry |

```
INITIAL ──enter / mode change──→ LOADING ──success──→ LOADED ──selector change──→ LOADING
 (ALGO-TSX003-001)                                      │
                                                        failure│
                                                              →
                                                            ERROR ──retry──→ LOADING
```

## 10. §36A — Domain Traceability (21 items — mirror domain §6.1)

> Canonical traceability = domain/design.md §6.1 Screen Item Traceability (21 items). §36A mirrors — no new rows, no new columns, no invented items. Use Case column corrected to canonical UC-TSX-030..033 (domain §6.1's UC-TSX-003/004 refs are stale pre-canonical IDs — flagged).

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | comparisonTitle | DISPLAY | Page title — So sánh kỳ | — | — | Static | — | BC-3 |
| 2 | metricSelector | COMMAND | MetricIds[] — chỉ tiêu so sánh | CompareQuery.metrics | UC-TSX-030..033 | LOADED | Select metrics (1..8) | BC-5 |
| 3 | comparisonTypeSelector | COMMAND | YoY/TTM/CAGR selection | CompareQuery.mode | UC-TSX-030..033 | LOADED | Click → re-fetch | BC-3 |
| 4 | periodASelector | COMMAND | Period A (kyA) | CompareQuery.kyA | UC-TSX-030 | LOADED | Change → re-fetch | BC-3 |
| 5 | periodBSelector | COMMAND | Period B (kyB) | CompareQuery.kyB | UC-TSX-030 | LOADED | Change → re-fetch | BC-3 |
| 6 | fromPeriodInput | INPUT | From period (YOY/CAGR range) | CompareQuery.from | UC-TSX-031/033 | LOADED | Change → re-fetch | BC-3 |
| 7 | toPeriodInput | INPUT | To period (YOY/CAGR range) | CompareQuery.to | UC-TSX-031/033 | LOADED | Change → re-fetch | BC-3 |
| 8 | grainSelector | COMMAND | Grain (M/Q/Y) | CompareQuery.grain | UC-TSX-030..033 | LOADED | Change → re-fetch | BC-3 |
| 9 | comparisonTable | TABLE | CompareResult[] — bảng so sánh | CompareResult[] | UC-TSX-030..033 | LOADED | — | BC-5 |
| 10 | metricNameCol | DISPLAY | CompareResult.metricId — tên chỉ tiêu | CompareResult.metricId | UC-TSX-030..033 | LOADED | — | BC-5 |
| 11 | valueACol | DISPLAY | CompareResult.valueA — giá trị kỳ A | CompareResult.valueA | UC-TSX-030 | LOADED | — | BC-3 |
| 12 | valueBCol | DISPLAY | CompareResult.valueB — giá trị kỳ B | CompareResult.valueB | UC-TSX-030 | LOADED | — | BC-3 |
| 13 | deltaCol | DISPLAY | CompareResult.delta — chênh lệch | CompareResult.delta | UC-TSX-030/031 | LOADED | — | BC-5 |
| 14 | deltaPctCol | DISPLAY | CompareResult.deltaPct — % chênh lệch | CompareResult.deltaPct | UC-TSX-030/031 | LOADED | — | BC-5 |
| 15 | cagrCol | DISPLAY | CompareResult.cagr — CAGR dải | CompareResult.cagr | UC-TSX-033 | LOADED | — | BC-5 |
| 16 | ttmCol | DISPLAY | CompareResult.ttm — TTM | CompareResult.ttm | UC-TSX-032 | LOADED | — | BC-3 |
| 17 | positiveDelta | STATUS | Delta > 0 — xanh | CompareResult.delta > 0 | UC-TSX-030/031 | LOADED | — | BC-5 |
| 18 | negativeDelta | STATUS | Delta < 0 — đỏ | CompareResult.delta < 0 | UC-TSX-030/031 | LOADED | — | BC-5 |
| 19 | exportBtn | COMMAND | Export comparison to XLSX | — | UC-TSX-004 (stale — pending step-2) | LOADED | Click → export | — |
| 20 | loadingState | FEEDBACK | Comparison loading | — | UC-TSX-030..033 | LOADING | — | — |
| 21 | errorState | FEEDBACK | Error message | — | UC-TSX-030..033 | ERROR | — + retry | — |

**Total: 21 screen items (mirror domain §6.1). Target: ≥ 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 (broken markdown fixed) |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (TSX-001/a menu + ?mode=YOY&from=&to=) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-CMD/Z-WORK/Z-FB, 21 slots, binding sheet) |
| 4 | §5 Fields bound to domain | PASS | 13 fields → canonical §36A IDs (legacy mapping documented) |
| 5 | §6 Actions mapped to domain | PASS | exportBtn (UC-TSX-004 flagged) + navigation + selector re-fetch |
| 6 | §7 API + DTOs defined | PASS | GET /analytics/compare + CompareQuery + CompareResult (domain contract + entity DTOs) |
| 7 | §8 Empty/Error states | PASS | 7 states (YoY-no-prior, CAGR<3, TTM grain, A=0, no-data, loading, error) |
| 8 | §9 State machine | PASS (DOMAIN_GAP) | 4 states derived from §6.1 State column — domain §7 missing |
| 9 | §36A traceability ≥10 items | PASS | 21 items mirrored from domain §6.1 |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-5 ×6 + BC-3 ×5 + internal policy ×2 |
| 12 | §13 I18N keys match files | PASS | 19 actual keys + defects flagged |
| 13 | §14 Liên kết verified | PASS | Parent/upstream/domain/entity/i18n/HTML mock verified; broken links flagged LINK-PENDING |
| 14 | Pattern consistency | PASS | PATTERN-007 per domain §6.1 header |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | metricSelector #2 + comparisonTable #9 + metricNameCol #10 | BC-5 Performance KPIs | Metric multi-select 1..8 → CompareResult[] grid — KPI comparison across BCTC B01..B05 + VAS 10/2006-BTC |
| 2 | valueACol/valueBCol #11/#12 | BC-5 Performance KPIs | Period values A/B per metric (COMPARE_2) |
| 3 | deltaCol/deltaPctCol #13/#14 | BC-5 Performance KPIs | Δ = B − A; Δ% = (B−A)/\|A\| × 100; A=0 → N/A — KPI variance |
| 4 | positiveDelta/negativeDelta #17/#18 | BC-5 Performance KPIs | Delta sign coloring — xanh/đỏ |
| 5 | comparisonTypeSelector #3 | BC-3 Time Spine | YoY/TTM/CAGR mode selection — time-series comparison modes |
| 6 | periodASelector/periodBSelector #4/#5 | BC-3 Time Spine | COMPARE_2 period pair — PeriodId VO (year/quarter/label); invariant kyA < kyB |
| 7 | fromPeriodInput/toPeriodInput #6/#7 | BC-3 Time Spine | YOY/CAGR range — CAGR requires ≥3 kỳ (BR-TSX-002) |
| 8 | grainSelector #8 | BC-3 Time Spine | Grain M/Q/Y — TTM requires M (BR-TSX-003) |
| 9 | cagrCol #15 | BC-3 Time Spine | CAGR = (Vf/Vi)^(1/n) − 1, n = số kỳ trong dải — ALGO-TSX003-002 |
| 10 | ttmCol #16 | BC-3 Time Spine | TTM = Σ monthly_value[i], i = −11..0 — grain M only — UC-TSX-032 |
| 11 | comparisonTitle #1 | BC-3 Time Spine | Page title anchor |
| 12 | exportBtn #19 | Internal policy | XLSX export of comparison table (UC-TSX-004 stale ref) |
| 13 | — (format row) | Internal policy | Nullable handling: valueA/valueB/delta/deltaPct/cagr/ttm nullable → "—" display; metricIds 1..8 validation |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (19 keys per file)

| Key | vi | en |
|---|---|---|
| screenId | TSX-003 | TSX-003 |
| screenName | TSX-003 — So sánh kỳ & YoY / TTM / CAGR | TSX-003 |
| fields.AnalysisMode | Chế độ | Chế độ |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| messages.noData | Không có dữ liệu | No data |
| messages.save | Lưu | Save |
| messages.cancel | Hủy | Cancel |
| messages.delete | Xóa | Delete |
| messages.edit | Sửa | Edit |
| messages.add | Thêm | Add |
| messages.export | Xuất Excel | Export Excel |
| messages.refresh | Làm mới | Refresh |
| messages.search | Tìm kiếm | Search |
| messages.filter | Lọc | Filter |
| messages.confirm | Xác nhận | Confirm |
| messages.success | Thành công | Success |
| messages.required | Bắt buộc | Required |
| messages.invalid | Không hợp lệ | Invalid |

**Defects flagged (pending step-5 correction):**
1. **en.json screenName untranslated** — "TSX-003" vs vi "TSX-003 — So sánh kỳ & YoY / TTM / CAGR".
2. **en.json fields.AnalysisMode Vietnamese** — "Chế độ" in en.json (untranslated).
3. **Old SPEC §13 table (23 keys TSX003_1..23) does NOT match actual files** — actual files use nested screenId/screenName/fields/messages structure (19 keys); old table was invented.
4. **11 dead boilerplate messages** not used by any §36A item: save, cancel, delete, edit, add, search, filter, confirm, success, required, invalid.
5. **Missing keys for actual §36A items**: comparisonTitle, mode labels (So 2 kỳ/YoY/TTM/CAGR), periodA/periodB, fromPeriod/toPeriod, grain, table columns (metric/valueA/valueB/delta/deltaPct/cagr/ttm), positiveDelta/negativeDelta, YoY no-prior message, CAGR min-range message, nav-to-workspace label.
6. **Domain §6.3 scheme mismatch** — domain §6.3 defines dot-notation keys (TSX.comparison.title/metrics/type/periodA/periodB/export — 6 keys) which match neither the old SPEC table nor the actual files.

**Planned keys (24, design SoT tsx_003_* namespace for step-5):** tsx_003_comparison_title, tsx_003_mode, tsx_003_mode_compare_2, tsx_003_mode_yoy, tsx_003_mode_ttm, tsx_003_mode_cagr, tsx_003_metric, tsx_003_grain, tsx_003_period_a, tsx_003_period_b, tsx_003_from_period, tsx_003_to_period, tsx_003_value_a, tsx_003_value_b, tsx_003_delta, tsx_003_delta_pct, tsx_003_cagr, tsx_003_ttm, tsx_003_positive_delta, tsx_003_negative_delta, tsx_003_yoy_no_prior_period, tsx_003_cagr_min_range, tsx_003_export, tsx_003_back_to_workspace.

**§13 total: 19 actual keys + 24 planned = 43 keys (canonical namespace: tsx_003_*).**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của TSX-003A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `TSX003_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent**: [TSX-001/a Workspace Dashboard](../TSX/001/a/SPEC.md) — menu entry "Phân tích đa kỳ → So sánh kỳ" + deep-link ?mode=YOY&from=&to=
- **Upstream**: [TSX-101/a Metric Favorites](../TSX/101/a/SPEC.md) (metric selection source) + [TSX-102/a Period Spine](../TSX/102/a/SPEC.md) (period/grain source)
- **Domain**: [./domain/design.md](./domain/design.md) — Time Series Analytics (Core — Analysis Service), §6.1 21 items, UC-TSX-030..033, BR-TSX-002/003, §10 ALGO-TSX003-001/002
- **Entity**: [./entity/design.md](./entity/design.md) — PeriodComparison AR (invariants: kyA < kyB, TTM→grain M, CAGR≥3 kỳ), ComparisonResult VM, Grain/PeriodId VOs, CompareMode enum
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **HTML mock**: [./tsx-003.html](./tsx-003.html)
- **ALGO mismatch note**: domain §10 indexes `domain/service/ALGO-TSX003-001_compare-periods.md` + `ALGO-TSX003-002_calculate-cagr.md` — **files DO NOT EXIST**; actual domain/service/ contains TAX ALGOs (ALGO-001_get-tax-withholding.md, ALGO-002_export-tax-documents.md) — misplaced files, pending step-5 correction
- **UC stale note**: usecase/ contains UC-TSX-004.md (stale — TSX-002's UC ID); canonical UCs for this screen are UC-TSX-030..033 (defined in domain design.md Use Cases section); domain §6.1 UC column references UC-TSX-003/UC-TSX-004 (stale pre-canonical IDs) — pending step-2 correction
- **Domain §36B stale note**: domain design.md §36B checklist claims §2 Domain Events / §3 Core Domain Concepts / §4 VOs / §5 Entity-AR / §7 State Machine / §8 Service Signatures / §9 Data Lineage all PASS — but NONE of those sections exist in domain/design.md (entity layer is in entity/design.md instead). Domain §36B checklist pending step-2 correction
- **LINK-PENDING**: UAT catalog `../../ba-prototype/product/16-data-lineage-and-uat.md` (old §14) — path does not exist (verified); old parent link `09-phan-he-phan-tich-da-ky.md` also does not exist anywhere in .claude
- **Chart DOMAIN_GAP**: old SPEC §4 chart (slope 2-point / YoY% line) removed — not in domain §6.1; pending step-2 backfill if chart required
- **Merge note superseded**: old SPEC "Portfolio: MERGE → MAIN-TS-01" superseded by domain §6.1 (standalone S1 screen)
