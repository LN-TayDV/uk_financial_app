# TSX-002a — Ma trận chỉ tiêu × kỳ (Metric × period matrix)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Child Screen (Dashboard / Matrix)        |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | TSX-001a — Workspace đa kỳ               |
| **Menu**        | Phân tích đa kỳ → Workspace đa kỳ → Ma trận chỉ tiêu |
| **Persona chính** | CFO, KTT, Chuyên viên phân tích       |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-12 Dashboard / Matrix             |
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis Service) |
| **Damodaran BC** | BC-3 (Time Spine) · BC-5 (Performance KPIs) |
| **Route**       | `/view/tsx/002/a`                        |
| **API**         | `GET /api/v1/sys/period` · `POST /api/v1/insight/{periods,dupont,roic,zscore}` · `GET /api/v1/insight/sources` |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1, T2, T3, T8, **T9**) · §5 (BR-TSX-001…005) · **§5.2 (BR-TSX-039…045)** |

---

## §1 Mục đích

Trình bày **8 chỉ tiêu × N kỳ** dưới dạng **ma trận heatmap** để đọc **xu hướng từng chỉ tiêu**
trong 1 màn. Ba điểm khác biệt so với TSX-001a (bảng phẳng):

1. **Tô đậm 4 mức (0–3)** — mức tô được chuẩn hoá **trong từng dòng**, vì mỗi chỉ tiêu có thang đo
   riêng (%, hệ số, VND, điểm). Không bao giờ so sánh chéo giữa các dòng khác đơn vị.
2. **Badge chứng thực trên từng cột kỳ** — thấy ngay kỳ nào còn là "Nháp".
3. **Đường dẫn tới biến động** — nút [Xem biến động theo kỳ] mở TSX-002b.

> **P4 re-arch (2026-11-07) — D-03 (Period Comparison Workspace).** TSX/001 và TSX/002 trước đây là 2 screen
> riêng cùng làm 1 việc: **so sánh chỉ tiêu theo kỳ**. Chốt theo `audit/DUPLICATE_OVERLAP_REGISTER.md` **D-03**
> ("Review as one 'Period Comparison Workspace' with tabs") + `audit/DECISIONS.md` (gate CLOSED-on-evidence):
>
> - **1 workspace = TSX/001** (`TSX-001a` — "Workspace đa kỳ", 3 tầng KPI + chart + bảng kỳ × chỉ tiêu).
> - **TSX/002 (ma trận heatmap 8 chỉ tiêu × N kỳ) = TAB của workspace** — đặt tên tab **"Ma trận chỉ tiêu"**.
> - **TSX/002b (heatmap biến động) = TAB thứ 2** — **"Biến động theo kỳ"**.
> - **Entry point**: click tab trong TSX-001 → `/view/tsx/001/a?tab=matrix` | `?tab=variance`.
>   Deep-link dự phòng `/view/tsx/002/a` vẫn hợp lệ → mở TSX-001 ở tab tương ứng.
> - **Vì sao giữ 2 file SPEC:** khác biệt **nội dung** là thật (bảng phẳng vs heatmap 4 mức, badge chứng thực);
>   chỉ **vỏ screen** là trùng. Nên **gộp workspace, giữ nội dung tách**.
> - **Trace:** `SCREEN_MASTER/audit/DUPLICATE_OVERLAP_REGISTER.md` D-03, `LAYOUT_INVENTORY §2.2` (F-B-02).

## §2 User story

> Là **chuyên viên phân tích**, tôi muốn **quét nhanh toàn bộ chỉ tiêu theo chuỗi kỳ**,
> để **phát hiện ngay chỉ số nào đang suy giảm mà không phải mở từng bảng**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ TSX-001a → nút [Ma trận chỉ tiêu], hoặc deep-link `/view/tsx/002/a`.
- **Không** yêu cầu tham số bắt buộc — màn deep-link tự đủ.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/001/a?tab=matrix` → tab "Ma trận chỉ tiêu" (nội dung TSX-002a). Deep-link cũ `/view/tsx/002/a` giữ làm **đường dự phòng** → redirect sang tab trên |
| **Entry point** | Không — **tab của TSX-001a** (Period Comparison Workspace) |
| **Phân cấp** | `parentScreen: 'TSX001A'` — TSX-001a là **workspace chứa tab này**; **TSX-002b là tab thứ 2** (cùng workspace, không phải màn con của TSX-002a) |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` |
| **restoreOnBack** | `[]` — màn này không giữ bộ lọc của màn cha |

**Navigation detail (D-03 — tab của Period Comparison Workspace):**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001a | Click tab [Ma trận chỉ tiêu] | **TSX-001a, tab "Ma trận chỉ tiêu"** (nội dung = TSX-002a) | `router.push({name:'TSX001A', query:{from,to,tab:'matrix'}})` |
| TSX-002a (tab) | Click [Xem biến động theo kỳ] | **TSX-001a, tab "Biến động theo kỳ"** (nội dung = TSX-002b) | `router.push({name:'TSX001A', query:{from,to,tab:'variance'}})` |
| TSX-002a (tab) | Click [Quay lại Workspace đa kỳ] | TSX-001a (tab "Tổng quan") | `router.push({name:'TSX001A', query:{from,to,tab:'overview'}})` |

> `?from=&to=` được TSX-001a truyền xuống; TSX-002a đọc lại qua `applyRangeFromQuery()`
> (`src/views/tsx/tsxSeries.ts`) → ưu tiên giá trị URL, fallback về toàn bộ dải khả dụng.

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-12 Dashboard / Matrix — ma trận heatmap là thành phần chính,
> chú giải mức tô đặt ngay bên dưới. **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-12 Dashboard / Matrix.
**Phù hợp vì:** bản chất màn là **ma trận 2 chiều** (`chỉ tiêu × kỳ`) — pattern bảng-ma trận là
đúng bản chất, khác với pattern dashboard cột–biểu đồ.

