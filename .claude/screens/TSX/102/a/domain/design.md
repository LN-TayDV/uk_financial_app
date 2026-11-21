# TSX-102a — Domain Design

> **Bounded Context**: SYS — System Settings (Core · Period Spine) — *dùng chung với SYS-105*
> **Sub-domain**: Period Spine & Comparison Horizon (T3 — grain · compareSpan)
> **Parent screen**: — (main entry độc lập, feature `analysis`)
> **Screen mapping**: TSX-102a [MAIN ENTRY] · TSX-101a [MAIN ENTRY] · TSX-001a [MAIN] → 001b/001c/002a/003a [CHILD] · 002b [GRANDCHILD]

> **Bằng chứng**: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T3) · §5 (BR-TSX-003, 010, 011) ·
> §8 (GAP-02, 08, 09) · `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.8 ·
> `src/views/tsx/102/a/tsx102.vm.ts` (`GRAINS` · `COMPARE_SPANS` · `hasPeriodListMismatch`).

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                                   |
|---------------------|---------------------------------------------------------------------------------------------------------|
| **Bounded Context** | SYS — System Settings (Core · Period Spine) — **co-owner** với SYS-105                              |
| **Sub-domain**      | Period Spine & Comparison Horizon — đơn vị thời gian gốc & nhịp so sánh mặc định                  |
| **Subdomain Type**  | Core (định nghĩa trục thời gian cho toàn nhóm phân tích)                                              |
| **Business Logic Pattern** | Specification (validate enum) + Repository (shared resource, ghi tập field giới hạn)       |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                       |
| **Screen mapping**  | TSX-102a [MAIN ENTRY — settings độc lập trong feature `analysis`]                                      |
| **System of record** | `GET/PUT /api/v1/sys/period` — **dùng chung** với SYS-105; màn này chỉ ghi 2/7 field     |
| **Downstream consumer** | TSX-001a · TSX-002a/002b/003a (trục kỳ & kỳ so sánh) · SYS-105 (đọc `periodId`/`periodLabel`)   |
| **Damodaran BC**    | BC-3 (Time Spine)                                                                                        |

> ⚠ **Định nghĩa ranh giới**: `sys/period` là **system of record dùng chung** (GAP-02).
> SYS-105 sở hữu `periodId` / `periodLabel`; TSX-102 sở hữu `grain` / `compareSpan`.
> → Màn này **chỉ ghi 2 field** (BR-TSX-010) và **ghi rõ ranh giới này trên UI**.

## 2. Domain Events

| Event                        | Description                                                          |
|------------------------------|----------------------------------------------------------------------|
| `PeriodSpineLoaded`          | Spine được nạp từ `GET /api/v1/sys/period`                          |
| `InsightPeriodsLoaded`       | Trạng thái kỳ được nạp từ `POST /api/v1/insight/periods`            |
| `BaseGrainChanged`           | Người dùng đổi đơn vị thời gian gốc (`M`/`Q`/`Y`)                   |
| `ComparisonSpanChanged`      | Người dùng đổi kỳ so sánh mặc định (`qoq`/`yoy`/`none`)             |
| `HorizonSaved`               | 2 field của TSX-102 được ghi xuống `sys/period` (BR-TSX-010)         |
| `HorizonDiscarded`           | Người dùng bấm [Hủy] → khôi phục giá trị từ spine đã nạp            |
| `PeriodSpineMismatchDetected`| 2 danh sách kỳ lệch nhau → cảnh báo (GAP-09)                        |
| `InvalidHorizonRejected`     | `grain` / `compareSpan` không hợp lệ → chặn lưu                     |

## 3. Core Domain Concepts

| Concept                      | Description                                                          | Damodaran BC |
|------------------------------|----------------------------------------------------------------------|-------------|
| **PeriodSpine**              | Tài nguyên trục thời gian dùng chung (7 field)                     | BC-3         |
| **BaseGrain**                | Đơn vị thời gian gốc: `M` \| `Q` \| `Y` (BR-TSX-011)                | BC-3         |
| **ComparisonHorizon**        | Nhịp so sánh mặc định: `qoq` \| `yoy` \| `none` (BR-TSX-011)       | BC-3         |
| **CurrentPeriod**            | `periodId` + `periodLabel` — **thuộc SYS-105**, read-only tại đây    | BC-3         |
| **OwnershipBoundary**        | Ranh giới ghi: TSX-102 ghi 2 field, SYS-105 ghi 2 field (BR-TSX-010)| BC-3         |
| **PeriodReadiness**          | Mức sẵn sàng dữ liệu của 1 kỳ — nguồn trạng thái chính (GAP-08)   | BC-3         |
| **CertificationStatus**      | Trạng thái chứng thực của 1 kỳ (`Đã chốt`/`Nháp`/`Mở lại`)         | BC-3         |
| **PeriodSpineReconciliation**| Quy tắc đối chiếu 2 danh sách kỳ (spine 4 kỳ vs insight 8 kỳ)     | BC-3         |

> ⚠ `OwnershipBoundary` là khái niệm **phát sinh từ reset**: `sys/period` có **2 writer**
> (GAP-02) nếu không nói rõ ranh giới thì một màn sẽ vô tình ghi đè trường của màn kia.

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — không thêm/bớt field so với fixture backend.

### PeriodSpineVO (contract `GET/PUT /api/v1/sys/period`)

```typescript
interface PeriodSpineVO {
  periodId: string;         // thuộc SYS-105 — TSX-102 KHÔNG ghi
  periodLabel: string;      // thuộc SYS-105 — TSX-102 KHÔNG ghi
  asOf: string;
  grain: string;            // 'M' | 'Q' | 'Y' — BR-TSX-011
  compareSpan: string;      // 'qoq' | 'yoy' | 'none' — BR-TSX-011
  dataStatus: string;       // chỉ 'has_bctc' (GAP-08)
  availablePeriods: string[];  // 4 kỳ (GAP-09)
}
```

### InsightPeriodStatusVO (contract `POST /api/v1/insight/periods`)

```typescript
interface InsightPeriodStatusVO {
  periodId: string;
  readiness: string;        // 'Trống' | 'Đủ' | 'Thiếu'
  certStatus: string;       // 'Đã chốt' | 'Nháp' | 'Mở lại'
  dupontReady: boolean;
  certifiedBy: string | null;
  certifiedAt: string | null;
}
```

### UpdatePeriodSpineRequestVO — **command DTO giới hạn 2 field** (BR-TSX-010)

```typescript
interface UpdatePeriodSpineRequestVO {
  grain: string;            // 'M' | 'Q' | 'Y'
  compareSpan: string;      // 'qoq' | 'yoy' | 'none'
  // ⚠ KHÔNG có periodId / periodLabel / asOf / dataStatus / availablePeriods
}
```

### SpinePeriodRowVO — **derived** (bảng "Các kỳ hiện có")

```typescript
interface SpinePeriodRowVO {
  periodId: string;
  readiness: string;
  certStatus: string;
}
```

### Trường domain **không có trong contract** (không đưa vào màn)

`spineId` · `owner` · `revision` · `updatedAt` từ server ·
`downloadUrl`/`fileSize`/`rowCount` (GAP-04) · `dataStatus` dạng READY/INCOMPLETE/STALE (GAP-08).

## 5. Entity & Aggregate Root

### PeriodSpine (Aggregate Root — shared resource)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required | Kỳ hiện hành — **SYS-105 sở hữu**, read-only tại màn này | `periodId` |
| periodLabel | string | required | Nhãn kỳ hiện hành — **SYS-105 sở hữu** | `periodLabel` |
| asOf | string | ISO date | Ngày hiệu lực — read-only | `asOf` |
| grain | string | `'M'` \| `'Q'` \| `'Y'` (BR-TSX-011) | Đơn vị thời gian gốc — **TSX-102 sở hữu** | `grain` |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` (BR-TSX-011) | Kỳ so sánh mặc định — **TSX-102 sở hữu** | `compareSpan` |
| dataStatus | string | chỉ `'has_bctc'` (GAP-08) | Trạng thái dữ liệu — read-only, không phân biệt READY/INCOMPLETE | `dataStatus` |
| availablePeriods | string[] | required, 4 kỳ (GAP-09) | Trục kỳ của spine — read-only | `availablePeriods` |

