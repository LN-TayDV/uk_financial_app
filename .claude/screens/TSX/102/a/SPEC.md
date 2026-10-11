# TSX-102/a — Period spine & horizon hệ thống

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Setting                                                              |
| **Phân hệ**       | TS (Treasury / Phân tích đa kỳ)                                  |
| **Parent**        | Settings hub — menu "Phân tích đa kỳ → Cài đặt → Period spine" |
| **Menu**          | Phân tích đa kỳ → Cài đặt → Period spine                             |
| **Persona chính** | QTV, KTT                                                             |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | C                                                                    |
| **Bounded Context** | Time Series Analytics (Core — Analysis Service) — Sub-domain: Period Spine Configuration |
| **Damodaran BC**  | BC-3 (Time Spine) |
| **Screen Type**   | S3 Settings · Density D2 · Anchor: spineForm · Screen Role: settings · Pattern: PATTERN-006 (Form with Sections) |
| **Screen mapping** | SET-TS-01 (legacy settings hub) → TSX-102 (spine/horizon configuration) |

---

## 1. Mục đích (1–2 câu)

Cấu hình hệ thống spine kỳ: giới hạn lịch sử (60M/20Q/10Y), tháng bắt đầu năm tài chính (sync từ SYS-101) và quy tắc hiển thị nháp — thay đổi ảnh hưởng toàn cục mọi màn hình TS analytics.

## 2. User story

> Là **QTV**, tôi muốn **đặt horizon tối đa và tháng bắt đầu năm TC**, để **bulk DATA-06 và TS query nhất quán**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện  | Đến tiếp |
|------------|------------|----------|
| Settings hub | Menu "Phân tích đa kỳ → Cài đặt → Period spine" | TSX-102/a |
| Triển khai | Sau SYS-101/a (company settings — fiscalYearStartMonth source) | TSX-102/a |

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: PATTERN-006 Form with Sections (domain §6.1 header).

### 4.1 Pattern Decision

**Form with Sections** (PATTERN-006) — anchor `spineForm`. Transaction Script (form save with data impact check) per domain §1.
- Section 1 "Giới hạn lịch sử": maxHistoryMonths + maxHistoryYears inputs + horizonInfo computed display.
- Section 2 "Năm tài chính": fiscalYearStartMonth dropdown (synced from SYS-101) + sync indicator.
- Section 3 "Quy tắc hiển thị": allowFutureActual + showUncertified checkboxes + uncertified badge preview.
- Old SPEC wireframe had no sections — canonical §4 adds 3 sections per domain §3 concepts. Old §15 P0 "Form layout invented" resolved by this canonical §4.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Action bar | saveBtn, cancelBtn |
| Z-FORM-S1 | Giới hạn lịch sử | maxHistoryMonthsInput, maxHistoryYearsInput, horizonInfo |
| Z-FORM-S2 | Năm tài chính | fiscalYearStartMonthDropdown, fiscalYearSyncIndicator |
| Z-FORM-S3 | Quy tắc hiển thị | allowFutureActualCheckbox, showUncertifiedCheckbox, uncertifiedPreview |
| Z-FB | Title + validation + warnings + feedback | headerTitle, reductionWarning, rangeValidation, loadingState, savedIndicator, errorState |

### 4.3 ASCII wireframe

