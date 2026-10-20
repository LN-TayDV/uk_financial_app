# TSX-002a — Entity Design

**Screen:** TSX-002a — Ma trận chỉ tiêu × kỳ
**Bounded Context:** TSX — Time Series Analytics (Core · Analysis Service)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.fn/fn.ctx/func/app/insight/insight_app_service.py` · `uk.core/fixtures/api_registry/sys-period.json`

---

## Value Objects

### InsightPeriodStatusVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required, `YYYY-Qn` \| `YYYY-MM` \| `YYYY` | Mã kỳ | `periods[].periodId` |
| readiness | string | `'Trống'` \| `'Đủ'` \| `'Thiếu'` | Mức sẵn sàng dữ liệu | `periods[].readiness` |
| certStatus | string | `'Đã chốt'` \| `'Nháp'` \| `'Mở lại'` | Trạng thái chứng thực | `periods[].certStatus` |
| dupontReady | boolean | — | Có pack DuPont hay không | `periods[].dupontReady` |
| certifiedBy | string \| null | — | Người chứng thực | `periods[].certifiedBy` |
| certifiedAt | string \| null | ISO 8601 | Thời điểm chứng thực | `periods[].certifiedAt` |

### MetricRowDefinitionVO — **derived** (`TSX_ROW_DEFS`)

| code | unit | scale | source | field | explainCode | Nhãn |
|------|------|-------|--------|-------|-------------|------|
| `#30.1` | `%` | **100** | `dupont` | `profitMargin` | `''` | Biên lợi nhuận ròng |
| `#30.2` | `x` | 1 | `dupont` | `assetTurnover` | `''` | Vòng quay tài sản |
| `#30.3` | `x` | 1 | `dupont` | `equityMultiplier` | `''` | Đòn bẩy tài chính |
| `#30` | `%` | **100** | `dupont` | `roe` | `30` | ROE |
| `#234` | `%` | 1 | `roic` | `roicPct` | `234` | ROIC |
| `#233` | `%` | 1 | `roic` | `spreadPct` | `233` | Spread ROIC−WACC |
| `#141` | `money` | 1 | `roic` | `eva` | `141` | EVA |
| `#257` | `score` | 1 | `zscore` | `z` | `''` | Altman Z″ |

> ⚠ `scale = 100` cho `#30.1` và `#30` vì `dupont.profitMargin` / `dupont.roe` là **phân số**.
> `#234` / `#233` có `scale = 1` vì `roic.roicPct` / `roic.spreadPct` **đã là %**.

### MatrixCellVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| value | number \| null | `null` = kỳ thiếu pack | Giá trị native (chưa scale) | 3 pack `insight/*` |
| level | `0` \| `1` \| `2` \| `3` | chuẩn hoá trong dòng | Mức tô | derived |
| missing | boolean | `true` ⇒ `value === null` | Kỳ thiếu pack | `pack[].missing` |

### MetricMatrixRowVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã dòng | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | `ROW_LABELS` trong VM |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| cells | MatrixCellVO[] | cùng độ dài `periodIds` | Các ô theo kỳ | derived |

### HeatLegendVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| levels | `{level, label}[]` | đúng 4 mức 0–3 | Chú giải mức tô | derived |
| note | string | required | "Chuẩn hoá trong từng dòng — không so sánh chéo" | derived |

### PeriodSpineVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required | Kỳ hiện hành (SYS-105) | `periodId` |
| periodLabel | string | required | Nhãn kỳ | `periodLabel` |
| asOf | string | ISO date | Ngày hiệu lực | `asOf` |
| grain | string | `'M'` \| `'Q'` \| `'Y'` | Đơn vị thời gian gốc | `grain` |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` | Kỳ so sánh mặc định | `compareSpan` |
| dataStatus | string | chỉ `'has_bctc'` | Trạng thái dữ liệu | `dataStatus` |
| availablePeriods | string[] | required | Danh sách kỳ khả dụng (4 kỳ) | `availablePeriods` |

### Trường **không có trong contract** (không đưa vào màn)

`heatmapScale` · `colorMap` · `metricSeriesId` · `savedViewId` (GAP-01) ·
`downloadUrl` / `fileSize` / `rowCount` (GAP-04).

---

## Entity (Aggregate Root — read-only projection)

### MetricMatrix

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodIds | string[] | required, sort theo trục thời gian | Trục kỳ đã lọc | derived |
| rows | MetricMatrixRowVO[] | required, đúng 8 dòng | Các dòng chỉ tiêu | derived |
| certStatusByPeriod | Map<string, string> | required | Badge chứng thực mỗi cột | `insight/periods.certStatus` |

**Invariants**
- Mọi dòng có `cells.length === periodIds.length`.
- `cells[i].value === null` ⟺ pack của kỳ `i` thiếu → **không** quy đổi thành `0` (BR-TSX-004).
- Mức tô chuẩn hoá **theo từng dòng** (BR-TSX-026):
  `ratio = (v − min) / (max − min)`; `< 0.25` → 0 · `< 0.5` → 1 · `< 0.75` → 2 · `≥ 0.75` → 3.
- `span === 0` (dòng không biến thiên) → **mọi** ô mức 2 (BR-TSX-027).
- Kỳ `readiness = "Trống"` **không** được đưa vào `periodIds`.
- `scale` phải khớp đơn vị native của pack — nếu không số hiện sai 100 lần.

### MetricRowDefinition (Entity — cấu hình dòng, dùng chung 4 màn)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required, unique | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| source | `'dupont'` \| `'roic'` \| `'zscore'` | required | Pack nguồn | `TSX_ROW_DEFS` |
| field | string | required | Tên field trong pack | `TSX_ROW_DEFS` |
| explainCode | string | `''` nếu chưa có thẻ | Mã công thức cho thẻ Explain | `TSX_ROW_DEFS` |

**Invariants**
- Thứ tự 8 dòng **cố định** cho TSX-001a · TSX-002a · TSX-002b · TSX-003a.
- `code` duy nhất trong danh sách.
- `explainCode` chỉ gán cho mã có thẻ thật: `30 · 234 · 233 · 141` (GAP-05).

---

## DTOs (SPEC §7 — contract thật)

### Request DTO

| DTO | Fields | Usage |
|-----|--------|-------|
| `InsightRangeRequest` | `orgTaxId: string \| null`, `from: string \| null`, `to: string \| null` | `POST /api/v1/insight/{dupont,roic,zscore}` (gọi không dải) |
| `InsightPeriodsRequest` | `orgTaxId: string \| null` | `POST /api/v1/insight/periods` |

### Response DTO

| DTO | Fields | Source |
|-----|--------|--------|
| `InsightPeriodStatus[]` | `periodId, readiness, certStatus, dupontReady, certifiedBy, certifiedAt` | `POST /api/v1/insight/periods` |
| `DupontPoint[]` | `periodId, missing, profitMargin, assetTurnover, equityMultiplier, roe, certStatus` | `POST /api/v1/insight/dupont` |
| `RoicPoint[]` | `periodId, missing, nopat, investedCapital, roicPct, spreadPct, eva, waccPct, certStatus` | `POST /api/v1/insight/roic` |
| `ZScorePoint[]` | `periodId, missing, x1..x5, z, vung, certStatus` | `POST /api/v1/insight/zscore` |
| `PeriodSpine` | `periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods` | `GET /api/v1/sys/period` |

> ⚠ **Không có request DTO ghi** cho màn này — TSX-002a là **read-only** (BR-TSX-018).

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|-------|-----------|----------------|
| `LOADING` | "Đang tải ma trận…" | 5 nguồn đang chạy song song |
| `ERROR` | "Không tải được ma trận chỉ tiêu" + [Thử lại] | 1 nguồn lỗi → màn dừng ở ERROR |
| `EMPTY` | "Chưa có kỳ nào trong dải đã chọn" | `visiblePeriods.length === 0` |
| ô thiếu pack | "Kỳ thiếu pack dữ liệu" | `missing = true` → `—` (BR-TSX-004) |
| ô không có giá trị | "—" | `null` → không phải `0` |
| kỳ chưa chứng thực | "Nháp" | `certStatus ≠ "Đã chốt"` (BR-TSX-005) |
| kỳ đã chứng thực | "Đã chốt" | `certStatus = "Đã chốt"` |

---

## Data Source

- **Ma trận:** `POST /api/v1/insight/{periods,dupont,roic,zscore}` (3 pack).
- **Trục kỳ:** `GET /api/v1/sys/period` — **hợp nhất** với `insight/periods` (GAP-09).
- **Định nghĩa dòng & thang đo:** `src/views/tsx/tsxSeries.ts` (`TSX_ROW_DEFS` · `buildTsxMetricRows`).
- **BC Reference:** BC-3 (Time Spine) · BC-5 (Performance KPIs).
- **Consumed by:** TSX-002b (biến động) · TSX-003a (so sánh kỳ) · TSX-001a (bảng phẳng) · GOV-001 (`certStatus`).
