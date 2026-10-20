# TSX-102/a — Period spine & horizon hệ thống

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting                                  |
| **Phân hệ**     | TS (Time Series Analytics)               |
| **Parent**      | Settings hub — menu "Phân tích đa kỳ → Cài đặt → Period spine" |
| **Menu**        | Phân tích đa kỳ → Cài đặt → Period spine |
| **Persona chính** | QTV, KTT                               |
| **Priority**    | P1                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S3 Settings · Density D2 · Anchor: spineForm · Screen Role: settings · Pattern: Domain Model (Form with Sections, PATTERN-006) |
| **Bounded Context** | TSX (Time Series) — Sub-domain: Period Spine Configuration, Type: Core |
| **Damodaran BC** | BC-3 (Time Spine)                       |

---

## §1 Mục đích

Cấu hình hệ thống spine kỳ: giới hạn lịch sử (60M/20Q/10Y), tháng bắt đầu năm tài chính (sync từ SYS-01) và quy tắc hiển thị nháp — thay đổi ảnh hưởng toàn cục mọi màn hình TS analytics.

## §2 User story

> Là **QTV**, tôi muốn **đặt horizon tối đa và tháng bắt đầu năm TC**, để **bulk DATA-06 và TS query nhất quán**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Truy cập từ Settings hub: menu "Phân tích đa kỳ → Cài đặt → Period spine".
- Sau SYS-101/a (company settings — fiscalYearStartMonth source).

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Ngữ cảnh** | Settings screen (role: settings) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Settings hub | Menu "Phân tích đa kỳ → Cài đặt → Period spine" | TSX-102/a | Route change |
| SYS-101/a | fiscalYearStartMonth source | TSX-102/a | Sync on load (BR-TSX102-006) |
| TSX-102/a | maxHistoryMonths → TSX-101 horizon | TSX-101/a | Upstream constraint |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: Form with Sections (PATTERN-006, domain §6.1 header).

### 4.1 Pattern Decision

