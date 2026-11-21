# SYS-105 — Domain Design

> **Bounded Context**: SYS — System Configuration (shared platform: DAT · FRM · GOV · SYS)
> **Sub-domain**: Current Analysis Period (C4)
> **Parent screen**: SYS-101 (entry point của nhóm SYS) — màn con, mở bằng route riêng (R-NAV-02)
> **Screen mapping**: SYS-101 → SYS-105 · **quan hệ spine** với TSX-102 (cùng họ kỳ)

> **Bằng chứng**: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C4), §4, §5, §7 ·
> `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §2, §4.5, §5, §6.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                       |
|---------------------|----------------------------------------------------------------------------------------------|
| **Bounded Context** | SYS — System Configuration (shared platform)                                                  |
| **Sub-domain**      | Current Analysis Period (C4) — ngữ cảnh toàn cục cho mọi màn insight                        |
| **Subdomain Type**  | Generic (hạ tầng dùng chung)                                                                  |
| **Business Logic Pattern** | Transaction Script (form save) + Query (period spine)                                  |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                          |
| **Screen mapping**  | SYS-101 → SYS-105 (child)                                                                    |
| **Downstream consumer** | HOME / CFO-* / FORM-* / CF-* / APAR-* / DATA-* — tải lại theo `periodId`                |
| **Damodaran BC**    | BC-1 (Data Sources)                                                                           |

> ⚠ **Đã sửa so với bản cũ**:
> 1. BC cũ ghi `Settings (Supporting — Generic)` → chuẩn **SYS — System Configuration**.
> 2. Contract `availablePeriods` là `string[]` (không phải `PeriodVO[]`) → nhãn được **parse từ id**.
> 3. `annualDeadline` **không có trong contract** → bỏ khỏi form MVP (GAP-06).

---

## 2. Domain Events

| Event                    | Description                                                        |
|--------------------------|--------------------------------------------------------------------|
| `CurrentPeriodLoaded`    | Kỳ phân tích hiện hành + danh sách kỳ khả dụng được nạp            |
| `CurrentPeriodSaved`     | Kỳ phân tích mới được ghi lại                                       |
| `GlobalPeriodChanged`    | Phát sự kiện toàn cục → các màn insight tải lại dữ liệu             |

---

## 3. Core Domain Concepts

| Concept                | Description                                                       | Damodaran BC |
|------------------------|-------------------------------------------------------------------|-------------|
| **CurrentPeriod**      | Kỳ phân tích đang chọn — ngữ cảnh toàn cục của hệ thống          | BC-1        |
| **PeriodCatalog**      | Danh sách kỳ khả dụng (do backend trả về)                         | BC-1        |
| **PeriodGrain**        | Độ mịn kỳ: `Q` (quý) | `M` (tháng) | `Y` (năm)                    | BC-1        |
| **CompareSpan**        | Khoảng so sánh mặc định (ví dụ `qoq`)                              | BC-1        |
| **DataReadiness**      | Trạng thái sẵn sàng dữ liệu của kỳ (READY / INCOMPLETE / STALE)   | BC-1        |
| **PeriodSpine**        | Trục kỳ dùng chung giữa SYS-105 và TSX-102                        | BC-1        |

---

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — `uk.core/fixtures/api_registry/sys-period.json`.

### PeriodSettingsVO (contract)

```typescript
interface PeriodSettingsVO {
  periodId: string;         // "2026-Q2" — BR-SYS105-01
  periodLabel: string;      // "Quý II/2026" (server cung cấp cho kỳ hiện tại)
  asOf: string;             // "2026-06-30" — ngày chốt dữ liệu
  grain: string;            // "Q"
  compareSpan: string;      // "qoq"
  dataStatus: string;       // "has_bctc" — chuẩn hoá sang DataReadiness
  availablePeriods: string[];  // ["2026-Q1","2026-Q2","2026-Q3","2026-06"]
}
```

### DataReadinessVO (enum chuẩn hoá)

```typescript
type DataReadiness = 'READY' | 'INCOMPLETE' | 'STALE' | 'UNKNOWN';
// Ánh xạ: 'has_bctc' → READY; 'incomplete' → INCOMPLETE; 'stale' → STALE; khác → UNKNOWN
// ⚠ GAP-05 — contract chỉ có 1 giá trị 'has_bctc' → 3 trạng thái chưa kiểm chứng được.
```

### PeriodLabelVO (parse từ id — GAP-08)

```typescript
/** "2026-Q2" → "Q2/2026" · "2026-06" → "06/2026" · id lạ → trả về nguyên id. */
function periodLabel(periodId: string): string;
```

---

## 5. Entity & Aggregate Root

### CurrentPeriod (Aggregate Root)

> Single-tenant; không có `companyId` trong context.

```typescript
class CurrentPeriod {
  periodId: string;              // BR-SYS105-01 — phải nằm trong availablePeriods
  periodLabel: string;
  asOf: string;
  grain: string;
  compareSpan: string;
  dataStatus: string;
  availablePeriods: string[];