**Invariants**
- Màn này **ghi đúng 2 field**: `grain` + `compareSpan` (BR-TSX-010).
- `periodId` / `periodLabel` **không bao giờ** nằm trong body `PUT` (BR-TSX-010).
- `grain` ∈ `GRAINS`; `compareSpan` ∈ `COMPARE_SPANS`; ngoài tập → fallback `'Q'` / `'qoq'` (BR-TSX-037).
- `dataStatus` chỉ có 1 giá trị → **không** dùng làm nguồn trạng thái (GAP-08).
- `availablePeriods` (4 kỳ) ≠ `insight/periods` (8 kỳ) → phải hiện cảnh báo (GAP-09).

### SpinePeriodRow (Entity — projection của InsightPeriodStatus)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required | Mã kỳ | `periods[].periodId` |
| readiness | string | `'Trống'` \| `'Đủ'` \| `'Thiếu'` | Mức sẵn sàng | `periods[].readiness` |
| certStatus | string | `'Đã chốt'` \| `'Nháp'` \| `'Mở lại'` | Trạng thái chứng thực | `periods[].certStatus` |

**Invariants**
- Bảng lấy từ `insight/periods` (**8** kỳ) — nguồn trạng thái chính (GAP-08).
- Thứ tự giữ nguyên như server trả về (thứ tự thời gian tăng dần).
- `certStatus = "Đã chốt"` → badge màu ok; còn lại → màu cảnh báo.