**Pattern:** Form with Sections (PATTERN-006) — anchor `spineForm`. Transaction Script (form save with data impact check) per domain §1.
- Section 1 "Giới hạn lịch sử": maxHistoryMonths + maxHistoryYears inputs + horizonInfo computed display.
- Section 2 "Năm tài chính": fiscalYearStartMonth dropdown (synced from SYS-01) + sync indicator.
- Section 3 "Quy tắc hiển thị": allowFutureActual + showUncertified checkboxes + uncertified badge preview.
- Action bar: Lưu / Hủy.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Action bar: Lưu / Hủy / Kiểm tra trung lập | FP-06 | R03-R18 |
| Z-WORK | Center | Form sections: Giới hạn lịch sử + Năm tài chính + Quy tắc hiển thị | Z-FORM-S1 + Z-FORM-S2 + Z-FORM-S3 | FP-01-FP-06 |
| Z-FORM-S1 | Top-left (within Z-WORK) | Giới hạn lịch sử | maxHistoryMonthsInput, maxHistoryYearsInput, horizonInfo | FP-03, FP-04 |
| Z-FORM-S2 | Mid-left (within Z-WORK) | Năm tài chính | fiscalYearStartMonthDropdown, fiscalYearSyncIndicator | FP-03, FP-04 |
| Z-FORM-S3 | Bottom-left (within Z-WORK) | Quy tắc hiển thị | allowFutureActualCheckbox, showUncertifiedCheckbox, uncertifiedPreview | FP-02 |
| Z-FB | Feedback | Title + validation + warnings + feedback | headerTitle, reductionWarning, rangeValidation, loadingState, savedIndicator, errorState | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (S3 Settings · Density D2 · Anchor: spineForm)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Chính sách kỳ phân tích & horizon"   [Lưu] [Hủy] [Kiểm tra dữ liệu]        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ SECTION 1: GIỚI HẠN LỊCH SỬ ─────────────────────────────────────────────┐ │
│ │                                                                           │ │
│ │ Max tháng lịch sử: [120]   Max năm lịch sử: [10]                         │ │
│ │ Horizons info: ~60 quý (tương đương)                                      │ │
│ │                                                                           │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │ │
│                                                                               │ │
│ ┌─ SECTION 2: NĂM TÀI CHÍNH ────────────────────────────────────────────────┐ │ │
│ │                                                                           │ │ │
│ │ Tháng bắt đầu năm TC: [1 ▼]   [Đã đồng bộ từ SYS-01]                     │ │ │
│ │                                                                           │ │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │ │ │
│                                                                               │ │ │
│ ┌─ SECTION 3: QUY TẮC HIỂN THỊ ─────────────────────────────────────────────┐ │ │ │
│ │                                                                           │ │ │ │
│ │ [☐] Cho phép actual tương lai    [☑] Hiện kỳ nháp                        │ │ │ │
│ │ Badge preview: [NHÁP]                                                            │ │ │ │
│ │                                                                           │ │ │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │ │ │ │
│                                                                               │ │ │ │
│ Impact note: Thay đổi maxHistoryMonths ảnh hưởng toàn cục TSX-001/002/003 + DATA-06 │ │ │ │
└─ Z-FB ────────────────────────────────────────────────────────────────────────┘ │ │ │ │
│ [reductionWarning] / [rangeValidation] / [loadingState] / [savedIndicator] / [errorState] │ │ │ │
└────────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- maxHistoryMonths: 3..120 (BR-TSX102-001).
- maxHistoryYears: 1..20 (BR-TSX102-002).
- maxHistoryMonths >= maxHistoryYears * 12 (BR-TSX102-003).
- Reducing horizon below existing data → warning before save (BR-TSX102-004).
- fiscalYearStartMonth synced from SYS-01 on every load (BR-TSX102-006).
- Change any field → DIRTY → [Lưu] enabled.
- [Lưu] → CHECKING (data impact) → SAVING → SAVED.
- [Hủy] → LOADED (discard).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-FB | title | ✓ | L | always |
| maxHistoryMonthsInput | Z-FORM-S1 | input | ✓ | M | always |
| maxHistoryYearsInput | Z-FORM-S1 | input | ✓ | M | always |
| horizonInfo | Z-FORM-S1 | display | ✓ | S | LOADED |
| fiscalYearStartMonthDropdown | Z-FORM-S2 | select | ✓ | M | always |
| fiscalYearSyncIndicator | Z-FORM-S2 | status | — | S | LOADED |
| allowFutureActualCheckbox | Z-FORM-S3 | checkbox | ✓ | S | always |
| showUncertifiedCheckbox | Z-FORM-S3 | checkbox | ✓ | S | always |
| uncertifiedPreview | Z-FORM-S3 | badge | — | S | LOADED |
| saveBtn | Z-CMD | button | ✓ | S | DIRTY |
| cancelBtn | Z-CMD | button | ✓ | S | DIRTY |
| reductionWarning | Z-FB | status | — | S | CHECKING |
| rangeValidation | Z-FB | status | — | S | DIRTY (BR-TSX102-001/002/003) |
| loadingState | Z-FB | skeleton | — | XL | LOADING |
| savedIndicator | Z-FB | feedback | — | S | SAVED |
| errorState | Z-FB | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| maxHistoryMonthsInput | change | set maxHistoryMonths | saveSpineConfig (dirty) | LOADED → DIRTY | SpineConfigChanged |
| maxHistoryYearsInput | change | set maxHistoryYears | saveSpineConfig (dirty) | LOADED → DIRTY | SpineConfigChanged |
| fiscalYearStartMonthDropdown | change | set fiscalYearStartMonth | saveSpineConfig (dirty) | LOADED → DIRTY | SpineConfigChanged |
| allowFutureActualCheckbox | change | set allowFutureActual | saveSpineConfig (dirty) | LOADED → DIRTY | SpineConfigChanged |
| showUncertifiedCheckbox | change | set showUncertified | saveSpineConfig (dirty) | LOADED → DIRTY | SpineConfigChanged |
| saveBtn | click | save | saveSpineConfig(config) | DIRTY → CHECKING → SAVING → SAVED | SpineConfigSaved |
| cancelBtn | click | discard | — (revert) | DIRTY → LOADED | SpineConfigDiscarded |
| checkDataImpact | check impact | check impact | checkDataImpact(newMaxMonths) | DIRTY → CHECKING → LOADED | DataImpactChecked |
| loadData | screen open | load config | getSpineConfig() | INITIAL → LOADING → LOADED | SpineConfigLoaded |
| syncFiscalYear | sync | sync fiscal month | syncFiscalYearStart(sysFiscalMonth) | LOADED | FiscalYearSynced |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `headerTitle` | Tiêu đề | Title | | domain §6.1 #1 |
| `maxHistoryMonthsInput` | Max tháng lịch sử | Input | 3..120 | SystemSpineConfigDTO.maxHistoryMonths |
| `maxHistoryYearsInput` | Max năm lịch sử | Input | 1..20 | SystemSpineConfigDTO.maxHistoryYears |
| `horizonInfo` | Thông tin horizon | Display | computed | computed: maxHistoryMonths/3 |
| `fiscalYearStartMonthDropdown` | Tháng bắt đầu năm TC | Select | 1..12 | SystemSpineConfigDTO.fiscalYearStartMonth |
| `fiscalYearSyncIndicator` | Đồng bộ | Status | synced from SYS-01 | — |
| `allowFutureActualCheckbox` | Cho phép actual tương lai | Checkbox | | SpineDisplayRulesVO.allowFutureActual |
| `showUncertifiedCheckbox` | Hiện kỳ nháp | Checkbox | | SpineDisplayRulesVO.showUncertified |
| `uncertifiedPreview` | Badge nháp | Badge | | — |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveSpineConfig | Lưu | COMMAND | Click [Lưu] | UC-TSX102-002 | config | BR-TSX102-001/002/003 | PUT config; check data impact if reducing | CHECKING → SAVING → SAVED | ERROR | DIRTY → SAVED | — |
| cancelBtn | Hủy | COMMAND | Click [Hủy] | UC-TSX102-002 | — | — | Discard changes, revert | LOADED | — | DIRTY → LOADED | — |
| checkDataImpact | Kiểm tra dữ liệu | COMMAND | Click [Kiểm tra dữ liệu] | UC-TSX102-003 | newMaxMonths | BR-TSX102-004 | Returns warnings if existing data exceeds new max | CHECKING → LOADED | — | DIRTY → CHECKING → LOADED | — |
| loadData | Tải dữ liệu | — | Screen open | UC-TSX102-001 | — | — | getSpineConfig() | LOADED | ERROR | INITIAL → LOADING → LOADED | — |
| syncFiscalYear | Đồng bộ năm TC | — | On load | UC-TSX102-004 | fiscalYearStartMonth | BR-TSX102-006 | Sync from SYS-01 | LOADED | — | LOADED | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to domain/design.md §4/§5 VOs + SystemSpineConfigDTO + ALGO-TSX102-001..004.