  updatedAt: string;
  updatedBy: string;

  // Methods
  select(periodId: string): void;   // raise GlobalPeriodChanged khi lưu
  isAvailable(periodId: string): boolean;
}
```

---

## 6. Business Rules & Invariants

| ID            | Rule                                                                                | Severity | Nguồn |
|---------------|-------------------------------------------------------------------------------------|----------|-------|
| BR-SYS105-01  | `currentPeriodId` phải nằm trong danh sách kỳ khả dụng                            | CRITICAL | fixture `availablePeriods[]` |
| BR-SYS105-03  | Badge trạng thái dữ liệu theo kỳ (`dataStatus` → READY/INCOMPLETE/STALE)              | WARNING  | `dataStatus` — **DOMAIN_GAP-05**: contract chỉ có `has_bctc` |
| BR-SYS105-05  | `annualDeadline` là tùy chọn — chỉ nhắc hạn, không ràng buộc                          | WARNING  | design §6 — **DOMAIN_GAP-06**: không có trong contract → bỏ khỏi form MVP |

---

## 7. Domain State

**Screen State Machine (SYS-105):**

| State     | Description                                                |
|-----------|------------------------------------------------------------|
| `INITIAL` | Màn vừa mở, chưa nạp                                      |
| `LOADING` | `GET /sys/period` đang chạy                               |
| `LOADED`  | Danh sách kỳ hiển thị, chưa có thay đổi                   |
| `EMPTY`   | Backend không có kỳ nào khả dụng → empty state             |
| `DIRTY`   | Người dùng chọn kỳ khác                                   |
| `SAVING`  | `PUT /sys/period` đang chạy                               |
| `SAVED`   | Lưu thành công → toast (kèm "các màn khác sẽ tải lại")   |
| `ERROR`   | Lỗi nạp/lưu hoặc validation                               |

---

## 8. Domain Service

```typescript
class CurrentPeriodService {
  /** UC-SYS105-001: Nạp kỳ hiện tại + danh sách kỳ khả dụng */
  getCurrentPeriod(): CurrentPeriod;

  /** UC-SYS105-002: Lưu kỳ phân tích (validate BR-SYS105-01 trước) */
  saveCurrentPeriod(period: CurrentPeriod): CurrentPeriod;

  /** UC-SYS105-003: Chuẩn hoá trạng thái dữ liệu của kỳ */
  getDataReadiness(period: CurrentPeriod): DataReadiness;
}
```

> `PUT /api/v1/sys/period` là **fixture passthrough** → FE validate trước khi PUT (GAP-01).

---

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-period.json
  └─ data.periodId + data.availablePeriods[] ──GET /api/v1/sys/period──▶ PeriodSettingsVO
      └─ selected periodId ──▶ CurrentPeriod.periodId
          └─ GlobalPeriodChanged → HOME / CFO-* / FORM-* / CF-* / APAR-* / DATA-* tải lại

uk.core/fixtures/api_registry/sys-period.json
  └─ data.dataStatus ──▶ DataReadiness (has_bctc → READY) ──▶ badge Z-AUX

TSX-102 (period spine — cùng họ kỳ, không phải parent của SYS-105)
```

---

## §6.1 Screen Item Traceability

> **Screen**: SYS-105 — Kỳ phân tích
> **Screen Type**: S3 Settings | **Density**: D2 | **Anchor**: periodRadioList
> **Screen Role**: settings | **Pattern**: R-fin-L-10 Param/Settings + Z-AUX status strip
> **Zones**: Z-CMD · Z-WORK (radio list kỳ) · Z-ACTION · Z-AUX (status strip dữ liệu)