```
┌─ KỲ BÁO CÁO SPINE & DẢI KỲ HỆ THỐNG ────────────────────────────────────┐
│ §1 GIỚI HẠN LỊCH SỬ                                                      │
│   Max tháng lịch sử: [60 ▮] (3–120, mặc định 60)                          │
│   Max năm lịch sử:   [10 ▮] (1–20, mặc định 10)                           │
│   Tương đương: ~20 quý · effective ~20 quý (min(months/3, years×4))        │
│ §2 NĂM TÀI CHÍNH                                                           │
│   Tháng NT bắt đầu: [Tháng 1 ▼]  ✓ Đã đồng bộ từ SYS-101 (read-only)      │
│ §3 QUY TẮC HIỂN THỊ                                                        │
│   ☐ Cho phép actual tương lai (default false)                              │
│   ☑ Hiện nháp CFO (default true)   Xem trước: [NHÁP] badge                 │
│ ⚠ Một số view có thể bị cắt dải (khi giảm max < dữ liệu hiện có)           │
│ [Lưu] [Hủy]                                     (DIRTY → CHECKING → SAVING) │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet (16 slots — domain §6.1)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | headerTitle | DISPLAY | Z-FB |
| 2 | maxHistoryMonthsInput | INPUT | Z-FORM-S1 |
| 3 | maxHistoryYearsInput | INPUT | Z-FORM-S1 |
| 4 | fiscalYearStartMonthDropdown | SELECT | Z-FORM-S2 |
| 5 | fiscalYearSyncIndicator | STATUS | Z-FORM-S2 |
| 6 | allowFutureActualCheckbox | CHECKBOX | Z-FORM-S3 |
| 7 | showUncertifiedCheckbox | CHECKBOX | Z-FORM-S3 |
| 8 | uncertifiedPreview | DISPLAY | Z-FORM-S3 |
| 9 | horizonInfo | DISPLAY | Z-FORM-S1 |
| 10 | reductionWarning | STATUS | Z-FB |
| 11 | saveBtn | COMMAND | Z-CMD |
| 12 | cancelBtn | COMMAND | Z-CMD |
| 13 | rangeValidation | STATUS | Z-FB |
| 14 | loadingState | FEEDBACK | Z-FB |
| 15 | savedIndicator | FEEDBACK | Z-FB |
| 16 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| headerTitle | Page title | ← | Static — "Kỳ báo cáo spine & Dải kỳ hệ thống" |
| maxHistoryMonthsInput | SystemSpineConfig.maxHistoryMonths | ↕ | MaxHistoryMonthsVO — 1..120 (BR-TSX102-001 CRITICAL), default 60; change → DIRTY |
| maxHistoryYearsInput | SystemSpineConfig.maxHistoryYears | ↕ | 1..20 (BR-TSX102-002 CRITICAL), default 10; change → DIRTY |
| fiscalYearStartMonthDropdown | SystemSpineConfig.fiscalYearStartMonth | ↕ | 1..12 — synced from SYS-101/a on every load (BR-TSX102-006); read-only if SYS-101 locked (entity) |
| fiscalYearSyncIndicator | FiscalYearSyncVO | ← | "Đã đồng bộ từ SYS-101" — UC-TSX102-004 |
| allowFutureActualCheckbox | SpineDisplayRulesVO.allowFutureActual | ↕ | default false; toggle → DIRTY |
| showUncertifiedCheckbox | SpineDisplayRulesVO.showUncertified | ↕ | default true + badge; toggle → DIRTY; false hides draft periods from TSX-001/TSX-002 users (BR-TSX102-008) |
| uncertifiedPreview | UncertifiedBadgeVO | ← | preview badge "NHÁP" |
| horizonInfo | computed | ← | maxHistoryQuarters = floor(maxHistoryMonths/3) (BR-TSX102-007); effectiveMaxQuarters = min(maxHistoryMonths/3, maxHistoryYears×4) (domain §5) |
| reductionWarning | ReductionImpactVO | ← | warning khi giảm max < dữ liệu hiện có (BR-TSX102-004) — UC-TSX102-003 checkDataImpact |
| saveBtn | — | → | PUT /settings/ts/spine — check impact first (DIRTY → CHECKING → SAVING → SAVED) — SpineConfigSaved + SpineConfigChanged |
| cancelBtn | — | → | DiscardChanges — revert to LOADED |
| rangeValidation | ValidationErrorVO | ← | inline error: months 3..120 / years 1..20 / months ≥ years×12 (BR-TSX102-001/002/003) |
| loadingState | — | ← | LOADING — GET /settings/ts/spine |
| savedIndicator | — | ← | SAVED — "Cấu hình đã được lưu" |
| errorState | — | ← | ERROR — save/load error + retry |

### 4.6 Exceptions + ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Months out of range | maxHistoryMonths ngoài 3..120 | Inline error, block save | BR-TSX102-001 (CRITICAL) |
| Years out of range | maxHistoryYears ngoài 1..20 | Inline error, block save | BR-TSX102-002 (CRITICAL) |
| Months < years×12 | maxHistoryMonths < maxHistoryYears × 12 | Inline error | BR-TSX102-003 (WARNING) |
| Horizon reduction | Giảm max < dữ liệu hiện có | Warn before save: "Một số view có thể bị cắt dải" + ReductionImpact | BR-TSX102-004 — UC-TSX102-003 |
| DATA-06 upload exceeds | Upload vượt maxHistory | Rejected | BR-TSX102-005 (DATA-06 H-03) |
| Fiscal year sync | Mọi load | fiscalYearStartMonth synced from SYS-101 | BR-TSX102-006 |
| Quarters computed | maxHistoryMonths thay đổi | maxHistoryQuarters = floor(months/3) | BR-TSX102-007 |
| Hide drafts | showUncertified=false | Ẩn kỳ nháp khỏi TSX-001/TSX-002 | BR-TSX102-008 |

| ALGO | Mapping | UC |
|---|---|---|
| ALGO-TSX102-001 | getSpineConfig — → SystemSpineConfig | UC-TSX102-001 |
| ALGO-TSX102-002 | saveSpineConfig — validates + persists | UC-TSX102-002 |
| ALGO-TSX102-003 | checkDataImpact — newMaxMonths → ReductionImpact | UC-TSX102-003 |
| ALGO-TSX102-004 | syncFiscalYearStart — sysFiscalMonth → void | UC-TSX102-004 |

> **ALGO index**: ALGO-TSX102-001..004 indexed in domain §10 with file paths `domain/service/ALGO-TSX102-001..004_*.md` — **files DO NOT EXIST** (no domain/service/ directory for TSX-102) — pending step-5.

## 5. Trường & control

| Mã (canonical §36A) | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `maxHistoryMonthsInput` | Max tháng lịch sử | Số | ✓ | MaxHistoryMonthsVO 1..120 default 60 (BR-TSX102-001) — old SPEC `MaxHistoryMonths` |
| `maxHistoryYearsInput` | Max năm lịch sử | Số | ✓ | 1..20 default 10 (BR-TSX102-002) — old SPEC `MaxHistoryYears` |
| `fiscalYearStartMonthDropdown` | Tháng NT bắt đầu | Dropdown | ✓ | 1..12 synced from SYS-101/a (BR-TSX102-006) — old SPEC `FiscalYearStartMonth` |
| `fiscalYearSyncIndicator` | Đã đồng bộ từ SYS-101 | Status | | FiscalYearSyncVO — UC-TSX102-004 — old SPEC (missing) |
| `allowFutureActualCheckbox` | Cho phép actual tương lai | Checkbox | | SpineDisplayRulesVO.allowFutureActual default false — old SPEC `AllowFutureActual` |
| `showUncertifiedCheckbox` | Hiện nháp CFO | Checkbox | | SpineDisplayRulesVO.showUncertified default true + badge (BR-TSX102-008) — old SPEC `ShowUncertified` |
| `uncertifiedPreview` | Xem trước badge nháp | Display | | UncertifiedBadgeVO — old SPEC (missing) |
| `horizonInfo` | Tương đương ~{n} quý | Display | | computed maxHistoryMonths/3 (BR-TSX102-007) + effectiveMaxQuarters — old SPEC (missing; old §15 #1 resolved) |

> Legacy codes → canonical §36A IDs (domain §6.1 SoT): MaxHistoryMonths→maxHistoryMonthsInput, MaxHistoryYears→maxHistoryYearsInput, FiscalYearStartMonth→fiscalYearStartMonthDropdown, AllowFutureActual→allowFutureActualCheckbox, ShowUncertified→showUncertifiedCheckbox.

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Lưu** | PUT /settings/ts/spine — check data impact first (CHECKING), then save — SpineConfigSaved + SpineConfigChanged (ảnh hưởng toàn cục mọi màn hình TS) | QTV | UC-TSX102-002 |
| **Hủy** | Discard changes — revert to LOADED | QTV | UC-TSX102-002 (discard) |
| (implicit) Check data impact | checkDataImpact(newMaxMonths) → ReductionImpact — DataImpactWarning | QTV | UC-TSX102-003 (triggered on save khi giảm max) |
| (implicit) Sync fiscal year | syncFiscalYearStart từ SYS-101/a — mọi load | System | UC-TSX102-004 |

Domain Events (domain §2): SpineConfigLoaded, SpineConfigSaved, SpineConfigChanged, DataImpactWarning.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO
### 7.2 Result DTO

| Method | Resource | DTO |
|---|---|---|
| GET | `/settings/ts/spine` | → `SystemSpineConfigDTO` |
| PUT | `/settings/ts/spine` | `UpdateSpineConfigDTO` → `SystemSpineConfigDTO` |

```typescript
// PUT /settings/ts/spine
interface UpdateSpineConfigDTO {
  maxHistoryMonths?: number;     // 1..120, required >= 3 (BR-TSX102-001 CRITICAL)
  maxHistoryYears?: number;      // 1..20, required (BR-TSX102-002 CRITICAL)
  fiscalYearStartMonth?: number; // 1..12, synced from SYS-101 (BR-TSX102-006)
  displayRules?: SpineDisplayRulesVO;
}

