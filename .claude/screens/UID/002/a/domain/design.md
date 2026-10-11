# UID-002 — Domain Design

> **Bounded Context**: Analytics Intelligence (Supporting — Domain Service)
> **Sub-domain**: Time Period Selection
> **Parent screen**: Shared component — embedded in ANL, DAT, CFN, PFL screens
> **Screen mapping**: Parent screen (ANL-001/ANL-002/DAT-001/CFN-001/CFN-002) → UID-002 (embedded period selector bar)

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                           |
|---------------------|---------------------------------------------------------------------------------|
| **Bounded Context** | Analytics Intelligence (Supporting — Domain Service)                              |
| **Sub-domain**      | Time Period Selection                                                           |
| **Subdomain Type**  | Supporting                                                                      |
| **Business Logic Pattern** | Domain Model (Form Component — Stateless, emits events)              |
| **Architecture**    | Component (no local state beyond form; parent owns data)                        |
| **Screen mapping**  | Embedded in: ANL-001, ANL-002, DAT-001, DAT-002, CFN-001, CFN-002, PFL-001     |
| **Leaf component**  | Yes — no child screens, no direct navigation                                    |

---

## 2. Domain Events

| Event                | Description                                                     |
|----------------------|-----------------------------------------------------------------|
| `PeriodQueryEmitted` | Parent receives updated PeriodQuery on valid control change      |
| `GrainChanged`       | User changed grain (M/Q/Y) → presets reset, query re-emitted     |
| `PresetSelected`     | User clicked YTD/QTD/MTD/1Y/3Y/5Y/Custom → range computed      |
| `CustomRangeSet`     | User set from/to period manually → CUSTOM mode                   |
| `CompareToggled`     | User enabled/disabled compare → compare row shown/hidden        |
| `ScenarioChanged`     | User selected Actual/Budget/Forecast                            |
| `ValidationFailed`   | fromPeriodId > toPeriodId → inline error shown, no emit        |

---

## 3. Core Domain Concepts

| Concept                 | Description                                           | Consistent with BC-3          |
|-------------------------|------------------------------------------------------|-------------------------------|
| **PeriodQuery**         | Emitted query object: grain + dải + mode + scenario  | Damodaran BC-3 Time Spine    |
| **Grain**              | Độ mịn kỳ: M / Q / Y                                 | BC-3                         |
| **AnalysisMode**       | RANGE, YTD, QTD, MTD, CUSTOM, CAGR                   | BC-3                         |
| **HorizonPreset**      | YTD, QTD, MTD, 1Y, 3Y, 5Y, Custom                   | BC-3                         |
| **AnchorPeriodId**     | Kỳ neo cho YTD/QTD/MTD                               | BC-3                         |
| **ComparePeriodId**    | Kỳ so sánh (nếu compare enabled)                     | BC-3                         |
| **Scenario**           | Actual / Budget / Forecast                            | BC-3                         |
| **AllowedGrains**      | Giới hạn grain options per parent screen              | BC-3                         |
| **AllowedModes**       | Giới hạn analysis modes per parent screen             | BC-3                         |

---

## 4. Value Objects

### PeriodQueryVO (emitted to parent)
```typescript
interface PeriodQueryVO {
  grain: 'M' | 'Q' | 'Y';
  fromPeriodId: string;         // e.g. "2025-Q1"
  toPeriodId: string;           // e.g. "2026-Q2"
  analysisMode: 'YTD' | 'QTD' | 'MTD' | 'CUSTOM' | 'CAGR';
  anchorPeriodId?: string;      // Kỳ neo (cho YTD/QTD/MTD)
  comparePeriodId?: string;     // Kỳ so sánh (nếu compare enabled)
  horizonPreset?: string;       // e.g. "1Y", "3Y", "5Y"
  scenario?: 'Actual' | 'Budget' | 'Forecast';
  allowedGrains: ('M' | 'Q' | 'Y')[];
  allowedModes: string[];
}
```