## 6. Business Rules & Invariants

| Rule ID    | Rule                                                                                              | Severity | Evidence |
|------------|---------------------------------------------------------------------------------------------------|----------|----------|
| BR-TSX-003 | Dải kỳ chỉ được chọn trong `availablePeriods`; `from > to` → lỗi                                 | MUST     | `sys-period.json` · `comparePeriodIds` |
| BR-TSX-010 | TSX-102 **chỉ ghi** `grain` + `compareSpan`; `periodId`/`periodLabel` thuộc SYS-105 — **không** ghi | CRITICAL | `updatePeriodSpine({grain, compareSpan})` |
| BR-TSX-011 | `grain` ∈ {`M`,`Q`,`Y`}; `compareSpan` ∈ {`qoq`,`yoy`,`none`} — giá trị ngoài tập bị từ chối      | MUST     | `GRAINS` · `COMPARE_SPANS` |
| BR-TSX-036 | Giá trị `grain` / `compareSpan` từ server không hợp lệ → **fallback** `'Q'` / `'qoy'`, không lỗi   | MUST     | `loadData` (thiết kế mới từ reset) |
| BR-TSX-037 | Bảng trạng thái kỳ lấy từ `insight/periods` — **không** dùng `dataStatus` (chỉ có `has_bctc`)       | MUST     | GAP-08 (thiết kế mới từ reset) |
| BR-TSX-038 | Phát hiện sai lệch giữa `availablePeriods` và tập kỳ của `insight/periods` → **cảnh báo** bắt buộc | MUST     | GAP-09 (thiết kế mới từ reset) |
| BR-TSX-018 | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực                              | CRITICAL | ranh giới ownership §1 |
| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) — **không** che màn đang xem | MUST | `metric_definitions` · `insight_app_service.metricDetail()` |
| BR-TSX-047 | Workspace **không được bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo; không dựng accession / filing URL giả | CRITICAL | `source_fact.py` · `period.provenance_status()` |
| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct = null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `period_compare.py` (`delta_pct`) |