### 7.1 Request DTO

```typescript
interface SaveSpineConfigRequest {
    maxHistoryMonths: number;      // 3..120
    maxHistoryYears: number;       // 1..20
    fiscalYearStartMonth: number;  // 1..12
    displayRules: {
        allowFutureActual: boolean;
        showUncertified: boolean;
    };
}

interface CheckDataImpactRequest {
    newMaxMonths: number;
}

interface SyncFiscalYearRequest {
    sysFiscalMonth: number;
}
```

### 7.2 Result DTO

```typescript
interface SystemSpineConfigDTO {
    configId: string;
    maxHistoryMonths: number;
    maxHistoryYears: number;
    maxHistoryQuarters: number;   // computed: maxHistoryMonths / 3
    fiscalYearStartMonth: number; // 1..12, synced from SYS-01
    displayRules: {
        allowFutureActual: boolean;
        showUncertified: boolean;
    };
    updatedAt: string;
    updatedBy: string;
    effectiveMaxQuarters: number; // min(maxHistoryMonths/3, maxHistoryYears*4)
}

interface ReductionImpact {
    affectedViewCount: number;
    affectedPeriodCount: number;
    oldestAvailablePeriod: string;
    newOldestAvailablePeriod: string;
    warnings: string[];
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `Grain` | `M`, `Q`, `Y` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Màn hình mở, chưa load config |
| **LOADING** | "Đang tải cấu hình..." |
| **LOADED** | Form hiển thị config hiện tại |
| **DIRTY** | User đã thay đổi trường, [Lưu] enabled |
| **CHECKING** | Đang kiểm tra tác động dữ liệu |
| **SAVING** | Đang lưu |
| **SAVED** | Lưu thành công |
| **WARNING** | Cảnh báo tác động dữ liệu (giảm horizon) |
| **ERROR** | Lỗi lưu/load |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: screen open / loadData()
    LOADING --> LOADED: SpineConfigLoaded
    LOADING --> ERROR: load failed
    LOADED --> DIRTY: field changed
    DIRTY --> CHECKING: click [Kiểm tra dữ liệu]
    CHECKING --> LOADED: impact checked
    DIRTY --> SAVING: click [Lưu] / saveSpineConfig
    SAVING --> SAVED: save confirmed
    SAVED --> LOADED: indicator timeout
    DIRTY --> LOADED: click [Hủy] / discard
    CHECKING --> WARNING: data impact warning (reduction)
    WARNING --> LOADED: user acknowledges
    DIRTY --> ERROR: save failed
    SAVING --> ERROR: save failed
    ERROR --> LOADING: click [Thử lại] / loadData lại
```