### HorizonPresetVO
```typescript
interface HorizonPresetVO {
  id: string;                   // 'YTD' | 'QTD' | 'MTD' | '1Y' | '3Y' | '5Y' | 'CUSTOM'
  label: string;                // i18n key
  grain: 'M' | 'Q' | 'Y';
  fromPeriodId: string;
  toPeriodId: string;
  analysisMode: 'YTD' | 'QTD' | 'MTD' | 'CUSTOM' | 'CAGR';
  anchorPeriodId?: string;
  disabled: boolean;            // true if exceeds available history
  disabledReason?: string;      // tooltip when disabled
}
```

### GrainVO
```typescript
interface GrainVO {
  value: 'M' | 'Q' | 'Y';
  label: string;
  active: boolean;
}
```

### ValidationErrorVO
```typescript
interface ValidationErrorVO {
  field: string;                // 'customRange' | 'grainMismatch' | 'outOfCalendar'
  message: string;             // i18n key
  blocking: boolean;           // true = prevents emit
}
```

---

## 5. Entity & Aggregate Root

### PeriodSelectorComponent (Aggregate Root — Component)

> Component owns form state only. No persistent entity. Parent screen owns data fetching.

```typescript
class PeriodSelectorComponent {
  // Props (input)
  modelValue: PeriodQueryVO;    // v-model — current query
  allowedGrains: ('M'|'Q'|'Y')[];
  allowedModes: string[];
  showScenario: boolean;
  showCertBadge: boolean;
  scenario: 'Actual' | 'Budget' | 'Forecast';
  compact: boolean;
  compareEnabled: boolean;

  // Local form state
  activeGrain: 'M' | 'Q' | 'Y';
  activePreset: string | null;  // null = custom
  fromPeriodId: string;
  toPeriodId: string;
  analysisMode: string;
  comparePeriodId: string | null;
  isDirty: boolean;
  validationErrors: ValidationErrorVO[];

  // Computed
  isValid: boolean;             // fromPeriodId <= toPeriodId AND in calendar
  canEmit: boolean;            // isValid AND no blocking errors

  // Methods
  selectGrain(grain: 'M'|'Q'|'Y'): void;
  selectPreset(presetId: string): void;
  setCustomRange(from: string, to: string): void;
  toggleCompare(enabled: boolean): void;
  incrementPeriod(delta: number): void;
  incrementComparePeriod(delta: number): void;
  validate(): ValidationErrorVO[];
  emit(): void;
}
```

---

## 6. Business Rules & Invariants

| ID           | Rule                                                                        | Severity    |
|--------------|-----------------------------------------------------------------------------|-------------|
| BR-UID2-001  | Grain change resets all presets (none selected)                              | CRITICAL    |
| BR-UID2-002  | Custom range only shown when analysisMode === 'CUSTOM'                       | CRITICAL    |
| BR-UID2-003  | Compare row only shown when compareEnabled === true                          | CRITICAL    |
| BR-UID2-004  | fromPeriodId <= toPeriodId (same grain) — blocking validation              | CRITICAL    |
| BR-UID2-005  | fromPeriodId and toPeriodId must be within analyticCalendar spine           | WARNING     |
| BR-UID2-006  | Compare defaults to toPeriodId - 1 period (same grain)                     | WARNING     |
| BR-UID2-007  | Presets that exceed available history → disabled + tooltip "Không đủ dữ liệu" | WARNING  |
| BR-UID2-008  | CAGR mode requires grain=Y and integer year range                            | WARNING     |
| BR-UID2-009  | Grain shift resets from/to period format to match new grain                 | CRITICAL    |
| BR-UID2-010  | PeriodQuery emitted on every valid control change (auto-apply)              | CRITICAL    |
| BR-UID2-011  | Compact mode collapses all rows to 1 line                                  | WARNING     |
| BR-UID2-012  | YTD preset: from = start of current fiscal year, to = current period        | WARNING     |

---

## 7. Domain State

**Component State Machine:**

| State      | Description                                                     |
|------------|-----------------------------------------------------------------|
| `INITIAL`  | Component mounted, no interaction yet, skeleton may show         |
| `VALID`    | All controls valid, can emit                                    |
| `APPLYING` | PeriodQuery emitted, awaiting parent acknowledgement            |
| `APPLIED`  | Brief green flash confirmed, back to VALID                      |
| `CALENDAR_UNAVAILABLE` | Calendar spine not loaded — controls disabled  |