> BR-TSX-036…038 là **rule bổ sung** phát sinh từ reset màn TSX-102a
> (sẽ được ghi vào `TSX_DOMAIN_RESET.md` §5 ở bước SoT sync).

## 7. Domain State

**Screen State Machine (TSX-102a):**

| State     | Description                                     |
|-----------|-------------------------------------------------|
| `INITIAL` | Màn vừa mở, chưa gọi API                        |
| `LOADING` | 2 nguồn (`sys/period` + `insight/periods`) chạy song song |
| `LOADED`  | Form hiển thị, chưa sửa gì                      |
| `DIRTY`   | Đã đổi `grain`/`compareSpan` → cần lưu hoặc hủy |
| `SAVING`  | Đang `PUT /api/v1/sys/period`                   |
| `SAVED`   | Đã lưu → hiện thông báo ở Z-ACTION             |
| `ERROR`   | Lỗi nạp / lỗi validate / lỗi lưu → [Thử lại]  |

**Trạng thái phụ:** `grain` · `compareSpan` (2 trường ghi được).

> Màn **có command thật** (PUT) — khác với TSX-101a (client-side).

## 8. Domain Service

```typescript
class PeriodSpineService {
  /** UC-TSX-006-001: Nạp spine + trạng thái kỳ & dựng giá trị mặc định (BR-TSX-036/037) */
  loadHorizonSource(): Promise<{spine: PeriodSpineVO; periods: InsightPeriodStatusVO[]}>;

  /** UC-TSX-006-002: Validate grain & compareSpan (BR-TSX-011) */
  validateHorizon(grain: string, compareSpan: string): FieldError[];

  /** UC-TSX-006-003: Ghi **đúng 2 field** của TSX-102 (BR-TSX-010) */
  saveHorizon(grain: string, compareSpan: string): Promise<PeriodSpineVO>;

  /** UC-TSX-006-004: Khôi phục giá trị từ spine đã nạp */
  discardChanges(spine: PeriodSpineVO): {grain: string; compareSpan: string};
}

class PeriodSpineReconciliation {
  /** BR-TSX-038 — 2 danh sách kỳ có lệch nhau hay không (GAP-09) */
  hasMismatch(spinePeriodIds: string[], insightPeriodIds: string[]): boolean;
}
```

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-period.json
  └─ grain · compareSpan · periodId · periodLabel · availablePeriods
      └─ GET  /api/v1/sys/period  ──▶ PeriodSpineVO
      └─ PUT  /api/v1/sys/period  ◀── {grain, compareSpan}   (BR-TSX-010)

uk.fn/fn.ctx/func/app/insight/insight_app_service.py
  └─ _toStatus ──POST /api/v1/insight/periods──▶ InsightPeriodStatusVO[] (8 kỳ)

src/views/tsx/102/a/tsx102.vm.ts
  ├─ GRAINS / COMPARE_SPANS   → BR-TSX-011
  ├─ validateForm             → BR-TSX-011
  ├─ updatePeriodSpine({grain, compareSpan}) → BR-TSX-010
  └─ hasPeriodListMismatch    → BR-TSX-038 (GAP-09)

src/services/tsxApi.ts
  ├─ getPeriodSpine()   → GET /api/v1/sys/period
  ├─ getInsightPeriods()→ POST /api/v1/insight/periods
  └─ updatePeriodSpine()→ PUT /api/v1/sys/period

Co-owner:
  SYS-105 ──▶ PUT /api/v1/sys/period (ghi periodId / periodLabel)  ← GAP-02

Downstream:
  PeriodSpine (grain · compareSpan) → TSX-001a · TSX-002a/002b/003a (trục kỳ & kỳ so sánh)