interface SpineDisplayRulesVO {
  allowFutureActual: boolean;  // default false
  showUncertified: boolean;    // default true + badge
}

// GET /settings/ts/spine
interface SystemSpineConfigDTO {
  configId: string;
  maxHistoryMonths: number;     // 1..120, default 60
  maxHistoryYears: number;      // 1..20, default 10
  maxHistoryQuarters: number;   // computed: floor(maxHistoryMonths / 3) (BR-TSX102-007) — domain §4 PeriodSpineConfigVO
  fiscalYearStartMonth: number; // 1..12, from SYS-101/a
  displayRules: SpineDisplayRulesVO;
  updatedAt: string;            // ISO 8601
  updatedBy: string;
}

// Domain §5 computed
// effectiveMaxQuarters = min(maxHistoryMonths / 3, maxHistoryYears * 4)

// Domain §8 — ReductionImpact (UC-TSX102-003 checkDataImpact)
interface ReductionImpact {
  affectedViewCount: number;
  affectedPeriodCount: number;
  oldestAvailablePeriod: string;
  newOldestAvailablePeriod: string;
  warnings: string[];
}
```

> Old SPEC SystemSpineConfigDTO missing `maxHistoryQuarters` (computed) — added per domain §4 PeriodSpineConfigVO SoT (resolves old §15 review #1 "MaxHistoryQuarters explicit field P1 Sync H-03").

## 8. Empty / Error states

| State | Trigger | Copy VN | Rule |
|---|---|---|---|
| Horizon reduction | Giảm max < dữ liệu hiện có | "Một số view có thể bị cắt dải" + ReductionImpact detail | BR-TSX102-004 |
| Months out of range | maxHistoryMonths ngoài 3..120 | "Giá trị phải trong khoảng hợp lệ" (3–120 tháng) | BR-TSX102-001 |
| Years out of range | maxHistoryYears ngoài 1..20 | "Giá trị phải trong khoảng hợp lệ" (1–20 năm) | BR-TSX102-002 |
| Months < years×12 | maxHistoryMonths < maxHistoryYears × 12 | "Giá trị phải trong khoảng hợp lệ" | BR-TSX102-003 |
| DATA-06 rejected | Upload vượt maxHistory | Upload bị từ chối (DATA-06 H-03) | BR-TSX102-005 |
| Fiscal sync | Mọi load | "Đã đồng bộ từ SYS-101" | BR-TSX102-006 |
| Loading | GET in-flight | "Đang tải cấu hình..." | — |
| Save success | PUT thành công | "Cấu hình đã được lưu" | SpineConfigSaved |
| Save error | PUT thất bại | "Đã xảy ra lỗi khi lưu." + retry | — |
| Generic error | Load/other error | "Đã xảy ra lỗi" | i18n messages.error |

## 9. State Machine (domain §7 — 9 states)

| State | Description |
|---|---|
| `INITIAL` | Page loaded, config not yet fetched |
| `LOADING` | GET config in-flight |
| `LOADED` | Form displayed with current config |
| `DIRTY` | User changed a field, save available |
| `CHECKING` | Checking data impact of reduction |
| `SAVING` | PUT config in-flight |
| `SAVED` | Save confirmed |
| `WARNING` | Data impact warning shown (reduction) |
| `ERROR` | Save or load error |

```
INITIAL ──enter──→ LOADING ──success──→ LOADED ──field change──→ DIRTY ──Lưu──→ CHECKING ──impact found──→ WARNING ──confirm──→ SAVING ──success──→ SAVED ──→ LOADED
 (SpineConfigLoaded)                                       (SpineConfigChanged)      (DataImpactWarning, BR-TSX102-004)              (SpineConfigSaved)
                                                        │                                    │
                                                        │ no impact                          │ discard
                                                        →                                    →
                                                      SAVING                              DIRTY (re-edit)
                     LOADED/DIRTY ──Hủy──→ LOADED (DiscardChanges)
                                              failure│ (CHECKING/SAVING)
                                                   →
                                                 ERROR ──retry──→ LOADING