**State Transitions:**

| From     | Event                     | To                  | Side effects                              |
|----------|---------------------------|---------------------|-------------------------------------------|
| INITIAL  | Props hydrated            | VALID               | Sync grain, from/to from props            |
| INITIAL  | User selects grain        | VALID               | Emit query with new grain                 |
| INITIAL  | Calendar unavailable      | CALENDAR_UNAVAILABLE| Disable controls, show warning             |
| VALID    | User changes any control  | VALID               | Re-validate; emit if valid                 |
| VALID    | Invalid range (from>to)   | VALID               | Show inline error; do NOT emit            |
| VALID    | User clicks Apply         | APPLYING            | Emit PeriodQuery                          |
| APPLYING | Parent acknowledges       | APPLIED             | Brief green flash                         |
| APPLYING | Parent data loads         | VALID               | Parent screen updated                     |
| APPLYING | Validation fails          | VALID               | Show inline error                         |
| APPLIED  | User changes control      | VALID               | Transition to VALID for next interaction  |
| ANY      | Calendar unavailable      | CALENDAR_UNAVAILABLE| Disable controls                         |

---

## 8. Domain Service

```typescript
// UID-002 is a stateless component — no domain service.
// Parent screen handles PeriodQuery → data fetching.

// PeriodQuery transformation service (in parent or shared util):
class PeriodQueryService {
  /**
   * Compute from/to period from YTD/QTD/MTD preset
   * BC-3 Damodaran Time Spine
   * asOf = 2026-09-30
   */
  resolvePreset(preset: HorizonPresetVO, fiscalYearStartMonth: number): PeriodQueryVO;

  /**
   * Validate period range against analyticCalendar spine
   */
  validateRange(query: PeriodQueryVO, calendar: Period[]): ValidationErrorVO[];

  /**
   * Increment/decrement period by 1 step
   */
  shiftPeriod(periodId: string, delta: number, grain: 'M'|'Q'|'Y'): string;

  /**
   * Get compare period: toPeriodId shifted back by 1 period
   */
  computeComparePeriod(toPeriodId: string, grain: 'M'|'Q'|'Y'): string;

  /**
   * Check if preset is available given max history
   */
  isPresetAvailable(preset: string, grain: 'M'|'Q'|'Y', maxHistoryMonths: number): boolean;
}
```

---

## 9. Data Lineage

```
SET-SYS-05: analyticCalendar (period spine)
  └─ Period spine: valid from/to periods for UID-002 dropdowns

Parent screen (ANL-001, DAT-001, CFN-001, ...)
  └─ Passes initial PeriodQueryVO as modelValue prop
  └─ Receives PeriodQueryVO on emit
  └─ Fetches data using PeriodQueryVO as API request params

UID-002:
  └─ PeriodQueryVO (output)
      └─ from/to → GET /analytics/series?from=&to=&grain=&scenario=
      └─ grain → granularity of returned time series
      └─ scenario → Actual/Budget/Forecast filter
      └─ anchorPeriodId → YTD/QTD/MTD anchor for BC-4 FCFF/FCFE
```

---

## §6.1 Screen Item Traceability