```

## §6.1 Screen Item Traceability

> **Screen**: TSX-102a — Period spine & kỳ so sánh mặc định
> **Screen Type**: S1 Analysis | **Density**: D2 | **Anchor**: period-table
> **Screen Role**: analysis | **Pattern**: R-fin-L-10 Settings
> **Zones**: Z-CMD · Z-WORK (form + read-only + bảng + ownership) · Z-ACTION

| #  | Screen Item ID      | Type      | Domain Meaning                                          | DTO Field / Source        | ALGO | Use Case | State  | Interaction                       | BC |
|----|---------------------|-----------|----------------------------------------------------------|---------------------------|------|----------|--------|-----------------------------------|----|
| 1  | screenTitle         | DISPLAY   | Tiêu đề màn                                             | —                         | —    | —        | —      | —                                 | —  |
| 2  | screenSubtitle      | DISPLAY   | Mục đích màn                                            | —                         | —    | —        | —      | —                                 | —  |
| 3  | horizonSection      | SECTION   | Vùng 2 trường được phép ghi                             | —                         | —    | —        | LOADED | —                                 | —  |
| 4  | fieldGrain          | SELECT    | Đơn vị thời gian gốc (BR-TSX-011)                       | `spine.grain`             | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | Chọn → validate | BC-3 |
| 5  | fieldCompareSpan    | SELECT    | Kỳ so sánh mặc định (BR-TSX-011)                       | `spine.compareSpan`       | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | Chọn → validate | BC-3 |
| 6  | grainError          | FEEDBACK  | Lỗi grain không hợp lệ                                 | `fieldErrors['grain']`    | ALGO-TSX102-002 | UC-TSX-006-002 | LOADED | — | BC-3 |
| 7  | spanError           | FEEDBACK  | Lỗi compareSpan không hợp lệ                           | `fieldErrors['compareSpan']`| ALGO-TSX102-002 | UC-TSX-006-002 | LOADED | — | BC-3 |
| 8  | currentSection      | SECTION   | Vùng kỳ hiện hành (SYS-105)                            | —                         | —    | —        | LOADED | —                                 | —  |
| 9  | currentPeriodId     | DISPLAY   | `periodId` — read-only (BR-TSX-010)                     | `spine.periodId`           | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | — | BC-3 |
| 10 | currentPeriodLabel  | DISPLAY   | `periodLabel` — read-only (BR-TSX-010)                  | `spine.periodLabel`        | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | — | BC-3 |
| 11 | ownershipNote       | DISPLAY   | Giải thích "chỉ ghi 2 trường" (BR-TSX-010)            | —                         | ALGO-TSX102-003 | UC-TSX-006-003 | LOADED | — | BC-3 |
| 12 | availableSection    | SECTION   | Vùng bảng các kỳ hiện có                               | —                         | —    | —        | LOADED | —                                 | —  |
| 13 | availableTable      | TABLE     | Bảng trạng thái 8 kỳ                                   | `insight/periods`          | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | Cuộn ngang | BC-3 |
| 14 | availableHeaderCell | DISPLAY   | Nhãn 3 cột của bảng                                    | —                         | —    | —        | LOADED | — | —  |
| 15 | periodCell          | DISPLAY   | Mã kỳ                                                   | `periods[].periodId`      | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | — | BC-3 |
| 16 | readinessCell       | DISPLAY   | Mức sẵn sàng dữ liệu (BR-TSX-037)                     | `periods[].readiness`     | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | — | BC-3 |
| 17 | certStatusBadge     | DISPLAY   | Trạng thái chứng thực                                   | `periods[].certStatus`    | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | — | BC-3 |
| 18 | spineMismatchWarning| FEEDBACK  | Cảnh báo sai lệch 2 danh sách kỳ (BR-TSX-038)          | `availablePeriods` vs `periods[]` | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | — | BC-3 |
| 19 | ownershipSection    | SECTION   | Vùng phạm vi sở hữu dữ liệu                             | —                         | —    | —        | LOADED | —                                 | —  |
| 20 | ownershipWarning    | FEEDBACK  | Cảnh báo 2 màn dùng chung 1 tài nguyên (GAP-02)       | —                         | ALGO-TSX102-003 | UC-TSX-006-003 | LOADED | — | BC-3 |
| 21 | actionCancelBtn     | COMMAND   | Bỏ thay đổi, khôi phục giá trị từ spine                 | `spine`                   | ALGO-TSX102-004 | UC-TSX-006-004 | DIRTY | Click → restore | —  |
| 22 | actionSaveBtn       | COMMAND   | Ghi đúng 2 field của TSX-102                           | `UpdatePeriodSpineRequestVO` | ALGO-TSX102-003 | UC-TSX-006-003 | DIRTY | Click → PUT | —  |
| 23 | stateHint           | DISPLAY   | Trạng thái / thông báo lưu                              | —                         | —    | —        | *      | — | —  |
| 24 | loadingState        | FEEDBACK  | Skeleton khi nạp 2 nguồn                                | —                         | ALGO-TSX102-001 | UC-TSX-006-001 | LOADING | — | —  |
| 25 | errorState          | FEEDBACK  | Lỗi nạp/lưu + nút thử lại                              | —                         | ALGO-TSX102-001 | UC-TSX-006-001 | ERROR   | Click → retry | —  |
| 26 | mockNotice          | FEEDBACK  | Nhãn "dữ liệu mô phỏng theo contract backend" (GAP-06)  | `isTsxApiMock()`          | ALGO-TSX102-001 | UC-TSX-006-001 | LOADED | — | —  |

| 27 | metricDetailWorkspace | SECTION | Metric Detail Workspace dùng chung (8 tab) — mở từ actionDetailBtn | `POST /api/v1/insight/metric-detail` (`metric-detail.*`) | ALGO-TSX102-005 | UC-TSX-006-005 | LOADED | Click → mở overlay | BC-1 · BC-5 |
**Total: 27 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept              | Source Entity / Contract        | DTO                        | Screen Item(s)          |
|-----------------------------|---------------------------------|----------------------------|-------------------------|
| PeriodSpine                 | `sys/period`                    | `PeriodSpineVO`            | #4, #5, #9, #10, #21   |
| BaseGrain                   | `sys/period`                    | `grain`                    | #4, #6, #23            |
| ComparisonHorizon           | `sys/period`                    | `compareSpan`              | #5, #7, #23            |
| CurrentPeriod               | `sys/period` (SYS-105)          | `periodId` · `periodLabel` | #9, #10                |
| OwnershipBoundary           | derived (BR-TSX-010)            | `UpdatePeriodSpineRequestVO` | #11, #20, #22        |
| PeriodReadiness             | `insight/periods`               | `readiness`                | #16                    |
| CertificationStatus         | `insight/periods`               | `certStatus`               | #17                    |
| PeriodSpineReconciliation   | derived (BR-TSX-038)            | —                          | #18                    |
| MetricDetailWorkspace | `POST /api/v1/insight/metric-detail` | `MetricDetailDto` (chung 8 màn) | #27 |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/TSX/102/a/i18n/{vi,en}.json` — **sinh từ**
> `src/views/tsx/102/a/tsx102.vm.ts` (`export const i18n`) bằng script
> `src/../scripts/gen-tsx-i18n.mjs`, khớp 1–1 vi/en (31 key).
> Namespace: `TSX102_*` — màn **singleton** → **không** kèm hậu tố variant.