> **P4 / D-03:** đây là **tab "Ma trận chỉ tiêu"** của **Period Comparison Workspace (TSX/001)** — không phải screen độc lập.
> Pattern giữ nguyên (ma trận 2 chiều) vì pattern mô tả **nội dung**, còn **vỏ screen** là tab của TSX-001.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle + [Từ kỳ] [Đến kỳ] + [Quay lại] + [Xem biến động theo kỳ] | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | Section **trạng thái dữ liệu** · Section ma trận (8 dòng × N cột) · Section chú giải mức tô · Section **nguồn & công thức** · Section **nguồn của kỳ** · Section **danh mục nguồn** | FP-01, FP-02 | Ma trận cuộn ngang |
| Z-ACTION | Bottom | Hint nguồn dữ liệu + [Quay lại Workspace đa kỳ] | FP-06 | — |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-12 Dashboard / Matrix)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ Ma trận chỉ tiêu × kỳ                              [← Quay lại][Xem biến động theo kỳ]│
│ Đọc nhanh xu hướng từng chỉ tiêu theo chuỗi kỳ                    [Từ ▾][Đến ▾]    │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ Trạng thái dữ liệu                                                                   │
│ [Dữ liệu mô phỏng] Số liệu là dữ liệu mô phỏng nội bộ — không phải số liệu thật.    │
│ Ma trận                                                                              │
│ ┌────────────────────┬─────────┬─────────┬─────────┬─────────┬─────────┐              │
│ │                    │2025-Q1  │2025-Q2  │2025-Q3  │2025-Q4  │2026-Q2  │              │
│ │                    │[Đã chốt]│[Nháp]   │[Nháp]   │[Nháp]   │[Nháp]   │              │
│ │                    │[Demo]   │[Demo]   │[Demo]   │[Demo]   │[Demo]   │              │
│ │ #30.1 Biên LN ròng │ 10.67%  │ 10.89%  │ 10.91%  │ 11.14%  │ 22.61%  │              │
│ │ #30.2 Vòng quay TS │  0.33×  │  0.34×  │  0.35×  │  0.36×  │  0.36×  │              │
│ │ #30.3 Đòn bẩy TC   │  2.37×  │  2.36×  │  2.35×  │  2.31×  │  2.27×  │              │
│ │ #30   ROE           │  8.42%  │  8.82%  │  9.00%  │  9.29%  │ 18.50%  │              │
│ │ #234  ROIC          │  4.64%  │  4.73%  │  4.81%  │  4.84%  │ 14.27%  │              │
│ │ #233  Spread        │ −6.51%  │ −6.42%  │ −6.34%  │ −6.31%  │  3.12%  │              │
│ │ #141  EVA           │−26,96tr │−27,19tr │−27,41tr │−28,15tr │  4,28tr │              │
│ │ #257  Altman Z″     │  5.79   │  5.74   │  5.69   │  5.67   │  5.65   │              │
│ └────────────────────┴─────────┴─────────┴─────────┴─────────┴─────────┘              │
│ Chú giải mức tô                                                                      │
│ ░ Thấp  ▒ Trung bình thấp  ▓ Trung bình cao  █ Cao                                     │
│ Mức tô được chuẩn hoá trong từng dòng — không so sánh chéo giữa các chỉ tiêu khác  │
│ đơn vị.                                                                               │
│ Nguồn & công thức (3 thẻ: DuPont · ROIC · Altman Z″)                                  │
│ ┌ DuPont ─────────────┐┌ ROIC · EVA ──────────┐┌ Altman Z-score ───────┐              │
│ │ Mô hình: DuPont 3 bước││ Mô hình: ROIC (Damodaran 2007)│ Mô hình: Altman Z″ (1995)││
│ │ Công thức: ROE = …   ││ Công thức: ROIC = EBIT×(1−t)/IC│ Công thức: Z = 3.25 + … ││
│ │ Tài liệu gốc: …      ││ Tài liệu gốc: Damodaran (2007)│ Tài liệu gốc: Altman (1995)││
│ │ Phạm vi: …           ││ Phạm vi: …             ││ Phạm vi: …              ││
│ │ Giới hạn: …          ││ Giới hạn: …            ││ Giới hạn: …             ││
│ └──────────────────────┘└──────────────────────┘└───────────────────────┘              │
│ Nguồn của kỳ                                                                         │
│ 2026-Q2  SEC EDGAR — XBRL company facts · Alphabet Inc. · US GAAP · USD · …          │
│ Danh mục nguồn                                                                       │
│ SEC_EDGAR_XBRL  SEC EDGAR — XBRL company facts (US GAAP) · US GAAP · USD · FY · …     │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│ Nguồn: /api/v1/insight/dupont · roic · zscore                       [← Quay lại]    │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 5 nguồn được gọi **song song** khi mount (`Promise.all`) — lỗi bất kỳ → ERROR.
- Kỳ `readiness = "Trống"` bị loại khỏi ma trận; kỳ `missing = true` giữ cột nhưng ô hiện `—`.
- Mức tô chuẩn hoá **theo từng dòng**: `ratio = (v − min) / (max − min)`;
  `< 0.25` → 0 · `< 0.5` → 1 · `< 0.75` → 2 · `≥ 0.75` → 3.