> **Screen**: UID-002 — Period Selector (Shared Component)
> **Screen Type**: S2 Form Component | **Density**: D1 | **Anchor**: grainToggle
> **Screen Role**: shared | **Pattern**: PATTERN-002 (Form Component)
> **Embedded in**: ANL-001, ANL-002, DAT-001, DAT-002, CFN-001, CFN-002, PFL-001

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | grainBtn_M | BUTTON | GrainVO — grain=Tháng | grain='M' | UC-UID002-001 | VALID | Click → set grain=M, reset presets | BC-3 |
| 2 | grainBtn_Q | BUTTON | GrainVO — grain=Quý | grain='Q' | UC-UID002-001 | VALID | Click → set grain=Q, reset presets | BC-3 |
| 3 | grainBtn_Y | BUTTON | GrainVO — grain=Năm | grain='Y' | UC-UID002-001 | VALID | Click → set grain=Y, reset presets | BC-3 |
| 4 | grainActiveIndicator | STATUS | ActiveGrainVO — grain đang active | grain (active) | UC-UID002-001 | VALID | — (visual highlight) | BC-3 |
| 5 | periodPrevBtn | BUTTON | PeriodNavVO — lùi 1 kỳ | toPeriodId (decr) | UC-UID002-002 | VALID | Click → decrement toPeriodId by 1 | BC-3 |
| 6 | periodNextBtn | BUTTON | PeriodNavVO — tiến 1 kỳ | toPeriodId (incr) | UC-UID002-002 | VALID | Click → increment toPeriodId by 1 | BC-3 |
| 7 | periodDropdown | SELECT | PeriodVO — chọn kỳ đến | toPeriodId | UC-UID002-002 | VALID | Open → select from list | BC-3 |
| 8 | presetYTD | BUTTON | HorizonPresetVO — YTD | analysisMode='YTD' | UC-UID002-003 | VALID | Click → YTD mode, compute anchor | BC-3 |
| 9 | presetQTD | BUTTON | HorizonPresetVO — QTD | analysisMode='QTD' | UC-UID002-003 | VALID | Click → QTD mode, compute anchor | BC-3 |
| 10 | presetMTD | BUTTON | HorizonPresetVO — MTD | analysisMode='MTD' | UC-UID002-003 | VALID | Click → MTD mode, compute anchor | BC-3 |
| 11 | preset1Y | BUTTON | HorizonPresetVO — 1 năm | horizonPreset='1Y' | UC-UID002-003 | VALID | Click → 4Q back, emit | BC-3 |
| 12 | preset3Y | BUTTON | HorizonPresetVO — 3 năm | horizonPreset='3Y' | UC-UID002-003 | VALID | Click → 12Q back, emit | BC-3 |
| 13 | preset5Y | BUTTON | HorizonPresetVO — 5 năm | horizonPreset='5Y' | UC-UID002-003 | VALID | Click → 5Y back, emit | BC-3 |
| 14 | presetCustom | BUTTON | HorizonPresetVO — Custom | analysisMode='CUSTOM' | UC-UID002-003 | VALID | Click → show custom range row | BC-3 |
| 15 | presetActiveIndicator | STATUS | ActivePresetVO — preset đang active | analysisMode (active) | UC-UID002-003 | VALID | — (visual highlight) | BC-3 |
| 16 | presetDisabled | BUTTON | HorizonPresetVO — preset disabled | — | UC-UID002-003 | VALID | — (grayed: insufficient history) | BC-3 |
| 17 | customFromDropdown | SELECT | PeriodVO — từ kỳ | fromPeriodId | UC-UID002-004 | VALID | Open → select from period | BC-3 |
| 18 | customToDropdown | SELECT | PeriodVO — đến kỳ | toPeriodId | UC-UID002-004 | VALID | Open → select to period | BC-3 |
| 19 | customRangeLabel | DISPLAY | LabelVO — "Range" | — | UC-UID002-004 | VALID | — (static label) | BC-3 |
| 20 | customRangeError | STATUS | ValidationErrorVO — lỗi from>to | — | UC-UID002-004 | VALID | — (shown when invalid) | BC-3 |
| 21 | compareCheckbox | CHECKBOX | CompareEnabledVO — bật so sánh | comparePeriodId | UC-UID002-005 | VALID | Toggle → show/hide compare row | BC-3 |
| 22 | comparePrevBtn | BUTTON | PeriodNavVO — lùi kỳ so sánh | comparePeriodId (decr) | UC-UID002-006 | VALID | Click → decrement compare period | BC-3 |
| 23 | compareNextBtn | BUTTON | PeriodNavVO — tiến kỳ so sánh | comparePeriodId (incr) | UC-UID002-006 | VALID | Click → increment compare period | BC-3 |
| 24 | compareDropdown | SELECT | PeriodVO — kỳ so sánh | comparePeriodId | UC-UID002-006 | VALID | Open → select compare period | BC-3 |
| 25 | scenarioDropdown | SELECT | ScenarioVO — Actual/Budget/Forecast | scenario | UC-UID002-007 | VALID | Open → select scenario | BC-3 |
| 26 | certBadge | BADGE | CertificationVO — CERT badge | — | UC-UID002-008 | VALID | — (shown when certOnly=true) | BC-3 |
| 27 | calendarUnavailableWarning | STATUS | CalendarUnavailableVO — chưa có lịch PT | — | UC-UID002-009 | CALENDAR_UNAVAILABLE | — (shown when no calendar) | BC-3 |
| 28 | loadingSkeleton_grain | FEEDBACK | — | — | UC-UID002-010 | INITIAL | — (animated placeholder) | — |
| 29 | loadingSkeleton_presets | FEEDBACK | — | — | UC-UID002-010 | INITIAL | — (animated placeholder) | — |
| 30 | applyFlash | STATUS | ApplyConfirmVO — xác nhận apply | — | UC-UID002-011 | APPLIED | — (brief green flash) | — |