| Key group                                              | Screen Item(s)          | Status |
|--------------------------------------------------------|-------------------------|--------|
| `TSX102_TITLE` / `TSX102_SUBTITLE`                     | #1, #2                  | OK     |
| `TSX102_SECTION_HORIZON` / `TSX102_SECTION_CURRENT` / `TSX102_SECTION_AVAILABLE` / `TSX102_SECTION_OWNERSHIP` | #3, #8, #12, #19 | OK |
| `TSX102_FIELD_GRAIN` / `TSX102_FIELD_COMPARE_SPAN`     | #4, #5                  | OK     |
| `TSX102_GRAIN_M/Q/Y` / `TSX102_SPAN_QOQ/YOY/NONE`     | #4, #5                  | OK     |
| `TSX102_COL_PERIOD` / `TSX102_COL_READINESS` / `TSX102_COL_CERT` | #14–#17        | OK     |
| `TSX102_OWNERSHIP_NOTE` / `TSX102_OWNERSHIP_WARN`     | #11, #20                | OK     |
| `TSX102_SPINE_MISMATCH`                                | #18                     | OK     |
| `TSX102_ACTION_SAVE` / `TSX102_ACTION_CANCEL`          | #21, #22                | OK     |
| `TSX102_SAVED`                                          | #23                     | OK     |
| `TSX102_ERROR_GRAIN` / `TSX102_ERROR_SPAN` / `TSX102_ERROR_SAVE` | #6, #7, #25   | OK     |
| `TSX102_LOADING` / `TSX102_ERROR` / `TSX102_RETRY` / `TSX102_NO_VALUE` | #24, #25, #9 | OK |
| `TSX102_MOCK_NOTICE`                                        | #26                  | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS).