- Dòng có `max === min` → **tất cả** ô mức 2 (không phân biệt được).
- Cột kỳ hiện badge "Đã chốt" / "Nháp" theo `insight/periods.certStatus`.
- Cột kỳ hiện thêm badge **trạng thái dữ liệu** (`real` / `fixture` / `partial` / `empty`) — BR-TSX-039.
- Mỗi dòng hiện **nhãn mô hình** (từ `provenance.label`) — BR-TSX-041.
- Ô không có giá trị hiện `—` + tooltip **lý do** (mã ổn định dịch sang text) — BR-TSX-042.
- Dòng `#257` (Altman Z″) có tooltip là **vùng** (`SAFE`/`GREY`/`DISTRESS`) — BR-TSX-045.
- Bảng ma trận cuộn ngang (`overflow-x: auto`) khi nhiều kỳ.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| fromFilter | Z-CMD | select | ✓ | S | LOADED · `availablePeriods` |
| toFilter | Z-CMD | select | ✓ | S | LOADED · `availablePeriods` |
| backBtn | Z-CMD | [DES] | ✓ | S | always |
| actionVarianceBtn | Z-CMD | [PRI] | ✓ | S | LOADED |
| matrixSection | Z-WORK | section | ✓ | L | LOADED + ≥ 1 kỳ |
| matrixHeaderCell | Z-WORK | th | ✓ | S | mỗi cột kỳ |
| matrixPeriodBadge | Z-WORK | badge | ✓ | S | mỗi cột kỳ |
| matrixDataStatusBadge | Z-WORK | badge | ✓ | S | mỗi cột kỳ — BR-TSX-039 |
| matrixRowLabel | Z-WORK | th | ✓ | M | mỗi dòng chỉ tiêu |
| matrixModelLabel | Z-WORK | span | — | S | mỗi dòng — BR-TSX-041 |
| matrixCell | Z-WORK | td | ✓ | S | mỗi ô |
| matrixMissingCell | Z-WORK | td | — | S | `missing = true` (title = lý do) |
| dataStatusSection | Z-WORK | section | ✓ | M | LOADED |
| dataStatusBadge | Z-WORK | badge | ✓ | S | trạng thái tổng thể của dải kỳ |
| dataStatusNotice | Z-WORK | hint | ✓ | M | LOADED |
| legendSection | Z-WORK | section | ✓ | M | LOADED |
| legendSwatch | Z-WORK | swatch | ✓ | S | 4 mức |
| legendNote | Z-WORK | hint | ✓ | M | LOADED |
| provenanceSection | Z-WORK | section | ✓ | L | LOADED — 3 thẻ mô hình |
| provenanceModel / Formula / Source / Scope / Limitations | Z-WORK | dl | ✓ | M | mỗi pack |
| periodSourceSection | Z-WORK | section | ✓ | M | LOADED |
| periodSourceRow | Z-WORK | li | ✓ | M | mỗi kỳ — BR-TSX-040 |
| sourceCatalogSection | Z-WORK | section | — | M | LOADED + có nguồn ngoài |
| sourceCatalogRow | Z-WORK | li | — | M | mỗi nguồn trong danh mục |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR |
| emptyState | Z-WORK | empty | — | M | LOADED + 0 kỳ |
| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | mở bằng bấm 1 ô ma trận — *dùng chung 8 màn TSX* |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| mount | mount | `getPeriodSpine` + `getInsightPeriods` + `getDupontRange` + `getRoicRange` + `getZScoreRange` (song song) | ALGO-TSX002A-001 | INITIAL → LOADING → LOADED | TSX002A_LOADING |
| fromFilter / toFilter | change | set range | ALGO-TSX002A-002 | LOADED | — |
| matrixCell | render | `fmtValue(value, unit, scale)` | ALGO-TSX002A-002 | LOADED | TSX002A_NO_VALUE |
| matrixMissingCell | render | `cellTitle(code, cell, periodId)` → lý do / vùng | ALGO-TSX002A-005 | LOADED | TSX002A_REASON_* |
| matrixPeriodBadge | render | `certLabel(certStatus)` | ALGO-TSX002A-002 | LOADED | TSX002A_CERT_* |
| matrixDataStatusBadge | render | `dataStatusLabel(dataStatus)` | ALGO-TSX002A-005 | LOADED | TSX002A_DATA_* |
| matrixModelLabel | render | `provenance.label` | ALGO-TSX002A-005 | LOADED | — |
| dataStatusSection | render | `overallDataStatus` + `dataStatusNotice` | ALGO-TSX002A-005 | LOADED | TSX002A_DATA_NOTICE_* |
| provenanceSection | render | `packProvenance` (3 pack) | ALGO-TSX002A-005 | LOADED | TSX002A_PROV_* |
| periodSourceRow | render | `periodSources` | ALGO-TSX002A-005 | LOADED | TSX002A_SOURCE_* |
| sourceCatalogRow | render | `sourceCatalogView` (`GET /api/v1/insight/sources`) | ALGO-TSX002A-005 | LOADED | TSX002A_SOURCE_CATALOG_* |
| actionVarianceBtn | click | navigate | — | — | — |
| backBtn | click | navigate | — | — | — |
| retry | click | reload | ALGO-TSX002A-001 | LOADING → LOADED | TSX002A_RETRY |
| matrixCell (click) | click | `openMetricDetailFor(row.code, periodId)` → `POST /api/v1/insight/metric-detail` | ALGO-TSX002A-006 | mở Metric Detail Workspace (overlay) | TSX002A_DETAIL_HINT |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Kỳ thiếu pack | `missing = true` | Ô hiện `—` + tooltip, **không** phải `0` | BR-TSX-004 |
| Dòng không có biến thiên | `max === min` | Mọi ô cùng mức 2 | Chú giải ghi rõ chuẩn hoá theo dòng |
| Cột kỳ chưa chứng thực | `certStatus ≠ "Đã chốt"` | Badge "Nháp" trên header | BR-TSX-005 |
| Chỉ 3 pack có số liệu | backend chỉ có 3 pack (GAP-07) | 8 dòng cố định lấy từ 3 pack; metric khác không có dòng | DOMAIN_GAP-TSX-07 |
| `sys/period` (4 kỳ) ≠ `insight/periods` (8 kỳ) | 2 nguồn lệch nhau (GAP-09) | Dải kỳ = **hợp nhất** 2 nguồn | DOMAIN_GAP-TSX-09 |
| Kỳ `dataStatus = partial` | thiếu pack bắt buộc | Badge "Thiếu pack dữ liệu" + các ô liên quan hiện `—` kèm lý do | BR-TSX-039 |
| Kỳ `dataStatus = real` | nguồn ngoài đã xác minh | Badge "Dữ liệu thật" + nguồn, ngày công bố, chuẩn kế toán, đơn vị hiển thị ở section "Nguồn của kỳ" | BR-TSX-040 |
| `#257` trong catalog ≠ Z″ | catalog mô tả **EM Score** (GAP-10) | Nhãn dòng là **"Altman Z″"** + `modelId` hiển thị trong panel provenance | DOMAIN_GAP-TSX-10 |
| Chỉ tiêu không tính được vì lý do nghiệp vụ (vốn chủ âm · mẫu số 0 · thiếu EBIT) | `metrics[].status ≠ OK` | Ô hiện `—` + tooltip lý do **cụ thể** (không phải "thiếu dữ liệu" chung chung) | BR-TSX-042 |
| `GET /insight/sources` lỗi | danh mục nguồn không tải được | **Ẩn** section "Danh mục nguồn"; ma trận vẫn hiển thị bình thường (lỗi này không chặn màn) | BR-TSX-018 |
| Mở chi tiết chỉ tiêu nhưng kỳ **không giữ dòng số liệu gốc** | `sourceFacts = []` (demo seed) | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none`; **không** dựng filing/accession giả | BR-TSX-046 |
| Chỉ tiêu không có trong registry workspace | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi, ma trận phía dưới **không** bị ảnh hưởng | BR-TSX-046 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| matrixSection · fromFilter · toFilter | ALGO-TSX002A-001 | Nạp 5 nguồn & dựng tập kỳ khả dụng |
| matrixCell · matrixPeriodBadge · legendSection | ALGO-TSX002A-002 | Chuẩn hoá mức tô theo dòng & định dạng theo thang đo |
| dataStatusSection · matrixDataStatusBadge · matrixModelLabel · provenanceSection · periodSourceRow · matrixMissingCell (tooltip) | ALGO-TSX002A-005 | Công bố trạng thái dữ liệu, provenance mô hình, nguồn của kỳ & lý do ô rỗng |
| metricDetailWorkspace (mở từ ô ma trận) | ALGO-TSX002A-006 | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 1 endpoint, 8 tab |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Từ kỳ | select | ✓ | `availablePeriods` (hợp nhất spine + insight) |
| F2 | Đến kỳ | select | ✓ | `availablePeriods` · BR-TSX-003 (`from ≤ to`) |
| F3 | #30.1 Biên lợi nhuận ròng | table row | — | `dupont.profitMargin` (phân số → ×100) |
| F4 | #30.2 Vòng quay tài sản | table row | — | `dupont.assetTurnover` (hệ số) |
| F5 | #30.3 Đòn bẩy tài chính | table row | — | `dupont.equityMultiplier` (hệ số) |
| F6 | #30 ROE | table row | — | `dupont.roe` (phân số → ×100) |
| F7 | #234 ROIC | table row | — | `roic.roicPct` (đã là %) |
| F8 | #233 Spread ROIC−WACC | table row | — | `roic.spreadPct` (đã là %) |
| F9 | #141 EVA | table row | — | `roic.eva` (VND) |
| F10 | #257 Altman Z″ | table row | — | `zscore.z` (số thập phân) |
| F11 | Trạng thái chứng thực | badge | — | `insight/periods.certStatus` |
| F12 | Mức tô | swatch | — | derived — chuẩn hoá trong từng dòng |
| F13 | Trạng thái dữ liệu của kỳ | badge | — | `insight/periods[].dataStatus` — BR-TSX-039 |
| F14 | Nhãn mô hình của dòng | text | — | `provenance.label` (DuPont 3 bước · ROIC Damodaran 2007 · Altman Z″ 1995) |
| F15 | Công thức / Tài liệu gốc / Phạm vi / Giới hạn | dl | — | `provenance.{formula,source,scope,limitations}` — BR-TSX-041 |
| F16 | Nguồn của kỳ (nguồn · ngày công bố · chuẩn kế toán · đơn vị) | text | — | `periods[].source` — BR-TSX-040 |
| F17 | Lý do ô không có giá trị | tooltip | — | `metrics[].reason` (mã ổn định → text) — BR-TSX-042 |
| F18 | Vùng Altman | tooltip | — | `zscore[].zone` (`SAFE`/`GREY`/`DISTRESS`) — BR-TSX-045 |
| F19 | Danh mục nguồn ngoài (nguồn · chuẩn · đơn vị · tham số bắt buộc · giới hạn) | list | — | `GET /api/v1/insight/sources` |

> ⚠ **Quy ước thang đo (BR-TSX-043).** Mỗi dòng mang `scale` riêng trong `TSX_ROW_DEFS`
> (`src/views/tsx/tsxSeries.ts`), nhưng **giá trị** luôn bám quy ước chung:
> `dupont.profitMargin`/`roe` là **phân số** (`scale = 100` khi hiển thị);
> `roic.roicPct`/`spreadPct`/`waccPct` **đã là phần trăm** (`scale = 1`);
> `assetTurnover`/`equityMultiplier` là **hệ số**; `zscore.z` là **số thập phân**;
> `eva`/`nopat` là **VND**. Backend gửi kèm `metrics[x].value` + `unit` + `scale` để UI
> **không** tự đoán quy ước của từng pack.

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Nạp ma trận | query | `GET /api/v1/sys/period` + `POST /api/v1/insight/*` | mount / retry | LOADING → LOADED |
| A2 | Lọc dải kỳ | filter | — (lọc client-side trên tập đã nạp) | LOADED | Đổi tập cột kỳ |
| A3 | Xem biến động theo kỳ | navigation | — | LOADED | `router.push('TSX002B', {from,to})` |
| A4 | Quay lại Workspace đa kỳ | navigation | — | always | `router.push('TSX001A', {from,to})` |
| A5 | Thử lại | retry | 5 nguồn | ERROR | LOADING → LOADED |
| A6 | Xem danh mục nguồn | query | `GET /api/v1/insight/sources` | LOADED (mở section "Nguồn của kỳ") | Hiển thị nguồn khả dụng (SEC EDGAR · BCTC) — BR-TSX-040 |
| A7 | Mở chi tiết chỉ tiêu (ô ma trận) | query | `POST /api/v1/insight/metric-detail` | LOADED + ô có dữ liệu | Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046 |

## §7 API / dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface InsightRangeRequest {
  orgTaxId: string | null;
  from: string | null;
  to: string | null;
}
```

> Màn này gọi `POST /api/v1/insight/*` **không tham số dải** (`{}`) rồi lọc client-side,
> vì bộ lọc có thể đổi nhanh. Lọc dải dùng `comparePeriodIds` — **không** so sánh
> lexicographic thuần (kỳ `YYYY-Qn`).

### 7.2 Result DTO

```typescript
interface InsightPeriodStatus {
  periodId: string;
  readiness: string;        // 'Trống' | 'Đủ' | 'Thiếu'
  certStatus: string;       // 'Đã chốt' | 'Nháp' | 'Mở lại'
  dupontReady: boolean;
  certifiedBy: string | null;
  certifiedAt: string | null;
  dataStatus: TsxDataStatus;      // 'real' | 'fixture' | 'partial' | 'empty'
  source: TsxSourceRef | null;    // nguồn · ngày công bố · chuẩn kế toán · đơn vị
}

/** Một chỉ tiêu có trạng thái — `value` luôn bằng giá trị của khoá phẳng tương ứng. */
interface MetricDetail {
  value: number | null;
  status: 'OK' | 'NOT_APPLICABLE' | 'MISSING_INPUT' | 'ZERO_DENOMINATOR';
  reason: string | null;    // mã lý do ổn định (UI dịch theo mã)
  unit: 'ratio' | 'percent' | 'money' | 'score';
  scale: number;            // hệ số nhân khi hiển thị (100 cho phân số hiển thị thành %)
  method: string | null;    // ghi chú phương pháp (biến thể quick ratio, nguồn thuế …)
}