```

## 10. §36A — Domain Traceability (16 items — mirror domain §6.1)

> Canonical traceability = domain/design.md §6.1 Screen Item Traceability (16 items). §36A mirrors — no new rows, no new columns, no invented items.

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title — Period spine & Horizon | — | — | Static | — | — |
| 2 | maxHistoryMonthsInput | INPUT | MaxHistoryMonthsVO — max tháng lịch sử | SystemSpineConfigDTO.maxHistoryMonths | UC-TSX102-002 | LOADED | Change → dirty | BC-3 |
| 3 | maxHistoryYearsInput | INPUT | MaxHistoryYearsVO — max năm lịch sử | SystemSpineConfigDTO.maxHistoryYears | UC-TSX102-002 | LOADED | Change → dirty | BC-3 |
| 4 | fiscalYearStartMonthDropdown | SELECT | FiscalYearStartMonthVO — tháng NT bắt đầu | SystemSpineConfigDTO.fiscalYearStartMonth | UC-TSX102-002 | LOADED | Change → dirty | BC-3 |
| 5 | fiscalYearSyncIndicator | STATUS | FiscalYearSyncVO — synced from SYS-101 | — | UC-TSX102-004 | LOADED | — | — |
| 6 | allowFutureActualCheckbox | CHECKBOX | SpineDisplayRulesVO.allowFutureActual | SpineDisplayRulesVO.allowFutureActual | UC-TSX102-002 | LOADED | Toggle → dirty | BC-3 |
| 7 | showUncertifiedCheckbox | CHECKBOX | SpineDisplayRulesVO.showUncertified | SpineDisplayRulesVO.showUncertified | UC-TSX102-002 | LOADED | Toggle → dirty | BC-3 |
| 8 | uncertifiedPreview | DISPLAY | UncertifiedBadgeVO — preview badge | — | UC-TSX102-002 | LOADED | — | — |
| 9 | horizonInfo | DISPLAY | HorizonInfoVO — computed maxQuarters display | computed: maxHistoryMonths/3 | UC-TSX102-002 | LOADED | — | BC-3 |
| 10 | reductionWarning | STATUS | ReductionImpactVO — cảnh báo cắt dữ liệu | — | UC-TSX102-003 | WARNING | — | BC-3 |
| 11 | saveBtn | COMMAND | SaveSpineConfig command — lưu | — | UC-TSX102-002 | DIRTY | Click → save (check impact first) | — |
| 12 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-TSX102-002 | DIRTY | Click → discard, revert | — |
| 13 | rangeValidation | STATUS | ValidationErrorVO — range validation | — | UC-TSX102-002 | DIRTY | — (inline error) | — |
| 14 | loadingState | FEEDBACK | Loading skeleton | — | UC-TSX102-001 | LOADING | — | — |
| 15 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-TSX102-002 | SAVED | — | — |
| 16 | errorState | FEEDBACK | ErrorMessageVO — lỗi | — | UC-TSX102-002 | ERROR | — + retry | — |

**Total: 16 screen items (mirror domain §6.1). Target: ≥ 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (settings hub menu + sau SYS-101/a) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-CMD/Z-FORM-S1/S2/S3/Z-FB, 16 slots, binding sheet) |
| 4 | §5 Fields bound to domain | PASS | 8 fields → canonical §36A IDs (legacy mapping documented) |
| 5 | §6 Actions mapped to domain | PASS | save/cancel + implicit checkDataImpact/syncFiscalYearStart + 4 domain events |
| 6 | §7 API + DTOs defined | PASS | GET/PUT /settings/ts/spine + UpdateSpineConfigDTO + SystemSpineConfigDTO (+maxHistoryQuarters) + SpineDisplayRulesVO + ReductionImpact |
| 7 | §8 Empty/Error states | PASS | 10 states (reduction/range×3/DATA-06/fiscal-sync/loading/saved/save-error/generic) |
| 8 | §9 State machine | PASS | 9 states mirrored from domain §7 (INITIAL/LOADING/LOADED/DIRTY/CHECKING/SAVING/SAVED/WARNING/ERROR) |
| 9 | §36A traceability ≥10 items | PASS | 16 items mirrored from domain §6.1 |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-3 ×7 + internal policy ×4 + format row |
| 12 | §13 I18N keys match files | PASS | 27 actual keys + defects flagged |
| 13 | §14 Liên kết verified | PASS | Upstream SYS-101/a + downstream DATA-06/TSX-101/TSX-001/TSX-002/SYS-105/UID-002 + domain/entity/i18n/HTML mock; broken old links flagged |
| 14 | Pattern consistency | PASS | PATTERN-006 per domain §6.1 header |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | maxHistoryMonthsInput #2 + horizonInfo #9 | BC-3 Time Spine | MaxHistoryMonthsVO 1..120 default 60; maxHistoryQuarters = floor(months/3) (BR-TSX102-007); effectiveMaxQuarters = min(months/3, years×4) — time spine horizon limit |
| 2 | maxHistoryYearsInput #3 | BC-3 Time Spine | MaxHistoryYearsVO 1..20 default 10 — year-based horizon limit |
| 3 | fiscalYearStartMonthDropdown #4 + fiscalYearSyncIndicator #5 | BC-3 Time Spine | FiscalYearStartMonthVO 1..12 — synced from SYS-101/a company settings on every load (BR-TSX102-006); fiscal year anchor for the spine |
| 4 | allowFutureActualCheckbox #6 | BC-3 Time Spine | SpineDisplayRulesVO.allowFutureActual default false — future-period actual entries on the spine |
| 5 | showUncertifiedCheckbox #7 + uncertifiedPreview #8 | BC-3 Time Spine | SpineDisplayRulesVO.showUncertified default true + "NHÁP" badge preview; false hides draft periods from TSX-001/TSX-002 users (BR-TSX102-008) |
| 6 | reductionWarning #10 | BC-3 Time Spine | ReductionImpactVO — horizon reduction may cut existing data views (BR-TSX102-004): affectedViewCount/affectedPeriodCount/oldestAvailablePeriod/newOldestAvailablePeriod/warnings[] |
| 7 | rangeValidation #13 | BC-3 Time Spine | Range validation on the spine config: months 3..120 / years 1..20 / months ≥ years×12 (BR-TSX102-001/002/003) |
| 8 | saveBtn #11 + cancelBtn #12 | Internal policy | Save/discard spine config — DIRTY→CHECKING→SAVING→SAVED (UC-TSX102-002); save triggers global SpineConfigChanged affecting all TS analytics screens |
| 9 | headerTitle #1 | — | Page title anchor |
| 10 | loadingState #14 + savedIndicator #15 + errorState #16 | — | Async feedback states — LOADING/SAVED/ERROR |
| 11 | — (DATA-06 validation row) | Internal policy | DATA-06 upload exceeding maxHistory → rejected (BR-TSX102-005, DATA-06 H-03) |
| 12 | — (format row) | Internal policy | Audit fields updatedAt/updatedBy (ISO 8601); configId AR identity; defaults 60M/10Y |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (27 keys per file)

| Key | vi | en |
|---|---|---|
| screenId | TSX-102 | TSX-102 |
| screenName | TSX-102 — Period spine & horizon hệ thống | TSX-102 |
| fields.MaxHistoryMonths | Max tháng | Max tháng |
| fields.MaxHistoryYears | Max năm | Max năm |
| fields.FiscalYearStartMonth | Tháng NT | Tháng NT |
| fields.AllowFutureActual | Future actual | Future actual |
| fields.ShowUncertified | Hiện nháp | Hiện nháp |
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
1. **en.json screenName untranslated** — "TSX-102" vs vi "TSX-102 — Period spine & horizon hệ thống".
2. **en.json fields 4/5 Vietnamese** — MaxHistoryMonths "Max tháng", MaxHistoryYears "Max năm", FiscalYearStartMonth "Tháng NT", ShowUncertified "Hiện nháp" (only AllowFutureActual "Future actual" is English).
3. **Old SPEC §13 table (20 keys TSX102_1..20) does NOT match actual files** — actual files use nested screenId/screenName/fields×5/messages×16 structure (27 keys); old table was invented.
4. **12 dead boilerplate messages** not used by any §36A item: noData, delete, edit, add, export, refresh, search, filter, confirm, success, required, invalid. (save/cancel ARE used by saveBtn/cancelBtn.)
5. **Missing keys for actual §36A items**: headerTitle, horizon info (Tương đương ~{n} quý), fiscal sync indicator (Đã đồng bộ từ SYS-101), uncertified preview badge (NHÁP), reduction warning (Một số view có thể bị cắt dải), range validation (Giá trị phải trong khoảng hợp lệ), range hints (3–120 tháng / 1–20 năm), loading config (Đang tải cấu hình...), saved (Cấu hình đã được lưu), save error (Đã xảy ra lỗi khi lưu.).
6. **entity/design.md uses stale BR numbering** — "BR-TSX-102-01/02/03" inconsistent with domain canonical BR-TSX102-001..008 (pending entity-layer correction).

**Planned keys (24, design SoT tsx_102_* namespace for step-5):** tsx_102_header_title, tsx_102_max_history_months, tsx_102_max_history_years, tsx_102_fiscal_year_start_month, tsx_102_fiscal_year_synced, tsx_102_allow_future_actual, tsx_102_show_uncertified, tsx_102_uncertified_preview, tsx_102_horizon_info_quarters, tsx_102_effective_quarters, tsx_102_reduction_warning, tsx_102_data_impact_title, tsx_102_save, tsx_102_cancel, tsx_102_range_validation, tsx_102_months_range_hint, tsx_102_years_range_hint, tsx_102_loading_config, tsx_102_saved, tsx_102_save_error, tsx_102_fiscal_year_locked, tsx_102_config_updated_at, tsx_102_config_updated_by, tsx_102_spine_changed_note.

**§13 total: 27 actual keys + 24 planned = 51 keys (canonical namespace: tsx_102_*).**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của TSX-102A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `TSX102_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Settings hub menu**: Phân tích đa kỳ → Cài đặt → Period spine (legacy SET-TS-01 → TSX-102 per domain §1 screen mapping)
- **Upstream**: [SYS-101/a Doanh nghiệp & chế độ BCTC](../SYS/101/a/SPEC.md) — fiscalYearStartMonth synced on every load (domain §9 lineage "SYS-01 Company settings"; BR-TSX102-006; entity "Sync: fiscalYearStartMonth from SET-SYS-01")
- **Downstream consumers** (domain §9 lineage + entity/design.md Data Source):
  - DATA-06 (data upload) — maxHistoryMonths/Years → H-03 upload validation (BR-TSX102-005) — canonical DAT screen ref pending verification
  - [TSX-101/a Bộ metric yêu thích & dải kỳ mặc định](../TSX/101/a/SPEC.md) — maxHistoryQuarters → user horizon validation (BR-TSX101-001)
  - [TSX-001/a Workspace Dashboard](../TSX/001/a/SPEC.md) + [TSX-002/a Ma trận chỉ tiêu × kỳ](../TSX/002/a/SPEC.md) — displayRules.showUncertified → draft-period display filters (BR-TSX102-008); period spine query `WHERE period_date >= (today - maxHistoryMonths)`
  - [SYS-105/a Kỳ phân tích & báo cáo](../SYS/105/a/SPEC.md) — period spine consumer (per SYS-105A audit: upstream TSX-102 period spine)
  - UID-002 — spine config consumer (per entity/design.md Data Source "Consumed by: DATA-06 (H-03), TS-01, TS-02, UID-002")
