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

### 4.7 ALGO Mapping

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

### 4.7 ALGO Mapping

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