interface ModelProvenance {
  modelId?: string;         // DUPONT_3STEP · ROIC_DAMODARAN_2007 · ALTMAN_Z_DOUBLE_PRIME_1995
  label?: string;
  formula?: string;
  source?: string;          // tài liệu gốc
  scope?: string;           // phạm vi áp dụng
  limitations?: string;     // giới hạn diễn giải
  [key: string]: unknown;
}

interface DupontPoint {
  periodId: string; missing: boolean;
  profitMargin: number | null;   // phân số
  assetTurnover: number | null;  // hệ số
  equityMultiplier: number | null;// hệ số
  roe: number | null;            // phân số
  certStatus: string;
  metrics: Record<string, MetricDetail>;
  provenance: ModelProvenance;
  dataStatus: TsxDataStatus;
  source: TsxSourceRef | null;
}

interface RoicPoint {
  periodId: string; missing: boolean;
  nopat: number | null; investedCapital: number | null;
  roicPct: number | null; spreadPct: number | null; waccPct: number | null;
  eva: number | null;            // VND
  certStatus: string;
  metrics: Record<string, MetricDetail>;
  provenance: ModelProvenance;
  dataStatus: TsxDataStatus;
  source: TsxSourceRef | null;
}

interface ZScorePoint {
  periodId: string; missing: boolean;
  x1: number|null; x2: number|null; x3: number|null; x4: number|null; x5: number|null;
  z: number | null;              // số thập phân
  vung: string | null;           // nhãn tiếng Việt (contract cũ)
  zone: string;                  // 'SAFE' | 'GREY' | 'DISTRESS' | 'UNDEFINED'
  certStatus: string;
  metrics: Record<string, MetricDetail>;
  provenance: ModelProvenance;
  dataStatus: TsxDataStatus;
  source: TsxSourceRef | null;
}