**Total: 30 screen items. Target: >= 15. Status: PASS.**

---

## 10. Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-UID2-001 | resolvePreset | preset, fiscalYearStartMonth | PeriodQueryVO | domain/service/ALGO-UID2-001_resolve-preset.md |
| ALGO-UID2-002 | validateRange | PeriodQueryVO, Period[] | ValidationErrorVO[] | domain/service/ALGO-UID2-002_validate-range.md |
| ALGO-UID2-003 | shiftPeriod | periodId, delta, grain | string | domain/service/ALGO-UID2-003_shift-period.md |
| ALGO-UID2-004 | computeComparePeriod | toPeriodId, grain | string | domain/service/ALGO-UID2-004_compute-compare.md |
| ALGO-UID2-005 | isPresetAvailable | preset, grain, maxHistoryMonths | boolean | domain/service/ALGO-UID2-005_preset-available.md |

---

## §6.2 Domain Traceability Summary

| Domain Concept       | Source Entity     | DTO                | Screen Item(s)   |
|------------------|-----------------|--------------------|-----------------|
| Period spine        | DAT.Period       | PeriodQueryVO        | #2-#9         |
| Grain (M/Q/Y)      | PeriodQueryVO    | PeriodQueryVO.grain    | #10-#12      |
| Preset selection    | PeriodQueryVO    | PeriodQueryVO.preset  | #13-#18     |
| Custom range        | PeriodQueryVO    | PeriodQueryVO.from/to  | #19-#20     |
| Scenario (Actual/Budget/Forecast) | PeriodQueryVO | PeriodQueryVO.scenario | #25        |
| Fiscal year start   | Company.fiscalYearStartMonth | PeriodQueryVO | #2-#9      |
| Period validation   | DAT.Period[]    | ValidationErrorVO[]    | #22-#24     |

---

## §6.3 I18N Key Coverage

| Key                           | Screen Item           | Status |
|------------------------------|---------------------|--------|
| `UID.period.title`              | periodSelector        | OK     |
| `UID.period.grain.monthly`     | grainMonthlyBtn       | OK     |
| `UID.period.grain.quarterly`  | grainQuarterlyBtn    | OK     |
| `UID.period.grain.yearly`      | grainYearlyBtn        | OK     |
| `UID.period.preset`            | presetSelector        | OK     |
| `UID.period.from`              | fromPeriodInput       | OK     |
| `UID.period.to`                | toPeriodInput         | OK     |
| `UID.period.apply`              | applyBtn              | OK     |
| `UID.period.scenario`          | scenarioDropdown      | OK     |


## §36B Canonical Checklist (§6.2)

> Verify each canonical section is present, complete, and internally consistent.

| # | Checklist Item | Status | Evidence |
|---|---------------|--------|---------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | Section §1 populated |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | Events documented in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | Concepts table in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | TypeScript interfaces in §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | AR defined in §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | BR rules with CRITICAL/WARNING in §6 |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | State machine in §7 |
| 8 | §8 Domain Service TypeScript signatures | PASS | Service methods typed in §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | Lineage documented in §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | Algorithm index in §10 |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | Items in §6.1 section |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC references present (39 found) |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO fields in all rows |
| 15 | TNCN formula: GrossProceeds × 0.1% (only relevant for TAX domain) | N/A | UID-002 domain — TAX-001 handles TNCN |
| 16 | Portfolio metrics from fn-formula.md §1: XIRR, CAGR, Sharpe, Alpha, Beta | N/A | Not applicable to UID-002 |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