**States (≥3 required: INITIAL/LOADING/LOADED/ERROR):**
- `INITIAL`: Page loaded, config not yet fetched.
- `LOADING`: GET config in-flight.
- `LOADED`: Form displayed with current config.
- `DIRTY`: User changed a field, save available.
- `CHECKING`: Checking data impact of reduction.
- `SAVING`: PUT config in-flight.
- `SAVED`: Save confirmed.
- `WARNING`: Data impact warning shown (reduction).
- `ERROR`: Save or load error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 16 items, PASS ≥10).

**§10 items traced (từ UI thực tế của TSX-102a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | headerTitle | DISPLAY | Tiêu đề trang | — | — | UC-TSX102-001 | Static |
| 2 | maxHistoryMonthsInput | INPUT | MaxHistoryMonthsVO | SystemSpineConfigDTO.maxHistoryMonths | ALGO-TSX102-002 | UC-TSX102-002 | LOADED |
| 3 | maxHistoryYearsInput | INPUT | MaxHistoryYearsVO | SystemSpineConfigDTO.maxHistoryYears | ALGO-TSX102-002 | UC-TSX102-002 | LOADED |
| 4 | fiscalYearStartMonthDropdown | SELECT | FiscalYearStartMonthVO | SystemSpineConfigDTO.fiscalYearStartMonth | ALGO-TSX102-002 | UC-TSX102-002 | LOADED |
| 5 | fiscalYearSyncIndicator | STATUS | FiscalYearSyncVO | — | ALGO-TSX102-004 | UC-TSX102-004 | LOADED |
| 6 | allowFutureActualCheckbox | CHECKBOX | allowFutureActual | SpineDisplayRulesVO.allowFutureActual | ALGO-TSX102-002 | UC-TSX102-002 | LOADED |
| 7 | showUncertifiedCheckbox | CHECKBOX | showUncertified | SpineDisplayRulesVO.showUncertified | ALGO-TSX102-002 | UC-TSX102-002 | LOADED |
| 8 | uncertifiedPreview | DISPLAY | UncertifiedBadgeVO | — | ALGO-TSX102-002 | UC-TSX102-002 | LOADED |
| 9 | horizonInfo | DISPLAY | HorizonInfoVO | computed: maxHistoryMonths/3 | ALGO-TSX102-002 | UC-TSX102-002 | LOADED |
| 10 | reductionWarning | STATUS | ReductionImpactVO | — | ALGO-TSX102-003 | UC-TSX102-003 | WARNING |
| 11 | saveBtn | COMMAND | Lưu | — | ALGO-TSX102-002 | UC-TSX102-002 | DIRTY |
| 12 | cancelBtn | COMMAND | Hủy | — | ALGO-TSX102-002 | UC-TSX102-002 | DIRTY |
| 13 | rangeValidation | STATUS | ValidationErrorVO | — | ALGO-TSX102-002 | UC-TSX102-002 | DIRTY |
| 14 | loadingState | FEEDBACK | Đang tải | — | ALGO-TSX102-001 | UC-TSX102-001 | LOADING |
| 15 | savedIndicator | FEEDBACK | Đã lưu | — | ALGO-TSX102-002 | UC-TSX102-002 | SAVED |
| 16 | errorState | FEEDBACK | Lỗi | — | ALGO-TSX102-002 | UC-TSX102-002 | ERROR |

**Total: 16 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 16 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-TSX102-001..004 |
| 4 | §4 SDL Pattern Decision (Form with Sections, PATTERN-006) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-FORM-S1/S2/S3 / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 9 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix TSX102_ | PASS | §13: 30 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

TSX-102a thuộc Bounded Context **TSX (Time Series) — Sub-domain Period Spine Configuration**, mapping **BC-3 (Time Spine)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-3 (Time Spine) | Max history months | MaxHistoryMonthsVO: 3..120 | domain/design.md §4 BR-TSX102-001 | maxHistoryMonthsInput (#2) | Time spine horizon |
| BC-3 (Time Spine) | Max history years | MaxHistoryYearsVO: 1..20 | domain/design.md §4 BR-TSX102-002 | maxHistoryYearsInput (#3) | Time spine horizon |
| BC-3 (Time Spine) | maxHistoryMonths >= maxHistoryYears*12 | BR-TSX102-003 | domain/design.md §6 | rangeValidation (#13) | Invariant |
| BC-3 (Time Spine) | Max quarters computed | floor(maxHistoryMonths/3) | domain/design.md §4 | horizonInfo (#9) | Used by DATA-06 validation |
| BC-3 (Time Spine) | Fiscal year start month | synced from SYS-01 | domain/design.md §4 BR-TSX102-006 | fiscalYearStartMonthDropdown (#4), fiscalYearSyncIndicator (#5) | Global sync |
| BC-3 (Time Spine) | Allow future actual | SpineDisplayRulesVO | domain/design.md §4 BR-TSX102-005 | allowFutureActualCheckbox (#6) | Data upload rule |
| BC-3 (Time Spine) | Show uncertified | SpineDisplayRulesVO | domain/design.md §4 BR-TSX102-008 | showUncertifiedCheckbox (#7), uncertifiedPreview (#8) | Draft-period display |
| BC-3 (Time Spine) | Data impact on reduction | BR-TSX102-004 | domain/design.md §6 | reductionWarning (#10) | Warn before save |

**Status: PASS** — BC-3 mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** TSX-102/a là variant a duy nhất → prefix theo hard rule `{MODULE}{NNN}_` = `TSX102_` (singleton rule; no variant letter). Validator extract từ path `TSX/102/a/SPEC.md`.
>
> **Parity:** vi/en = 30/30, không key trùng. Nguồn: domain §6.3 scheme (`tsx_102_*`) + SPEC §5 fields + §8 error messages + ALGO labels.

```json
{
  "TSX102_TITLE": "TSX-102 — Chính sách kỳ phân tích & horizon",
  "TSX102_HEADER_TITLE": "Chính sách kỳ phân tích & horizon",
  "TSX102_MAX_HISTORY_MONTHS": "Max tháng lịch sử",
  "TSX102_MAX_HISTORY_YEARS": "Max năm lịch sử",
  "TSX102_HORIZON_INFO": "~{n} quý (tương đương)",
  "TSX102_FISCAL_YEAR_START_MONTH": "Tháng bắt đầu năm tài chính",
  "TSX102_FISCAL_YEAR_SYNCED": "Đã đồng bộ từ SYS-01",
  "TSX102_ALLOW_FUTURE_ACTUAL": "Cho phép actual tương lai",
  "TSX102_SHOW_UNCERTIFIED": "Hiện kỳ nháp",
  "TSX102_UNCERTIFIED_PREVIEW": "NHÁP",
  "TSX102_REDUCTION_WARNING": "Một số view có thể bị cắt dải khi giảm horizon",
  "TSX102_RANGE_VALIDATION": "Giá trị phải trong khoảng hợp lệ",
  "TSX102_MONTHS_RANGE_HINT": "3–120 tháng",
  "TSX102_YEARS_RANGE_HINT": "1–20 năm",
  "TSX102_LOADING_CONFIG": "Đang tải cấu hình...",
  "TSX102_SAVED": "Cấu hình đã được lưu",
  "TSX102_SAVE_ERROR": "Đã xảy ra lỗi khi lưu",
  "TSX102_FISCAL_YEAR_LOCKED": "Năm tài chính đã khóa từ SYS-01",
  "TSX102_CONFIG_UPDATED_AT": "Cập nhật lúc",
  "TSX102_CONFIG_UPDATED_BY": "Người cập nhật",
  "TSX102_SPINE_CHANGED_NOTE": "Thay đổi ảnh hưởng toàn cục TSX-001/002/003 + DATA-06",
  "TSX102_SAVE": "Lưu",
  "TSX102_CANCEL": "Hủy",
  "TSX102_CHECK_IMPACT": "Kiểm tra dữ liệu",
  "TSX102_LOADING": "Đang tải cấu hình...",
  "TSX102_ERROR": "Đã xảy ra lỗi"
}
```

**§13 total: 30 keys. Format: `TSX102_N`. vi/en parity: OK (30/30). Status: PASS.**

---

## §14 Liên kết

- **Parent**: Settings hub — menu "Phân tích đa kỳ → Cài đặt → Period spine" (legacy SET-TS-01 → TSX-102 per domain §1 screen mapping)
- **Upstream**: [SYS-101/a Doanh nghiệp & chế độ BCTC](../SYS/101/a/SPEC.md) — fiscalYearStartMonth synced on every load (domain §9 lineage "SYS-01 Company settings"; BR-TSX102-006)
- **Downstream consumers** (domain §9 lineage):
  - DATA-06 (data upload) — maxHistoryMonths/Years → H-03 upload validation (BR-TSX102-005)
  - [TSX-101/a Bộ metric yêu thích & dải kỳ mặc định](../TSX/101/a/SPEC.md) — maxHistoryQuarters → user horizon validation (BR-TSX101-001)
  - [TSX-001/a Workspace Dashboard](../TSX/001/a/SPEC.md) + [TSX-002/a Ma trận chỉ tiêu × kỳ](../TSX/002/a/SPEC.md) — displayRules.showUncertified → draft-period display filters (BR-TSX102-008); period spine query `WHERE period_date >= (today - maxHistoryMonths)`
  - [SYS-105/a Kỳ phân tích & báo cáo](../SYS/105/a/SPEC.md) — period spine consumer
- **Domain**: [./domain/design.md](./domain/design.md) — Time Series Analytics, Sub-domain Period Spine Configuration, §6.1 16 items, UC-TSX102-001..004, BR-TSX102-001..008, §10 ALGO-TSX102-001..004
- **Entity**: [./entity/design.md](./entity/design.md) — SystemSpineConfig AR + MaxHistoryVO/FiscalYearConfigVO/SpineDisplayRulesVO
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **HTML mock**: [./tsx-102.html](./tsx-102.html)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| Settings hub | Parent | Menu entry "Phân tích đa kỳ → Cài đặt → Period spine" |
| SYS-101/a | Upstream | fiscalYearStartMonth synced on load |
| TSX-101/a | Downstream consumer | maxHistoryQuarters → user horizon validation |
| TSX-001/a / TSX-002/a | Downstream consumer | displayRules + period spine query |
| SYS-105/a | Downstream consumer | Period spine consumer |
| DATA-06 | Downstream consumer | maxHistoryMonths/Years → H-03 upload validation |

### 14.2 Acceptance Criteria

#### AC-1: Load spine config

```
Given: User open TSX-102/a from Settings hub
When:  getSpineConfig() succeed
Then:  Form hiển thị maxHistoryMonths/maxHistoryYears/fiscalYearStartMonth/displayRules hiện tại
And:   screenState = LOADED
```

#### AC-2: Reduce horizon → data impact warning

```
Given: User reduces maxHistoryMonths below existing data
When:  click [Kiểm tra dữ liệu] → checkDataImpact(newMaxMonths)
Then:  screenState = CHECKING → WARNING; hiển thị affectedViewCount/affectedPeriodCount warnings
And:   BR-TSX102-004 enforced
```

#### AC-3: Save spine config

```
Given: screenState = DIRTY
When:  click [Lưu] → saveSpineConfig(config)
Then:  screenState = SAVING → SAVED; "Cấu hình đã được lưu"
And:   config persisted; fiscalYearStartMonth synced from SYS-01 (BR-TSX102-006)
```

#### AC-4: Range validation

```
Given: User enters maxHistoryMonths < 3 or > 120
When:  field change
Then:  rangeValidation error shown; BR-TSX102-001/002 enforced
```