interface TsxSourceRef {
  sourceId?: string; sourceLabel?: string; taxonomy?: string;
  accountingStandard?: string; currency?: string; periodGrain?: string;
  periodEnd?: string; fiscalYearLabel?: string;
  filedAt?: string | null; latestFiledAt?: string | null;
  accessionNumbers?: string[]; entityName?: string; cik?: string;
  tagMap?: Record<string, string>; valueBasis?: string;
}

/** Danh mục nguồn ngoài — `GET /api/v1/insight/sources` (read-only). */
interface TsxSourceDescriptor {
  sourceId: string;
  label: string;
  taxonomy: string;
  accountingStandard: string;
  currency: string;
  periodGrain: string;
  endpointTemplate: string;
  sourceReference: string;
  licenseNote: string;
  limitations: string;
  requiredParams: {name: string; type: string; required: boolean; note: string}[];
  mappedCodes: string[];
}

interface PeriodSpine {
  periodId: string; periodLabel: string; asOf: string;
  grain: string; compareSpan: string; dataStatus: string;
  availablePeriods: string[];
}
```

### 7.2.1 Metric Detail Workspace — `POST /api/v1/insight/metric-detail` (dùng chung 8 màn TSX)

> Hợp đồng đầy đủ: `.claude/screens/TSX/_shared/i18n` (nhãn) + `TSX_DOMAIN_RESET.md §13`
> (hợp đồng) + `func.dom.insight.metric_detail.MetricDetail.as_dict()` (nguồn chuẩn backend).

```typescript
interface MetricDetailRequest {
  orgTaxId: string | null;
  metricCode: string;      // '#30' · '#234' · '#233' · '#141' · '#257' · '#30.1' …
  periodId: string | null; // null ⇒ kỳ mới nhất có dữ liệu
}

