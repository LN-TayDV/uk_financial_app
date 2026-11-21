# TSX-001a — Workspace đa kỳ (Multi-period workspace)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Main Analysis (Dashboard + Chart + Table) |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | — (**entry point** của nhóm TSX)          |
| **Menu**        | Phân tích đa kỳ → Workspace đa kỳ        |
| **Persona chính** | CFO, KTT, Giám đốc                    |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-12 Dashboard / Matrix             |
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis Service) |
| **Damodaran BC** | BC-3 (Time Spine) · BC-5 (Performance KPIs) |
| **Route**       | `/view/tsx/001/a`                        |
| **API**         | `POST /api/v1/insight/{periods,dupont,roic,zscore,explain}` · `POST /api/v1/formulas/catalog` · `GET /api/v1/sys/period` |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1–T4, T8) · `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.1 |

---

## §1 Mục đích

Là **entry point** của nhóm "Phân tích đa kỳ": dựng **chuỗi chỉ tiêu theo kỳ** (DuPont 3 yếu tố ·
ROE · ROIC · Spread · EVA · Altman Z″) cho một dải kỳ, rồi trình bày ở 3 tầng:

1. **4 KPI tile** — ROE · ROIC · Spread ROIC−WACC · Altman Z″ (kỳ cuối có dữ liệu) kèm Δ% kỳ trước
   và badge trạng thái chứng thực.
2. **Chart 3 series** — ROE (%) · ROIC (%) · WACC (%) vẽ bằng SVG thuần; điểm `null` **gãy đường**, không nội suy.
3. **Bảng kỳ × chỉ tiêu** — 8 dòng chỉ tiêu × N cột kỳ, ô thiếu pack hiện `—` (BR-TSX-004).

Kèm **thẻ Explain** (T4) mở từ mỗi KPI tile.

> ⚠ **TSX không sở hữu số liệu.** Mọi số đo đến từ `insight/*` + `formulas/catalog`; `sys/period` là
> period spine dùng chung với SYS-105. Xem `TSX_DOMAIN_RESET.md` §2.
> ⚠ **Không có endpoint `/api/v1/tsx`** — nhóm TSX chỉ **tiêu thụ** contract có sẵn.

## §2 User story

> Là **CFO**, tôi muốn **xem ROE · ROIC · Spread · Altman Z″ trên 8 quý và hiểu vì sao chúng biến động**,
> để **ra quyết định về vốn và đòn bẩy mà không phải mở file Excel**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ sidebar "Phân tích đa kỳ" → "Workspace đa kỳ" hoặc deep-link `/view/tsx/001/a`.
- **Không** yêu cầu tham số bắt buộc — màn là deep-link tự đủ (không có `requiredParams`).

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/001/a` → TSX-001a (không cần param) |
| **Entry point** | Sidebar section `analysis` → entry `TSX001A` (`isMainEntry: true`) |
| **Phân cấp** | **Không có parent** — TSX-001a là gốc của nhóm TSX |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` (mọi màn TSX deep-link tự đủ) |
| **restoreOnBack** | — (màn cha của TSX-001b/001c/002a/003a; con giữ `tsxRange` / `tsxMetrics`) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Sidebar | Phân tích đa kỳ → Workspace đa kỳ | TSX-001a | `router.push('/view/tsx/001/a')` |
| TSX-001a | [Ma trận chỉ tiêu] | TSX-002a | `router.push({name:'TSX002A', query:{from,to}})` |
| TSX-001a | [So sánh kỳ] | TSX-003a | `router.push({name:'TSX003A', query:{from,to}})` |
| TSX-001a | [Xuất dữ liệu] | TSX-001c | `router.push({name:'TSX001C', query:{from,to}})` |
| TSX-001a | [Quy đổi đa tiền tệ] | TSX-001b | `router.push({name:'TSX001B', query:{from,to}})` |
| TSX-001a | Click KPI tile → [Xem thẻ giải thích] | TSX-001a (panel) | `POST /api/v1/insight/explain` |

> Bộ lọc dải kỳ **không** nằm trong store toàn cục — truyền qua query param `?from=&to=`
> để màn con có thể mở độc lập. Xem `TSX_SCREEN_SYSTEM_DESIGN.md` §2.2.

---

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-12 Dashboard / Matrix —
> Z-CMD (H1 + subtitle + bộ lọc dải + 3 nút hành động), Z-WORK (KPI row → grid chart + thẻ Explain →
> bảng), Z-ACTION (hint nguồn + link quy đổi).
>
> **P4 re-arch (2026-11-07) — D-03 (Period Comparison Workspace).** Trước P4 mô tả là **"Không tab"**.
> Theo `audit/DUPLICATE_OVERLAP_REGISTER.md` **D-03** + `audit/DECISIONS.md`, TSX/001 là **Period Comparison
> Workspace** và **TSX/002a / TSX/002b là 2 tab của workspace này** (nội dung giữ riêng, vỏ gộp):
>
> | Tab | `?tab=` | Nội dung | Nguồn SPEC |
> |-----|---------|----------|------------|
> | **Tổng quan** | `overview` (mặc định) | 4 KPI tile · chart 3 series · bảng kỳ × chỉ tiêu | TSX/001 (nội dung hiện tại) |
> | **Ma trận chỉ tiêu** | `matrix` | heatmap 8 chỉ tiêu × N kỳ (4 mức tô trong từng dòng) | TSX/002a |
> | **Biến động theo kỳ** | `variance` | heatmap biến động | TSX/002b |
>
> - **Bộ lọc dải kỳ** (`[Từ kỳ] [Đến kỳ]`) nằm ở Z-CMD → **dùng chung cho cả 3 tab** (giữ state khi đổi tab).
> - **Deep-link**: `/view/tsx/001/a?tab=matrix|variance|overview`; deep-link cũ `/view/tsx/002/a` → redirect `?tab=matrix`.
> - **Phương án bị loại (rejected alternative):** giữ TSX/001 không tab + TSX/002a/002b thành 2 màn riêng (tức hủy D-03).
>   Lý do loại: 2 màn cùng so sánh chỉ tiêu theo kỳ nhưng lặp lại bộ lọc + header + điều hướng → trải nghiệm
>   "rời màn rồi quay lại" cho cùng 1 câu hỏi; D-03 yêu cầu 1 workspace, 2 tab.
> - **Trace:** `audit/DUPLICATE_OVERLAP_REGISTER.md` D-03 · `LAYOUT_INVENTORY §2.2` (F-B-02).

### 4.1 Pattern Decision

**Pattern:** R-fin-L-12 Dashboard / Matrix.
**Phù hợp vì:** màn cần hiểu **xu hướng** (chart) **và** **tra cứu giá trị** (bảng) trên cùng một
dải kỳ, kèm 4 chỉ số chốt ở tầng trên. KPI → chart → bảng là thứ tự đọc tự nhiên của CFO.

> **P4 / D-03:** pattern giữ nguyên (Dashboard/Matrix mô tả **nội dung**); **vỏ screen** giờ là
> **workspace có 3 tab** (Tổng quan · Ma trận chỉ tiêu · Biến động theo kỳ) — xem bảng tab ở §4 header.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle + [Từ kỳ] [Đến kỳ] + [Chỉ hiện kỳ đã chứng thực] + 3 nút hành động | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | Section KPI (4 tile) · grid 2 cột (chart + thẻ Explain) · Section bảng kỳ × chỉ tiêu | FP-01, FP-02 | Chart SVG `role="img"` + bảng thay thế luôn hiện |
| Z-ACTION | Bottom | Hint nguồn dữ liệu + [Quy đổi đa tiền tệ] | FP-06 | — |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-12 Dashboard / Matrix)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ Workspace đa kỳ                                                       [Từ ▾][Đến ▾] │
│ Chuỗi chỉ tiêu theo kỳ: DuPont · ROIC · Spread · EVA · Altman Z   [☐ Chỉ kỳ đã CT]  │
│                                                        [Ma trận][So sánh][Xuất dữ liệu]│
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ Chỉ số chính                                                                   │
│ ┌──────────────┬──────────────┬──────────────┬──────────────┐                      │
│ │ ROE    [Nháp]│ ROIC   [Nháp]│ Spread [Nháp]│ Altman Z [Nháp]│                     │
│ │ 18.50%       │ 14.27%       │ 3.12%        │ 2.33          │                    │
│ │ +16.55%      │ +208.90%     │ +149.50%     │ —             │                    │
│ │ [Xem thẻ giải thích] ×4                                                 │
│ └──────────────┴──────────────┴──────────────┴──────────────┘                      │
│ ┌── Diễn biến theo kỳ ────────────────┐ ┌── Thẻ giải thích chỉ tiêu ─────────────┐ │
│ │  ╱‾‾╲___╱‾‾‾‾╲   (SVG polyline)      │ │ ROE                                        │ │
│ │  ROE (%) · ROIC (%) · WACC (%)        │ │ Biên LN ròng × Vòng quay TS × Đòn bẩy   │ │
│ │                                       │ │ Đầu vào: DT · LNST · TS · VCSH · ROE      │ │
│ │                                       │ │ [Số liệu mô phỏng theo contract backend] │ │
│ └───────────────────────────────────────┘ └────────────────────────────────────────┘ │
│ Bảng chỉ tiêu theo kỳ                                                                 │
│ ┌────────────────────┬────────┬────────┬────────┬────────┬────────┐                   │
│ │ Chỉ tiêu khả dụng  │2025-Q1 │2025-Q2 │2025-Q3 │2025-Q4 │2026-Q2 │                 │
│ │ #30.1 Biên LN ròng │ 10.67% │ 10.89% │ 10.91% │ 11.14% │ 22.61% │                  │
│ │ #30   ROE          │  8.42% │  8.82% │  9.00% │  9.29% │ 18.50% │                  │
│ │ #234  ROIC         │  4.64% │  4.73% │  4.81% │  4.84% │ 14.27% │                  │
│ │ #257  Altman Z″    │  2.54  │  2.49  │  2.45  │  2.42  │  2.33  │                  │
│ │ #30   ROE (2026-Q1)│   —    │   —    │   —    │   —    │   —    │  ← kỳ thiếu pack  │
│ └────────────────────┴────────┴────────┴────────┴────────┴────────┘                  │
│ Chỉ tiêu khả dụng: #30 ROE (DuPont) · BCTC & Ross · P1 …                           │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│ Nguồn: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period  [Quy đổi ₫→$]│
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 6 nguồn được gọi **song song** khi mount (`Promise.all`) — lỗi bất kỳ → ERROR.
- Kỳ `readiness = "Trống"` bị loại khỏi chuỗi; kỳ `missing = true` vẫn giữ cột nhưng ô hiện `—`.
- Bộ lọc "Chỉ hiện kỳ đã chứng thực" **mặc định tắt** (BR-TSX-005 là SHOULD) — kỳ "Nháp" vẫn hiện,
  kèm badge "Bản nháp".
- Click KPI tile → gọi `POST /api/v1/insight/explain`; thẻ trả `stubApp: true` → hiện badge
  "Số liệu mô phỏng theo contract backend" (BR-TSX-017).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| fromFilter | Z-CMD | select | ✓ | S | LOADED · `availablePeriods` |
| toFilter | Z-CMD | select | ✓ | S | LOADED · `availablePeriods` |
| certifiedOnlyFilter | Z-CMD | checkbox | — | S | LOADED (mặc định tắt) |
| actionMatrixBtn | Z-CMD | [DES] | ✓ | S | LOADED |
| actionCompareBtn | Z-CMD | [DES] | ✓ | S | LOADED |
| actionExportBtn | Z-CMD | [PRI] | ✓ | S | LOADED |
| kpiSection | Z-WORK | section | ✓ | L | LOADED + có dữ liệu |
| kpiTileRoe | Z-WORK | tile | ✓ | M | LOADED · có giá trị |
| kpiTileRoic | Z-WORK | tile | ✓ | M | LOADED · có giá trị |
| kpiTileSpread | Z-WORK | tile | ✓ | M | LOADED · có giá trị |
| kpiTileZscore | Z-WORK | tile | ✓ | M | LOADED · có giá trị |
| kpiExplainBtn | Z-WORK | [GHOST] | ✓ | S | LOADED · mỗi tile |
| chartSection | Z-WORK | section/svg | ✓ | L | LOADED + ≥ 1 kỳ |
| explainSection | Z-WORK | section | ✓ | M | LOADED (nội dung sau khi mở) |
| explainCloseBtn | Z-WORK | [GHOST] | — | S | explainOpen |
| metricTable | Z-WORK | table | ✓ | L | LOADED + ≥ 1 kỳ |
| catalogList | Z-WORK | list | — | M | LOADED |
| actionHint | Z-ACTION | hint | — | S | always |
| actionFxBtn | Z-ACTION | [DES] | ✓ | S | LOADED |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR |
| emptyState | Z-WORK | empty | — | M | LOADED + 0 kỳ |
| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | LOADED · mã có trong registry workspace |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| loadData | mount | `getPeriodSpine` + `getInsightPeriods` + `getDupontRange` + `getRoicRange` + `getZScoreRange` + `getMetricCatalog` (song song) | ALGO-TSX001-001 | INITIAL → LOADING → LOADED | TSX001A_LOADING |
| fromFilter / toFilter | change | set range + validate | ALGO-TSX001-002 | LOADED | TSX001A_ERROR khi `from > to` |
| certifiedOnlyFilter | change | set flag | ALGO-TSX001-002 | LOADED | — |
| kpiExplainBtn | click | `getExplain` | ALGO-TSX001-003 (UC-TSX-001-004) | explainLoading → mở panel | TSX001A_EXPLAIN_* |
| explainCloseBtn | click | đóng panel | — | — | — |
| actionMatrixBtn | click | navigate | — | — | — |
| actionCompareBtn | click | navigate | — | — | — |
| actionExportBtn | click | navigate | — | — | — |
| actionFxBtn | click | navigate | — | — | — |
| retry | click | reload | ALGO-TSX001-001 | LOADING → LOADED | TSX001A_RETRY |
| kpiDetailBtn / metricTable code (click) | click | `openMetricDetailFor(metricCode, periodId)` → `POST /api/v1/insight/metric-detail` | ALGO-TSX001-005 | mở Metric Detail Workspace (overlay) | TSX001A_DETAIL_HINT |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Kỳ thiếu pack DuPont | `missing = true` | Ô hiện `—` + tooltip, **không** phải `0` | BR-TSX-004 |
| Chỉ số không có thẻ Explain | `explainCode = ''` | Panel hiện "Chưa có thẻ Explain" | DOMAIN_GAP-TSX-05 |
| `insight/*` gắn cờ `stubApp` | backend còn stub | Badge "Số liệu mô phỏng theo contract backend" | DOMAIN_GAP-TSX-06 |
| Không có pack cho metric khác 3 pack | backend chỉ có 3 pack | Metric chỉ hiện trong danh sách catalog, không có dòng số liệu | DOMAIN_GAP-TSX-07 |
| `sys/period.availablePeriods` (4 kỳ) ≠ `insight/periods` (8 kỳ) | 2 nguồn lệch nhau | Dải kỳ = **hợp nhất** 2 nguồn | DOMAIN_GAP-TSX-09 |
| Mở chi tiết chỉ tiêu nhưng chỉ tiêu không có trong registry | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi; màn đang xem **không** bị ảnh hưởng | BR-TSX-046 |
| Workspace mở nhưng kỳ không giữ dòng số liệu gốc | `sourceFacts = []` | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none` — không dựng filing giả | BR-TSX-047 |
| Workspace hiển thị giá trị thiếu | `status ≠ OK` | Hiện `—` kèm mã lý do ổn định — **không** phải `0` | BR-TSX-048 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| KPI row · chart · bảng | ALGO-TSX001-001 | Nạp 6 nguồn & dựng chuỗi chỉ tiêu theo kỳ |
| fromFilter · toFilter · certifiedOnlyFilter | ALGO-TSX001-002 | Lọc dải kỳ & tính Δ% kỳ trước (BR-TSX-006) |
| loadData (hợp nhất tập kỳ) | ALGO-TSX001-004 | Hợp nhất `sys/period.availablePeriods` + `insight/periods` (BR-TSX-009) |
| kpiExplainBtn | ALGO-TSX001-003 | Nạp thẻ Explain cho 1 chỉ tiêu |
| kpiDetailBtn · metricTable code | ALGO-TSX001-005 | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Từ kỳ | select | ✓ | `availablePeriods` (hợp nhất spine + insight) |
| F2 | Đến kỳ | select | ✓ | `availablePeriods` · BR-TSX-003 (`from ≤ to`) |
| F3 | Chỉ hiện kỳ đã chứng thực | checkbox | — | BR-TSX-005 · mặc định **tắt** |
| F4 | ROE | tile | — | `dupont.roe` (phân số → ×100) |
| F5 | ROIC | tile | — | `roic.roicPct` (đã là %) |
| F6 | Spread ROIC−WACC | tile | — | `roic.spreadPct` |
| F7 | Altman Z″ | tile | — | `zscore.z` + `zscore.vung` |
| F8 | Chart ROE (%) | series | — | `dupont.roe` ×100 |
| F9 | Chart ROIC (%) | series | — | `roic.roicPct` |
| F10 | Chart WACC (%) | series | — | `roic.waccPct` |
| F11 | Biên lợi nhuận ròng | table row | — | `dupont.profitMargin` ×100 |
| F12 | Vòng quay tài sản | table row | — | `dupont.assetTurnover` (hệ số) |
| F13 | Đòn bẩy tài chính | table row | — | `dupont.equityMultiplier` (hệ số) |
| F14 | EVA | table row | — | `roic.eva` (VND) |
| F15 | Trạng thái chứng thực | badge | — | `insight/periods.certStatus` |
| F16 | Chỉ tiêu khả dụng | list | — | `formulas/catalog` · chỉ `status = active` (BR-TSX-001) |

> ⚠ **Thang đo không thống nhất giữa các pack** — `dupont.roe`/`profitMargin` là **phân số**;
> `roic.roicPct`/`spreadPct` đã là **phần trăm**. UI phải nhân `scale` đúng từng dòng, nếu không
> sẽ hiện sai 100 lần. Bằng chứng: `uk.fn/fn.ctx/func/app/insight/insight_app_service.py`.

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Lọc dải kỳ | filter | `POST /api/v1/insight/*` (đọc lại) | LOADED | Đổi tập kỳ hiển thị |
| A2 | Xem thẻ giải thích | query | `POST /api/v1/insight/explain` | LOADED | Mở panel thẻ |
| A3 | Đóng thẻ giải thích | ui | — | explainOpen | Đóng panel |
| A4 | Ma trận chỉ tiêu | navigation | — | LOADED | `router.push('TSX002A', {from,to})` |
| A5 | So sánh kỳ | navigation | — | LOADED | `router.push('TSX003A', {from,to})` |
| A6 | Xuất dữ liệu | navigation | — | LOADED | `router.push('TSX001C', {from,to})` |
| A7 | Quy đổi đa tiền tệ | navigation | — | LOADED | `router.push('TSX001B', {from,to})` |
| A8 | Thử lại | retry | 6 nguồn | ERROR | LOADING → LOADED |
| A9 | Mở chi tiết chỉ tiêu | query | `POST /api/v1/insight/metric-detail` | LOADED | Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046…048 |

> Mọi nút đều gắn **command thật** (query hoặc navigation) — không có nút chỉ đổi trạng thái UI.

## §7 API / dữ liệu (DTO definitions)

> ⚠ **Không có** `/api/v1/tsx`. Nhóm TSX tiêu thụ 5 hệ thống có sẵn. Bằng chứng:
> `uk.core/config/api.py:77-86`, `uk.fn/fn.ctx/func/ws/insight/insight_web_service.py:57-124`.

### 7.1 Request DTO

```typescript
interface InsightRangeRequest {
  orgTaxId: string | null;
  from: string | null;   // periodId: 'YYYY-Qn' | 'YYYY-MM' | 'YYYY'
  to: string | null;
}

interface ExplainRequest {
  orgTaxId: string | null;
  formulaCode: string;   // '30' | '234' | '233' | '141'
  periodId: string | null;
}
```

### 7.2 Result DTO

```typescript
interface InsightPeriodStatus {
  periodId: string;
  readiness: string;        // 'Trống' | 'Đủ' | 'Thiếu'
  certStatus: string;       // 'Đã chốt' | 'Nháp' | 'Mở lại'
  dupontReady: boolean;
  certifiedBy: string | null;
  certifiedAt: string | null;
}

interface DupontPoint {
  periodId: string;
  missing: boolean;              // true = thiếu pack → toàn bộ số đo = null
  profitMargin: number | null;   // phân số
  assetTurnover: number | null;  // hệ số
  equityMultiplier: number | null;// hệ số
  roe: number | null;            // phân số
  certStatus: string;
}

interface RoicPoint {
  periodId: string;
  missing: boolean;
  nopat: number | null;
  investedCapital: number | null;
  roicPct: number | null;     // đã là %
  spreadPct: number | null;   // đã là %
  eva: number | null;         // VND
  waccPct: number | null;     // đã là %
  certStatus: string;
}

interface ZScorePoint {
  periodId: string;
  missing: boolean;
  x1: number | null; x2: number | null; x3: number | null; x4: number | null; x5: number | null;
  z: number | null;
  vung: string | null;        // 'An toàn' | 'Cảnh báo' | 'Nguy hiểm'
  certStatus: string;
}

interface ExplainCard {
  formulaCode: string;
  title: string;
  decisionLine: string;
  formula: string;
  inputs: {code: string; label: string; value: number | string | null}[];
  note: string;
  stubApp: boolean;           // BR-TSX-017
}

interface MetricCatalog {
  totalSlots: number;
  activeCount: number;
  metrics: {
    id: number; code: string; name: string; group: string;
    phase: string; status: string; version: string; feeds?: string[];
  }[];
  links?: {feedsDecision: string[]; setting: string[]};
}

interface PeriodSpine {
  periodId: string;
  periodLabel: string;
  asOf: string;
  grain: string;              // 'M' | 'Q' | 'Y'
  compareSpan: string;        // 'qoq' | 'yoy' | 'none'
  dataStatus: string;
  availablePeriods: string[];
}
```

### 7.3 Enums

```typescript
// readiness : 'Trống' | 'Đủ' | 'Thiếu'
// certStatus: 'Đã chốt' | 'Nháp' | 'Mở lại'
// metric.status: 'active' | 'frozen' | 'draft'   (BR-TSX-001/002)
// zscore.vung  : 'An toàn' | 'Cảnh báo' | 'Nguy hiểm'
// periodId     : 'YYYY-Qn' | 'YYYY-MM' | 'YYYY'
```


> **Metric Detail Workspace (dùng chung 8 màn TSX)** — hợp đồng đầy đủ:
> `POST /api/v1/insight/metric-detail` body `{orgTaxId, metricCode, periodId}` ⇒ `MetricDetailDto`
> (`metric` · `value` · `displayValue` · `dataStatus` · `provenanceStatus` · `certStatus` · `source` ·
> `history` · `comparisons` · `inputs` · `steps` · `sourceFacts` · `matrix` · `dependencies` ·
> `consistency` · `model` · `warnings`); registry chỉ tiêu: `GET /api/v1/insight/metrics`.
> Mã lỗi ổn định (HTTP 404): `METRIC_NOT_SUPPORTED` · `NO_DATA` · `PERIOD_NOT_FOUND`.
> 8 tab: Tổng quan · Lịch sử · **Biểu đồ** · Bảng đầu vào · Ma trận · Công thức · Dữ liệu nguồn · Provenance.
> Nhãn nằm ở bundle chung `.claude/screens/TSX/_shared/i18n/{vi,en}.json` (namespace `TSXMD_`) —
> chi tiết: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §13.
## §8 Empty / Error states

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi 6 nguồn | "Đang tải dữ liệu…" | skeleton + `role="status"` |
| `ERROR` (load) | 1 nguồn lỗi | "Không tải được chuỗi chỉ tiêu" + [Thử lại] | `role="alert"`, giữ màn |
| `EMPTY` | `visiblePeriods.length === 0` | "Chưa có kỳ dữ liệu trong dải đã chọn" | kèm hint chọn kỳ khác |
| Ô thiếu pack | `missing = true` | `—` + tooltip "Kỳ thiếu pack dữ liệu" | **không** hiển thị `0` |
| Không có thẻ Explain | `explainCode = ''` | "Chỉ số này chưa có thẻ giải thích trong InsightStore" | panel mở, nội dung thông báo |
| Lỗi thẻ Explain | `POST /explain` lỗi | "Không tải được thẻ giải thích" | panel giữ mở, `role="alert"` |
| Dải kỳ đảo | `from > to` | "Không tải được chuỗi chỉ tiêu" (validate range) | chặn lọc |
| Catalog rỗng | `activeMetrics.length === 0` | "Chưa có chỉ tiêu khả dụng trong catalog" | ẩn danh sách |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ⇄ (đổi bộ lọc)
   │                  │                │
   │                  └──error──▶ ERROR ◀──retry──┘
   └──────────────────────────────────────────────┘
```

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở, chưa gọi API |
| LOADING | 6 nguồn đang chạy song song |
| LOADED | Chuỗi chỉ tiêu + bảng + chart hiển thị |
| ERROR | Lỗi nạp — hiện panel lỗi + [Thử lại] |

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`. Trạng thái phụ: `explainOpen`,
> `explainLoading`, `explainError` (độc lập với state chính).

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| kpiTileRoe | `dupont.roe` | MetricSeries | ALGO-TSX001-001 | UC-TSX-001-001 |
| kpiTileRoic | `roic.roicPct` | MetricSeries | ALGO-TSX001-001 | UC-TSX-001-001 |
| kpiTileSpread | `roic.spreadPct` | MetricSeries | ALGO-TSX001-001 | UC-TSX-001-001 |
| kpiTileZscore | `zscore.z` · `zscore.vung` | MetricSeries | ALGO-TSX001-001 | UC-TSX-001-001 |
| chartSeries | `dupont.roe` · `roic.roicPct` · `roic.waccPct` | MetricSeries | ALGO-TSX001-001 | UC-TSX-001-001 |
| metricTable | 3 pack `insight/*` | MetricSeries | ALGO-TSX001-001 | UC-TSX-001-001 |
| fromFilter / toFilter | `availablePeriods` | PeriodSpine · PeriodStatus | ALGO-TSX001-002 | UC-TSX-001-002 |
| certifiedOnlyFilter | `periods[].certStatus` | PeriodStatus | ALGO-TSX001-002 | UC-TSX-001-002 |
| kpiExplainBtn | `explain` response | ExplainCard | ALGO-TSX001-003 | UC-TSX-001-004 |
| catalogList | `catalog.metrics` | MetricDefinition | ALGO-TSX001-001 | UC-TSX-001-001 |
| metricDetailWorkspace | `metric-detail.value` · `.comparisons` · `.history` · `.sourceFacts` | MetricDetailWorkspace | ALGO-TSX001-005 | UC-TSX-001-005 |

> Chi tiết: `domain/design.md` §6.1 (26 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — entry point + hierarchy + context |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F16) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A9) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (6 contract thật, không có endpoint bịa) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (4 states + trạng thái phụ Explain) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX001A_` |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — mọi nút gắn query hoặc navigation |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-3 (Time Spine) | Trục thời gian (kỳ, grain, kỳ so sánh) là khung xương của toàn màn | `sys-period.json` (`grain: 'Q'`, `compareSpan: 'qoq'`) |
| BC-5 (Performance KPIs) | 3 pack chỉ tiêu (DuPont · ROIC · Z-score) là nội dung đo lường của màn | `insight_app_service.py` (`_toDupont` · `_toRoic` · `_toZscore`) |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/001/a/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/001/a/tsx001.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX001A_*` (nhóm có nhiều variant → prefix kèm chữ cái variant).

```json
{
  "TSX001A_ACTION_COMPARE": "So sánh kỳ",
  "TSX001A_ACTION_EXPORT": "Xuất dữ liệu",
  "TSX001A_ACTION_FX": "Quy đổi đa tiền tệ",
  "TSX001A_ACTION_HINT": "Nguồn: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period",
  "TSX001A_ACTION_MATRIX": "Ma trận chỉ tiêu",
  "TSX001A_CATALOG_ACTIVE": "Chỉ tiêu khả dụng",
  "TSX001A_CATALOG_NONE": "Chưa có chỉ tiêu khả dụng trong catalog",
  "TSX001A_CERT_DRAFT": "Bản nháp",
  "TSX001A_CERT_FINAL": "Đã chốt",
  "TSX001A_CHART_ROE": "ROE (%)",
  "TSX001A_CHART_ROIC": "ROIC (%)",
  "TSX001A_CHART_WACC": "WACC (%)",
  "TSX001A_DETAIL_HINT": "Mở workspace chi tiết (giá trị · lịch sử · đầu vào · công thức · nguồn) của chỉ tiêu này.",
  "TSX001A_DETAIL_OPEN": "Chi tiết chỉ tiêu",
  "TSX001A_EMPTY": "Chưa có kỳ dữ liệu trong dải đã chọn",
  "TSX001A_EMPTY_HINT": "Chọn khoảng kỳ khác hoặc bỏ tắt \"Chỉ hiện kỳ đã chứng thực\".",
  "TSX001A_ERROR": "Không tải được chuỗi chỉ tiêu",
  "TSX001A_EXPLAIN_CLOSE": "Đóng thẻ giải thích",
  "TSX001A_EXPLAIN_ERROR": "Không tải được thẻ giải thích",
  "TSX001A_EXPLAIN_FORMULA": "Công thức",
  "TSX001A_EXPLAIN_INPUTS": "Đầu vào",
  "TSX001A_EXPLAIN_LOADING": "Đang tải thẻ giải thích…",
  "TSX001A_EXPLAIN_NOTE": "Ghi chú",
  "TSX001A_EXPLAIN_OPEN": "Xem thẻ giải thích",
  "TSX001A_EXPLAIN_STUB": "Số liệu mô phỏng theo contract backend",
  "TSX001A_FILTER_CERTIFIED_ONLY": "Chỉ hiện kỳ đã chứng thực",
  "TSX001A_FILTER_FROM": "Từ kỳ",
  "TSX001A_FILTER_TO": "Đến kỳ",
  "TSX001A_KPI_ROE": "ROE",
  "TSX001A_KPI_ROIC": "ROIC",
  "TSX001A_KPI_SPREAD": "Spread ROIC−WACC",
  "TSX001A_KPI_ZSCORE": "Altman Z″",
  "TSX001A_LOADING": "Đang tải dữ liệu…",
  "TSX001A_MISSING_VALUE": "Kỳ thiếu pack dữ liệu",
  "TSX001A_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX001A_NO_EXPLAIN": "Chỉ số này chưa có thẻ giải thích trong InsightStore",
  "TSX001A_NO_VALUE": "—",
  "TSX001A_RETRY": "Thử lại",
  "TSX001A_ROW_ASSET_TURNOVER": "Vòng quay tài sản",
  "TSX001A_ROW_EQUITY_MULTIPLIER": "Đòn bẩy tài chính",
  "TSX001A_ROW_EVA": "EVA",
  "TSX001A_ROW_PROFIT_MARGIN": "Biên lợi nhuận ròng",
  "TSX001A_ROW_ROE": "ROE",
  "TSX001A_ROW_ROIC": "ROIC",
  "TSX001A_ROW_SPREAD": "Spread ROIC−WACC",
  "TSX001A_ROW_ZSCORE": "Altman Z″",
  "TSX001A_SECTION_CHART": "Diễn biến theo kỳ",
  "TSX001A_SECTION_EXPLAIN": "Thẻ giải thích chỉ tiêu",
  "TSX001A_SECTION_KPI": "Chỉ số chính",
  "TSX001A_SECTION_TABLE": "Bảng chỉ tiêu theo kỳ",
  "TSX001A_SUBTITLE": "Chuỗi chỉ tiêu theo kỳ: DuPont · ROIC · Spread · EVA · Altman Z",
  "TSX001A_TAB_CHART": "Biểu đồ",
  "TSX001A_TAB_TABLE": "Bảng",
  "TSX001A_TITLE": "Workspace đa kỳ"
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| TSX-001b | **child (hierarchy)** | Quy đổi đa tiền tệ | `parentScreen: 'TSX001A'` |
| TSX-001c | **child (hierarchy)** | Xuất dữ liệu | `parentScreen: 'TSX001A'` |
| TSX-002a | **child (hierarchy)** | Ma trận chỉ tiêu × kỳ | `parentScreen: 'TSX001A'` |
| TSX-003a | **child (hierarchy)** | So sánh kỳ (YoY · TTM · CAGR) | `parentScreen: 'TSX001A'` |
| TSX-101a | **cross-link** | Metric yêu thích & dải kỳ mặc định (sidebar) | `router.push('/view/tsx/101/a')` |
| TSX-102a | **cross-link** | Period spine & horizon (sidebar) | `router.push('/view/tsx/102/a')` |
| GOV-001 | **producer** | Kỳ "Đã chốt" / "Nháp" đến từ chứng thực kỳ (T8) | `insight/periods.certStatus` |
| 8 màn TSX | **shared (component)** | Metric Detail Workspace — mở từ kpiDetailBtn · metricTable code, dùng **chung** 1 hợp đồng `metric-detail` | `MetricDetailWorkspace.vue` + `tsxMetricDetailState.ts` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX001B | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX001C | `[]` | `[]` | `['tsxRange','tsxMetrics']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX002A | `[]` | `[]` | `[]` | `TSX_DOMAIN_RESET.md` §6 |
| TSX003A | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |

### 14.3 Acceptance Criteria

#### AC-1: Nạp chuỗi chỉ tiêu

- **Given** người dùng mở `/view/tsx/001/a`
- **When** 6 nguồn trả về
- **Then** hiển thị 4 KPI tile (kỳ cuối có dữ liệu), chart 3 series, bảng 8 dòng × N cột kỳ.

#### AC-2: Kỳ thiếu pack

- **Given** kỳ `2026-Q1` có `missing = true`
- **Then** mọi ô của cột đó hiện `—` + tooltip "Kỳ thiếu pack dữ liệu", **không** hiện `0`.

#### AC-3: Đơn vị hiển thị

- **Given** `dupont.roe = 0.185` và `roic.roicPct = 14.27`
- **Then** hiển thị `18.50%` và `14.27%` (không phải `0.19%`).

#### AC-4: Thẻ Explain

- **Given** click [Xem thẻ giải thích] trên tile ROE
- **When** `POST /api/v1/insight/explain` trả về
- **Then** panel hiện công thức + đầu vào + ghi chú, kèm badge "Số liệu mô phỏng theo contract backend".

#### AC-5: Dải kỳ đảo

- **Given** chọn Từ = `2026-Q2`, Đến = `2025-Q1`
- **Then** hiện lỗi dải kỳ và không lọc sai.

#### AC-6: Lọc kỳ chưa chứng thực

- **Given** bật [Chỉ hiện kỳ đã chứng thực]
- **Then** chỉ còn `2024-Q4` (certStatus = "Đã chốt"); các kỳ "Nháp" bị loại khỏi chuỗi.


#### AC-7: Mở chi tiết chỉ tiêu từ entry point của màn

- **Given** đang ở TSX-001a
- **When** bấm kpiDetailBtn / metricTable code (click)
- **Then** mở Metric Detail Workspace với đúng `(metricCode, periodId)` của entry point;
  tab "Tổng quan" hiện giá trị + so sánh (kỳ trước · cùng kỳ năm trước) + trạng thái dữ liệu
  (hợp đồng chung `metric-detail` — dùng chung 8 màn TSX).

#### AC-8: Thiếu dữ liệu trong workspace ≠ 0

- **Given** kỳ thiếu pack dữ liệu
- **When** mở chi tiết chỉ tiêu của kỳ đó
- **Then** ô giá trị hiện `—` kèm lý do ổn định, **không** hiện `0`; Δ% hiện `—` khi
  mẫu số bằng 0 hoặc thiếu dữ liệu (BR-TSX-048).

#### AC-9: Không bịa dữ liệu nguồn

- **Given** kỳ **không** giữ dòng số liệu gốc (`sourceFacts = []`)
- **Then** tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*, badge provenance = `none`,
  và **không** hiện accession / filing URL giả (BR-TSX-047).