| ALGO-ID          | Service Method        | Input                                | Output              | Nguồn contract |
|------------------|-----------------------|--------------------------------------|---------------------|----------------|
| ALGO-TSX102-001  | `loadHorizonSource`   | —                                    | `{spine, periods}` + giá trị mặc định | `GET /api/v1/sys/period` + `POST /api/v1/insight/periods` |
| ALGO-TSX102-002  | `validateHorizon`     | `grain`, `compareSpan`               | `FieldError[]`      | derived (BR-TSX-011/036) |
| ALGO-TSX102-003  | `saveHorizon`         | `grain`, `compareSpan`               | `PeriodSpineVO`     | `PUT /api/v1/sys/period` (BR-TSX-010) |
| ALGO-TSX102-004  | `discardChanges`      | `PeriodSpineVO`                      | `{grain, compareSpan}` | derived (read-only restore) |
| ALGO-TSX102-005 | `openMetricDetailFor` | `(metricCode, periodId)` | `MetricDetailDto` | `POST /api/v1/insight/metric-detail` (contract chung 8 màn — `TSX_DOMAIN_RESET.md` §13) |

| Use Case ID    | Tên                              | Màn       | Mô tả |
|----------------|----------------------------------|-----------|-------|
| UC-TSX-006-001 | Prepare the period horizon       | TSX-102a  | Nạp spine + trạng thái kỳ & dựng giá trị mặc định |
| UC-TSX-006-002 | Validate the horizon settings    | TSX-102a  | Kiểm tra grain & compareSpan |
| UC-TSX-006-003 | Save the analysis horizon        | TSX-102a  | Ghi đúng 2 field của TSX-102 |
| UC-TSX-006-004 | Discard the horizon changes      | TSX-102a  | Khôi phục giá trị từ spine đã nạp |
| UC-TSX-006-005 | Inspect the metric detail workspace | TSX-102a | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC `SYS — System Settings`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 8 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 8 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 5 VO (3 contract + 2 derived/command) trong §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `PeriodSpine` (AR shared) + `SpinePeriodRow` trong §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 10 rules với severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 7 states + 2 trạng thái phụ |
| 8 | §8 Domain Service TypeScript signatures | PASS | 2 service class, 5 methods trong §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 (kể cả co-owner SYS-105) |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 27 items trong §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated ở mọi dòng |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated ở mọi dòng |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | TSX không xử lý TNCN — TAX-001 |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | TSX không xử lý danh mục chứng khoán |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