interface MetricDetailDto {
  metric: {code; label; pack; field; unit; scale; displayUnit; modelId; description};
  periodId: string;
  value: MetricDetail;                  // {value, status, reason, unit, scale, method}
  displayValue: number | null;          // value × scale
  dataStatus: 'real' | 'fixture' | 'partial' | 'empty';
  provenanceStatus: 'verified' | 'partial' | 'none';
  certStatus: string;
  source: TsxSourceRef | null;
  history: MetricPointDto[];            // chuỗi kỳ (value · status · reason · grain)
  comparisons: MetricComparisonDto[];   // {PREVIOUS, YOY} — value · delta · deltaPct
  inputs: MetricInputDto[];             // dòng đầu vào (sourceTag · accession · derived)
  steps: MetricStepDto[];               // bước tính — giá trị do Domain tính sẵn
  sourceFacts: SourceFactDto[];         // dòng số liệu GỐC (accession · filed · filingUrl)
  matrix: {columns: string[]; rows: MatrixRowDto[]; cells: MatrixCellDto[]};
  dependencies: {dependsOn: string[]; dependents: string[]};
  consistency: {checkId; label; status: 'PASS'|'FAIL'|'SKIPPED'; expected; actual}[];
  model: ModelProvenance;
  warnings: string[];
}
```

> ⚠ Mã lỗi ổn định (HTTP 404, body `{code, message}`): `METRIC_NOT_SUPPORTED` · `NO_DATA` ·
> `PERIOD_NOT_FOUND`. UI **không** tự suy diễn lỗi — hiện đúng mã backend trả về.
> ⚠ `sourceFacts` **có thể rỗng** (demo seed) ⇒ `provenanceStatus = none` + cảnh báo; tuyệt đối
> không dựng filing/accession giả.

> **8 tab** của workspace (dùng chung 8 màn TSX): Tổng quan · Lịch sử · **Biểu đồ** ·
> Bảng đầu vào · Ma trận · Công thức · Dữ liệu nguồn · Provenance.
> Tab "Biểu đồ" dùng **đúng** chuỗi kỳ của tab "Lịch sử" (thiếu dữ liệu ⇒ vẽ khoảng trống,
> không nội suy `0`); bấm 1 điểm để mở đúng kỳ đó (`change-period`).

> ⚠ **Quy ước thang đo (BR-TSX-043).** `metrics[x].value` **bằng đúng** giá trị khoá phẳng;
> `metrics[x].scale` là hệ số nhân **khi hiển thị**. Cụ thể:
> `dupont.roe = 0.185` (phân số, `scale = 100` → 18.50%) còn
> `roic.roicPct = 14.27` (đã là phần trăm, `scale = 1`).
> UI **không** được tự đoán quy ước của từng pack.

### 7.3 Enums

```typescript
// readiness    : 'Trống' | 'Đủ' | 'Thiếu'
// certStatus   : 'Đã chốt' | 'Nháp' | 'Mở lại'
// HeatLevel    : 0 | 1 | 2 | 3
// TsxUnit      : '%' | 'x' | 'money' | 'score'
// TsxDataStatus: 'real' | 'fixture' | 'partial' | 'empty'
// MetricStatus : 'OK' | 'NOT_APPLICABLE' | 'MISSING_INPUT' | 'ZERO_DENOMINATOR'
// MetricUnit   : 'ratio' | 'percent' | 'money' | 'score'
// Zone (Altman): 'SAFE' | 'GREY' | 'DISTRESS' | 'UNDEFINED'
// Reason code  : MISSING_INPUT · PACK_INCOMPLETE · ZERO_DENOMINATOR · NOT_COMPARABLE ·
//                NEGATIVE_EQUITY · ZERO_EQUITY · NON_POSITIVE_ASSETS · NON_POSITIVE_REVENUE ·
//                NEGATIVE_INVESTED_CAPITAL · MISSING_EBIT · NO_WACC
```

## §8 Empty / Error states

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi 5 nguồn | "Đang tải ma trận…" | skeleton + `role="status"` |
| `ERROR` | 1 nguồn lỗi | "Không tải được ma trận chỉ tiêu" + [Thử lại] | `role="alert"` |
| `EMPTY` | `visiblePeriods.length === 0` | "Chưa có kỳ nào trong dải đã chọn" | ẩn ma trận, hiện empty |
| Ô thiếu pack | `missing = true` | `—` + tooltip "Kỳ thiếu pack dữ liệu" | **không** hiển thị `0` |
| Ô không có giá trị | `metrics[x].status ≠ OK` | `—` + tooltip **lý do cụ thể** (theo mã ổn định) | **không** phải `0` — BR-TSX-042 |
| Kỳ chưa chứng thực | `certStatus ≠ "Đã chốt"` | badge "Nháp" | BR-TSX-005 |
| Dữ liệu mô phỏng | `overallDataStatus = fixture` | banner "Số liệu là dữ liệu mô phỏng nội bộ — không phải số liệu thật" | BR-TSX-039 |
| Dữ liệu thật | `overallDataStatus = real` | banner "Dữ liệu thật từ nguồn công bố" + nguồn/ngày công bố/chuẩn kế toán/đơn vị | BR-TSX-040 |
| Thiếu pack ở một kỳ | `dataStatus = partial` | badge "Thiếu pack dữ liệu" + ô liên quan `—` kèm lý do | BR-TSX-039 |
| Kỳ không có dữ liệu | `dataStatus = empty` | cột kỳ rỗng + badge "Chưa có dữ liệu" | BR-TSX-039 |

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
| LOADING | 5 nguồn đang chạy song song |
| LOADED | Ma trận + chú giải hiển thị |
| ERROR | Lỗi nạp — panel lỗi + [Thử lại] |

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`.

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| matrixSection | 3 pack `insight/*` | MetricSeries | ALGO-TSX002A-001 | UC-TSX-002-001 |
| matrixCell | `dupont.roe` · `roic.roicPct` · … | MetricRow | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixCell (mức tô) | derived | HeatLevel | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixMissingCell | `missing = true` | MissingPackMark | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixPeriodBadge | `periods[].certStatus` | CertBadge | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixRowLabel | `TSX_ROW_DEFS` | MetricRowDefinition | ALGO-TSX002A-001 | UC-TSX-002-001 |
| fromFilter / toFilter | `availablePeriods` | PeriodSpine · PeriodStatus | ALGO-TSX002A-001 | UC-TSX-002-001 |
| legendSection | derived | HeatLegend | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixDataStatusBadge | `periods[].dataStatus` | DataStatus | ALGO-TSX002A-005 | UC-TSX-002-003 |
| dataStatusSection | `overallDataStatus` + `dataStatusNotice` | DataStatusBanner | ALGO-TSX002A-005 | UC-TSX-002-003 |
| matrixModelLabel | `provenance.label` | ModelProvenance | ALGO-TSX002A-005 | UC-TSX-002-003 |
| provenanceSection | `provenance.{modelId,formula,source,scope,limitations}` | ModelProvenance | ALGO-TSX002A-005 | UC-TSX-002-003 |
| periodSourceRow | `periods[].source` | SourceDescriptor | ALGO-TSX002A-005 | UC-TSX-002-003 |
| matrixMissingCell (tooltip) | `metrics[x].reason` | MetricStatus · ReasonCode | ALGO-TSX002A-005 | UC-TSX-002-003 |
| matrixCell (vùng Altman) | `zscore[].zone` | AltmanZone | ALGO-TSX002A-005 | UC-TSX-002-003 |
| sourceCatalogRow | `GET /api/v1/insight/sources` | SourceDescriptor | ALGO-TSX002A-005 | UC-TSX-002-003 |
| metricDetailWorkspace | `metric-detail.metric` · `.value` · `.comparisons` · `.history` · `.inputs` · `.steps` · `.sourceFacts` · `.matrix` · `.consistency` · `.model` | MetricDetail | ALGO-TSX002A-006 | UC-TSX-002-004 |