| #  | Screen Item ID     | Type      | Domain Meaning                          | DTO Field / Source          | ALGO | Use Case | State  | Interaction                     | BC |
|----|--------------------|-----------|-----------------------------------------|------------------------------|------|----------|--------|---------------------------------|----|
| 1  | screenTitle        | DISPLAY   | Tiêu đề màn                             | —                            | —    | —        | —      | —                               | —  |
| 2  | screenSubtitle     | DISPLAY   | Mô tả phạm vi (kỳ toàn cục)            | —                            | —    | —        | —      | —                               | —  |
| 3  | saveBtn            | COMMAND   | Lưu kỳ phân tích                        | `periodId`                  | ALGO-SYS105-002 | UC-SYS105-002 | DIRTY | Click → PUT `/sys/period`  | BC-1 |
| 4  | cancelBtn          | COMMAND   | Bỏ thay đổi chưa lưu                    | `originalPeriodId`          | —    | —        | DIRTY  | Click → khôi phục                | —   |
| 5  | statusCurrentPeriod| DISPLAY   | Kỳ hiện tại                             | `periodId`, `periodLabel`   | ALGO-SYS105-001 | UC-SYS105-001 | LOADED | —                            | BC-1 |
| 6  | statusAsOf         | DISPLAY   | Ngày chốt dữ liệu                      | `asOf`                      | ALGO-SYS105-001 | UC-SYS105-001 | LOADED | —                            | BC-1 |
| 7  | statusReadiness    | STATUS    | Badge trạng thái dữ liệu (BR-SYS105-03) | `dataStatus`                | ALGO-SYS105-003 | UC-SYS105-003 | LOADED | —                            | BC-1 |
| 8  | periodRadio        | INPUT     | Chọn kỳ phân tích                       | `availablePeriods[i]`       | ALGO-SYS105-002 | UC-SYS105-002 | LOADED | Chọn → DIRTY                | BC-1 |
| 9  | periodRowLabel     | DISPLAY   | Nhãn kỳ parse từ id (GAP-08)           | `availablePeriods[i]`       | —    | —        | LOADED | —                            | —   |
| 10 | periodRowAsOf      | DISPLAY   | Ngày chốt (chỉ kỳ hiện tại)            | `asOf`                      | —    | —        | LOADED | —                            | —   |
| 11 | validationError    | FEEDBACK  | Lỗi "kỳ không hợp lệ" (BR-SYS105-01)   | `periodId`                  | ALGO-SYS105-002 | UC-SYS105-002 | DIRTY  | Chặn lưu                   | —   |
| 12 | emptyState         | STATUS    | Chưa có kỳ nào được khởi tạo            | `availablePeriods[]` (rỗng) | ALGO-SYS105-001 | UC-SYS105-001 | EMPTY  | —                            | —   |
| 13 | loadingState       | FEEDBACK  | Skeleton khi nạp                        | —                            | ALGO-SYS105-001 | UC-SYS105-001 | LOADING | —                          | —   |
| 14 | savedToast         | FEEDBACK  | Xác nhận + nhắc các màn khác tải lại    | —                            | ALGO-SYS105-002 | UC-SYS105-002 | SAVED  | —                            | —   |
| 15 | errorBanner        | FEEDBACK  | Lỗi nạp/lưu + nút thử lại                | —                            | ALGO-SYS105-001 | UC-SYS105-001 | ERROR  | Click → retry                | —   |

**Total: 15 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept   | Source Contract     | DTO                  | Screen Item(s)        |
|------------------|---------------------|----------------------|-----------------------|
| CurrentPeriod    | `sys-period.json`   | `PeriodSettingsVO`   | #3, #5, #8            |
| PeriodCatalog    | `sys-period.json`   | `availablePeriods[]` | #8–#10, #12           |
| DataReadiness    | `sys-period.json`   | `DataReadiness`      | #7                    |
| PeriodSpine      | `sys-period.json`   | `periodId`           | #5, #8                |

---

## §6.3 I18N Key Coverage

> Key đầy đủ: `.claude/screens/SYS/105/a/i18n/{vi,en}.json` — khớp 1–1 với
> `src/views/sys/105/a/sys105.vm.ts`.

| Key group                                          | Screen Item(s) | Status |
|----------------------------------------------------|----------------|--------|
| `SYS105_TITLE` / `SYS105_SUBTITLE`                  | #1, #2         | OK     |
| `SYS105_SAVE` / `SYS105_CANCEL`                     | #3, #4         | OK     |
| `SYS105_CURRENT_PERIOD` / `SYS105_COL_ASOF`         | #5, #6, #10    | OK     |
| `SYS105_STATUS_*`                                   | #7             | OK     |
| `SYS105_SECTION_PERIOD`, `SYS105_COL_PERIOD`        | #8, #9         | OK     |
| `SYS105_VALIDATION_*`                               | #11            | OK     |
| `SYS105_EMPTY_PERIODS*`                             | #12            | OK     |
| `SYS105_LOADING` / `SYS105_SAVED` / `SYS105_RETRY`  | #13–#15        | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC định nghĩa **nội tuyến** trong `domain/design.md`. Thư mục `domain/service/` và
> `domain/usecase/` đã **xoá** (chứa artifact của domain thế hệ cũ: API keys, create API key).

| ALGO-ID           | Service Method       | Input             | Output            | Nguồn contract |
|-------------------|----------------------|-------------------|-------------------|----------------|
| ALGO-SYS105-001   | `getCurrentPeriod`   | —                 | `CurrentPeriod`   | `GET /api/v1/sys/period` |
| ALGO-SYS105-002   | `saveCurrentPeriod`  | `CurrentPeriod`   | `CurrentPeriod`   | `PUT /api/v1/sys/period` |
| ALGO-SYS105-003   | `getDataReadiness`   | `CurrentPeriod`   | `DataReadiness`   | derived (`dataStatus`) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 3 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 6 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 3 types in §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `CurrentPeriod` in §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 3 rules with severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 8 states in §7 |
| 8 | §8 Domain Service TypeScript signatures | PASS | §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 15 items in §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | SYS — TAX-001 xử lý TNCN |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | Không áp dụng cho SYS |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