- **Domain**: [./domain/design.md](./domain/design.md) — Time Series Analytics, Sub-domain Period Spine Configuration, §6.1 16 items, UC-TSX102-001..004, BR-TSX102-001..008, §10 ALGO-TSX102-001..004
- **Entity**: [./entity/design.md](./entity/design.md) — SystemSpineConfig AR + MaxHistoryVO/FiscalYearConfigVO/SpineDisplayRulesVO
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **HTML mock**: [./tsx-102.html](./tsx-102.html)
- **ALGO files pending**: domain §10 indexes domain/service/ALGO-TSX102-001..004_*.md — no domain/service/ directory exists — pending step-5
- **UC stale note**: usecase/ contains UC-TSX-007.md + UC-TSX-008.md (stale — TSX-001's UC IDs); canonical UCs for this screen are UC-TSX102-001..004 (defined in domain §8 service signatures) — pending step-2 UC file backfill
- **LINK-PENDING**: old §16 links — parent `09-phan-he-phan-tich-da-ky.md` (does not exist anywhere in .claude) + `../MAIN-DATA-06/` (legacy name — canonical DAT screen ref pending) + `../SET-SYS-01/` (legacy name → SYS-101/a)
- **Old §15 review notes resolved**: #1 "MaxHistoryQuarters explicit field P1 Sync H-03" → resolved by domain §4 PeriodSpineConfigVO.maxHistoryQuarters (computed) + §5 SystemSpineConfig.effectiveMaxQuarters; #2 "Form layout P0 §4 invented" → resolved by canonical §4.1–4.6 (PATTERN-006, 3 sections)