> Chi tiết: `domain/design.md` §6.1 (30 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy + context + deep-link |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F19) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A6) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (5 contract thật + `GET /insight/sources`; DTO có `dataStatus` · `source` · `metrics` · `provenance` · `zone`) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (4 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX002A_` |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — 2 nút navigation + 1 retry + 1 query read-only (`GET /insight/sources`) |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-3 (Time Spine) | Trục cột của ma trận là chuỗi kỳ; badge chứng thực cho biết kỳ nào đã khóa số liệu | `sys-period.json` · `insight/periods.certStatus` |
| BC-5 (Performance KPIs) | 8 dòng là 8 chỉ tiêu của 3 pack `insight/*` | `insight_app_service.py` (`_toDupont` · `_toRoic` · `_toZscore`) |
| BC-5 (Performance KPIs) | Provenance công bố công thức · tài liệu gốc · phạm vi · giới hạn cho từng pack | `model_provenance.py` (`DUPONT_3STEP` · `ROIC_DAMODARAN_2007` · `ALTMAN_Z_DOUBLE_PRIME_1995`) |
| BC-1 (Financials) | Trạng thái dữ liệu + nguồn của kỳ (nguồn · ngày công bố · chuẩn kế toán · đơn vị) | `insight_app_service.py` (`dataStatus` · `source`) · `sources/sec_edgar.py` |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/002/a/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/002/a/tsx002.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX002A_*`.

```json
{
  "TSX002A_ACTION_HINT": "Nguồn: /api/v1/insight/dupont · roic · zscore",
  "TSX002A_ACTION_VARIANCE": "Xem biến động theo kỳ",
  "TSX002A_BACK": "Quay lại Workspace đa kỳ",
  "TSX002A_CERT_DRAFT": "Nháp",
  "TSX002A_CERT_FINAL": "Đã chốt",
  "TSX002A_DATA_EMPTY": "Chưa có dữ liệu",
  "TSX002A_DATA_FIXTURE": "Dữ liệu mô phỏng",
  "TSX002A_DATA_NOTICE_EMPTY": "Chưa có số liệu cho dải kỳ đang chọn.",
  "TSX002A_DATA_NOTICE_FIXTURE": "Số liệu là **dữ liệu mô phỏng nội bộ** — không phải số liệu thật của doanh nghiệp.",
  "TSX002A_DATA_NOTICE_PARTIAL": "Một số kỳ thiếu pack dữ liệu bắt buộc — các ô liên quan hiển thị “—” kèm lý do.",
  "TSX002A_DATA_NOTICE_REAL": "Số liệu lấy từ nguồn ngoài đã xác minh (SEC EDGAR — XBRL company facts).",
  "TSX002A_DATA_PARTIAL": "Thiếu pack dữ liệu",
  "TSX002A_DATA_REAL": "Dữ liệu thật",
  "TSX002A_DETAIL_HINT": "Mở workspace chi tiết của chỉ tiêu tại kỳ của ô đang bấm.",
  "TSX002A_DETAIL_OPEN": "Chi tiết chỉ tiêu",
  "TSX002A_EMPTY": "Chưa có kỳ nào trong dải đã chọn",
  "TSX002A_ERROR": "Không tải được ma trận chỉ tiêu",
  "TSX002A_FILTER_FROM": "Từ kỳ",
  "TSX002A_FILTER_TO": "Đến kỳ",
  "TSX002A_LEGEND_HIGH": "Cao",
  "TSX002A_LEGEND_LOW": "Thấp",
  "TSX002A_LEGEND_MEDIUM_HIGH": "Trung bình cao",
  "TSX002A_LEGEND_MEDIUM_LOW": "Trung bình thấp",
  "TSX002A_LEGEND_NOTE": "Mức tô được chuẩn hoá **trong từng dòng** — không so sánh chéo giữa các chỉ tiêu khác đơn vị.",
  "TSX002A_LOADING": "Đang tải ma trận…",
  "TSX002A_MISSING": "Kỳ thiếu pack dữ liệu",
  "TSX002A_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX002A_NO_VALUE": "—",
  "TSX002A_PACK_DUPONT": "DuPont",
  "TSX002A_PACK_ROIC": "ROIC · EVA",
  "TSX002A_PACK_ZSCORE": "Altman Z-score",
  "TSX002A_PROV_FORMULA": "Công thức",
  "TSX002A_PROV_LIMITATIONS": "Giới hạn diễn giải",
  "TSX002A_PROV_MODEL": "Mô hình",
  "TSX002A_PROV_SCOPE": "Phạm vi áp dụng",
  "TSX002A_PROV_SOURCE": "Tài liệu gốc",
  "TSX002A_REASON_MISSING_EBIT": "Thiếu EBIT",
  "TSX002A_REASON_MISSING_INPUT": "Thiếu dữ liệu đầu vào",
  "TSX002A_REASON_NEGATIVE_EQUITY": "Vốn chủ âm — chỉ tiêu không áp dụng",
  "TSX002A_REASON_NEGATIVE_INVESTED_CAPITAL": "Vốn đầu tư không dương",
  "TSX002A_REASON_NON_POSITIVE_ASSETS": "Tổng tài sản không dương",
  "TSX002A_REASON_NON_POSITIVE_REVENUE": "Doanh thu không dương",
  "TSX002A_REASON_NOT_COMPARABLE": "Không so sánh được",
  "TSX002A_REASON_NO_WACC": "Chưa có tham số WACC",
  "TSX002A_REASON_PACK_INCOMPLETE": "Kỳ thiếu pack dữ liệu bắt buộc",
  "TSX002A_REASON_ZERO_DENOMINATOR": "Mẫu số bằng 0 — không chia được",
  "TSX002A_REASON_ZERO_EQUITY": "Vốn chủ bằng 0 — không chia được",
  "TSX002A_RETRY": "Thử lại",
  "TSX002A_SECTION_DATA_STATUS": "Trạng thái dữ liệu",
  "TSX002A_SECTION_LEGEND": "Chú giải mức tô",
  "TSX002A_SECTION_MATRIX": "Ma trận",
  "TSX002A_SECTION_PROVENANCE": "Nguồn & công thức",
  "TSX002A_SECTION_SOURCE_CATALOG": "Danh mục nguồn",
  "TSX002A_SOURCE_CATALOG_LICENSE": "Điều kiện sử dụng",
  "TSX002A_SOURCE_CATALOG_LIMITATIONS": "Giới hạn của nguồn",
  "TSX002A_SOURCE_CATALOG_MAPPED": "Số mã chỉ tiêu đã ánh xạ",
  "TSX002A_SOURCE_CATALOG_PARAMS": "Tham số bắt buộc",
  "TSX002A_SOURCE_CURRENCY": "Đơn vị tiền tệ",
  "TSX002A_SOURCE_ENTITY": "Doanh nghiệp",
  "TSX002A_SOURCE_FILED_AT": "Ngày công bố",
  "TSX002A_SOURCE_OF_PERIOD": "Nguồn của kỳ",
  "TSX002A_SOURCE_PERIOD_END": "Kỳ báo cáo",
  "TSX002A_SOURCE_STANDARD": "Chuẩn kế toán",
  "TSX002A_SUBTITLE": "Đọc nhanh xu hướng từng chỉ tiêu theo chuỗi kỳ",
  "TSX002A_TITLE": "Ma trận chỉ tiêu × kỳ",
  "TSX002A_ZONE_DISTRESS": "Nguy hiểm",
  "TSX002A_ZONE_GREY": "Cảnh báo",
  "TSX002A_ZONE_SAFE": "An toàn",
  "TSX002A_ZONE_UNDEFINED": "Chưa xác định"
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| TSX-001a | **parent (hierarchy)** | Workspace đa kỳ — nút [Ma trận chỉ tiêu] | `parentScreen: 'TSX001A'` |
| TSX-002b | **child (hierarchy)** | Biến động theo kỳ | `parentScreen: 'TSX002A'` |
| TSX-003a | **cross-link** | So sánh kỳ (YoY · TTM · CAGR) — cùng nguồn 3 pack | `router.push('TSX003A', {from,to})` |
| GOV-001 | **producer** | `certStatus` của từng kỳ | `insight/periods.certStatus` |
| 7 màn TSX còn lại | **shared (component)** | Metric Detail Workspace — mở từ ô ma trận, dùng **chung** 1 hợp đồng `metric-detail` | `MetricDetailWorkspace.vue` + `tsxMetricDetailState.ts` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX001B | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX001C | `[]` | `[]` | `['tsxRange','tsxMetrics']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX002A | `[]` | `[]` | `[]` | `TSX_DOMAIN_RESET.md` §6 |
| TSX003A | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |

### 14.3 Acceptance Criteria

#### AC-1: Ma trận đủ 8 dòng

- **Given** mở `/view/tsx/002/a`
- **Then** ma trận có **8 dòng** (`#30.1` `#30.2` `#30.3` `#30` `#234` `#233` `#141` `#257`)
  và N cột kỳ.

#### AC-2: Mức tô chuẩn hoá theo dòng

- **Given** dòng `#234 ROIC` có giá trị 4.64 → 14.27
- **Then** ô 14.27 là mức 3, ô 4.64 là mức 0 — **không** so sánh với dòng `#30 ROE`.

#### AC-3: Thang đo đúng

- **Given** `dupont.roe = 0.0929` và `roic.roicPct = 4.84`
- **Then** hiển thị `9.29%` và `4.84%`.

#### AC-4: Kỳ thiếu pack

- **Given** kỳ `2026-Q1` có `missing = true`
- **Then** ô hiện `—` + tooltip "Kỳ thiếu pack dữ liệu", **không** hiện `0`.

#### AC-5: Badge chứng thực

- **Given** kỳ `2025-Q1` có `certStatus = "Đã chốt"`, các kỳ khác là "Nháp"
- **Then** header hiện badge "Đã chốt" / "Nháp" tương ứng.

#### AC-6: Điều hướng 2 chiều

- **Given** đang ở TSX-002a với dải `2025-Q1 → 2025-Q4`
- **When** bấm [Xem biến động theo kỳ] → TSX-002b nhận `?from=2025-Q1&to=2025-Q4`
- **When** bấm [Quay lại Workspace đa kỳ] → TSX-001a nhận `?from=2025-Q1&to=2025-Q4`.

#### AC-7: Mở chi tiết chỉ tiêu từ ô ma trận

- **Given** đang ở TSX-002a, dòng `#234 ROIC`, cột `2025-Q1`
- **When** bấm ô `4.64`
- **Then** mở Metric Detail Workspace với `metric.code = "#234"`, `periodId = "2025-Q1"`,
  tab "Tổng quan" hiện giá trị + so sánh (kỳ trước · cùng kỳ năm trước) + trạng thái dữ liệu.

#### AC-8: Thiếu dữ liệu trong workspace ≠ 0

- **Given** kỳ `2026-Q1` thiếu pack dữ liệu
- **When** mở chi tiết chỉ tiêu của kỳ đó
- **Then** ô giá trị hiện `—` kèm lý do ổn định, **không** hiện `0`; Δ% hiện `—` khi mẫu số bằng 0
  hoặc thiếu dữ liệu (BR-TSX-006).

#### AC-9: Không bịa dữ liệu nguồn

- **Given** kỳ demo **không** giữ dòng số liệu gốc (`sourceFacts = []`)
- **Then** tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*, badge provenance = `none`,
  và **không** hiện accession / filing URL giả.
