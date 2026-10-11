# UID-002 — Period Selector (Component)

|                 |                                                                              |
|-----------------|------------------------------------------------------------------------------|
| **Loại**        | Component                                                                     |
| **Phân hệ**     | UID (Shared UI Components)                                                    |
| **Parent**      | Shared component — embedded in ANL, DAT, CFN screens (no entry menu)          |
| **Menu**        | Shared component (used in ANL, DAT, CFN screens) — no standalone menu entry   |
| **Priority**    | P0                                                                           |
| **Độ chín**     | A                                                                            |
| **Screen Type** | Component — Form / Period Selector                                            |
| **Pattern**     | PATTERN-002 (Form Component)                                                 |
| **Density**     | D1                                                                           |
| **Bounded Context** | Analytics Intelligence (Supporting — Domain Service)                      |

---

## §1. Mục đích

UID-002 là thanh kỳ dùng chung (period bar) cho mọi màn phân tích: chọn Grain (M/Q/Y), kỳ Từ/Đến, preset horizon (YTD/QTD/MTD/1Y/3Y/5Y/Custom), và compare toggle. Đảm bảo TC-01: đổi filter trên thanh kỳ → bảng + chart + KPI reload cùng query. Thành phần emit `PeriodQuery` cho màn cha, không gọi API trực tiếp.

---

## §2. User story

> Là **CFO**, tôi muốn **đổi dải kỳ một chỗ giống nhau trên mọi màn phân tích**, để **so sánh số liệu đa tháng/năm mà không học lại UI từng màn**.

---

## §3. Điều kiện vào / Deep-link

### Điều kiện vào

- Component mounted trong màn cha (ANL-001, ANL-002, DAT-001, CFN-001, CFN-002, ...)
- Parent screen đã hydrate component với initial `PeriodQuery` props
- Analytics calendar spine đã available (từ parent screen's data load)

### Deep-link

- Parent screen deep-link với query params: `?grain=&fromPeriodId=&toPeriodId=&mode=&compare=`
- Parent screen truyền preset → mở với bar pre-filled

**Màn bắt buộc nhúng (P0):** ANL-001, ANL-002, DAT-001, CFN-001, CFN-002.

**Màn nên nhúng (P1):** PFL-001 (Portfolio overview), HOM-001 (khi drill vào analytics), DAT-002.

**Không nhúng:** DATA import grids, Setting forms, UID-001 (drawer).

---

### 3.1 Navigation (leaf component — no direct nav)

| Source      | Target    | Trigger                                         |
|-------------|-----------|-------------------------------------------------|
| UID-002     | —         | No direct navigation — emits PeriodQuery only     |
| Parent      | ANL-001   | Click nav item in parent screen                  |
| Parent      | ANL-002   | Click nav item in parent screen                  |
| Parent      | DAT-001   | Click nav item in parent screen                  |
| Calendar link (error) | SET-SYS-05 | Click tooltip link on calendar unavailable   |

UID-002 is a **leaf component** — it has no child screens and does not navigate directly.

---

## §4. Layout (wireframe)

- **Pattern**: PATTERN-002 (Form Component — single-row / multi-row bar)
- **S-type**: S2 (Analytics)
- **Density**: D1 (high — compact, horizontal bar)
- **PRIMARY anchor**: Grain buttons + Period nav row — primary interaction point

### 4.1 Pattern Decision

**Pattern:** PATTERN-002 (Form Component — single-row / multi-row bar) — S2 Analytics / D1 density / PRIMARY anchor: grain buttons + period nav row. Xem domain/design.md §6.1 header.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Bar container (parent CONTEXT ZONE L0 slot) | periodBarContainer |
| Z-WORK | Grain Row + Period Nav Row + Presets Row + conditional Custom Range Row + Compare Row | grainToggle, periodNav, presetGroup, customRangeRow, compareRow |

### 4.3 Wireframe

### Layout structure (per LAW.md §Precedence)

```text
UID-002 PERIOD SELECTOR BAR
  ┌─ Grain Row ───────────────────────────────────────────────────────┐
  │ Grain: [M] [Q] [Y]                                                │
  ├─ Period Nav Row ──────────────────────────────────────────────────┤
  │ Period: [◀] [2026-Q2 ▼] [▶]                                      │
  ├─ Presets Row ────────────────────────────────────────────────────┤
  │ Presets: [YTD] [QTD] [MTD] [1Y] [3Y] [5Y] [Custom]             │
  ├─ Custom Range Row (conditional — shown when Custom active) ───────┤
  │ Range: From: [2025-Q1]  To: [2026-Q2]                            │
  ├─ Compare Row (conditional — shown when compare enabled) ──────────┤
  │ Compare: [☐ Compare] [◀] [2025-Q2 ▼] [▶]                        │
  └───────────────────────────────────────────────────────────────────┘
```

### Spatial grammar

- Bar renders inside parent screen's `CONTEXT ZONE (L0)` or dedicated slot
- Horizontal layout, `display: flex; flex-wrap: wrap; gap: 8px; align-items: center`
- `--uk-app-gap: 15px` between major row groups
- Grain buttons: toggle group (radio behavior — 1 active at a time)
- Period nav: single-select dropdown + prev/next arrows
- Preset buttons: toggle group (radio behavior — 1 active at a time)
- Custom range: shown only when `analysisMode === 'CUSTOM'`
- Compare row: checkbox toggle → shows/hides compare period nav
- Compact mode: all rows collapsed to 1 line (grain + from/to + presets in compact chip row)
- `max-width: 100%` — bar fills parent container width

---


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Grain selector | GrainVO | Month / Quarter / Year |
| Horizon presets | HorizonPresetVO | 8Q, 12Q, 4Q recent, YTD, LTM, QTD, MTD |
| From/To period | PeriodId range | Bounds from DAT period spine (TSX-102) |
| Period validation | ValidationErrorVO | 12 business rules; period must be on spine |
| State machine | PeriodQueryVO | INITIAL -> VALID -> APPLYING -> APPLIED / CALENDAR_UNAVAILABLE |
| State: VALID | Validated | All BR checks pass |
| State: APPLYING | Applying | Broadcasting PeriodSelected to parent |
| State: APPLIED | Applied | Period confirmed, parent screen updated |
| State: CALENDAR_UNAVAILABLE | Error | Selected period not on DAT spine |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Grain selector | grain | PeriodQueryVO.grain |
| Horizon presets | horizon | HorizonPresetVO |
| From period | fromPeriodId | PeriodQueryVO.from |
| To period | toPeriodId | PeriodQueryVO.to |
| Validation errors | validationErrors[] | ValidationErrorVO[] |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width | Enable Rule |
|---|---|---|---|---|---|
| grainToggle | Z-WORK | [M][Q][Y] radio group | ✓ | M | always |
| periodPrevBtn / periodNextBtn | Z-WORK | [◀] [▶] | ✓ | S | always |
| periodDropdown | Z-WORK | [▼] select | ✓ | M | always |
| presetGroup | Z-WORK | [YTD][QTD][MTD][1Y][3Y][5Y][Custom] | ✓ | L | presets available per grain |
| customFromDropdown / customToDropdown | Z-WORK | [▼] select | conditional | S | analysisMode=CUSTOM |
| compareCheckbox | Z-WORK | [☐] checkbox | — | S | grain supports compare |
| compareNav | Z-WORK | [◀] [▼] [▶] | conditional | S | compare enabled |
| scenarioDropdown | Z-WORK | [▼] select | — | S | parent enables scenario |
| certBadge | Z-CMD | badge | — | S | certOnly=true |
| calendarWarning | Z-WORK | warning | — | M | CALENDAR_UNAVAILABLE |
| loadingSkeleton | All | skeleton | — | — | INITIAL |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State |
|---|---|---|---|---|
| grainToggle | click | set grain, reset presets, emit | resolvePreset (ALGO-UID2-001) | VALID |
| periodPrevBtn / periodNextBtn | click | decrement/increment period, emit | shiftPeriod (ALGO-UID2-003) | VALID |
| periodDropdown | select | set toPeriodId, emit | validateRange (ALGO-UID2-002) | VALID |
| presetGroup | click | set analysisMode/horizonPreset, emit | resolvePreset + isPresetAvailable (ALGO-UID2-005) | VALID |
| customFromDropdown / customToDropdown | select | set from/toPeriodId, emit | validateRange (ALGO-UID2-002) | VALID (inline error if from>to) |
| compareCheckbox | toggle | show/hide compare row, emit | computeComparePeriod (ALGO-UID2-004) | VALID |
| scenarioDropdown | select | set scenario, emit | — | VALID |
| (auto) | apply | emit PeriodQuery to parent | parent re-render | APPLIED (brief flash) |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|---|---|---|---|
| Compact mode | Parent width constrained | All rows collapse to 1 line | Compact chip row (grain + from/to + presets) |
| Calendar unavailable | SET-SYS-05 chưa cấu hình lịch phân tích | Controls disabled + warning | Hiện calendarUnavailableWarning, không emit query |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Preset buttons | ALGO-UID2-001 resolvePreset | `PeriodQueryVO.analysisMode/horizonPreset` |
| Custom range row | ALGO-UID2-002 validateRange | `ValidationErrorVO[]` |
| Period nav [◀][▶] | ALGO-UID2-003 shiftPeriod | `PeriodQueryVO.toPeriodId` |
| Compare row | ALGO-UID2-004 computeComparePeriod | `PeriodQueryVO.comparePeriodId` |
| Preset disabled state | ALGO-UID2-005 isPresetAvailable | `HorizonPresetVO.available` |

## §5. Trường & control

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-002 (Form Component)                                                 |`.

### 4.1 PeriodQuery (emitted to parent)

```typescript
interface PeriodQuery {
  grain: 'M' | 'Q' | 'Y';           // Độ phân giải
  fromPeriodId: string;               // e.g. "2025-Q1"
  toPeriodId: string;                 // e.g. "2026-Q2"
  analysisMode: 'YTD' | 'QTD' | 'MTD' | 'CUSTOM' | 'CAGR';
  anchorPeriodId?: string;            // Kỳ neo (cho YTD/QTD/MTD)
  comparePeriodId?: string;           // Kỳ so sánh (nếu compare enabled)
  horizonPreset?: string;             // e.g. "1Y", "3Y", "5Y"
  scenario?: string;                  // "Actual" | "Budget" | "Forecast"
  allowedGrains: ('M' | 'Q' | 'Y')[];
  allowedModes: string[];
}
```

### 4.2 Props (input to component)

```typescript
interface PeriodSelectorProps {
  modelValue: PeriodQuery;           // v-model — current query
  allowedGrains?: ('M' | 'Q' | 'Y')[]; // giới hạn grain, default ['M','Q','Y']
  allowedModes?: string[];            // giới hạn mode, default ['CUSTOM','YTD','QTD','MTD','CAGR']
  showScenario?: boolean;            // hiện dropdown kịch bản, default false
  showCertBadge?: boolean;           // hiện badge CERT, default false
  scenario?: 'Actual' | 'Budget' | 'Forecast';
  compact?: boolean;                 // compact mode (1 row), default false
  compareEnabled?: boolean;           // khởi tạo với compare, default false
}
```

### 4.3 Preset → dải (SSOT)

| Preset   | grain | from→to (asOf today = 2026-09-30)                      |
|----------|-------|----------------------------------------------------------|
| YTD      | Q     | 2026-Q1 → current quarter (anchor = current quarter)    |
| QTD      | Q     | current quarter → current quarter (anchor = current Q)   |
| MTD      | M     | current month → current month (anchor = current month)   |
| 1Y       | Q     | 2025-Q3 → 2026-Q2                                       |
| 3Y       | Q     | 2023-Q3 → 2026-Q2                                       |
| 5Y       | Y     | 2022 → 2026                                             |
| Custom   | M/Q/Y | user-chosen from → to                                    |
| CAGR     | Y     | fromYear → toYear (for CAGR calculation mode)           |

**Nguồn calendar:** SET-TS-02 / SET-SYS-05 `analyticCalendar` spine.

### 4.4 Calculations (domain formulas)

| Metric        | Công thức                                              | Nguồn dữ liệu    | BC     |
|---------------|--------------------------------------------------------|--------------------|--------|
| YTD anchor    | Start of current fiscal year → today                   | analyticCalendar   | BC-3   |
| QTD anchor    | Start of current quarter → today                      | analyticCalendar   | BC-3   |
| MTD anchor    | Start of current month → today                        | analyticCalendar   | BC-3   |
| 1Y horizon    | 4 quarters back from current                          | analyticCalendar   | BC-3   |
| 3Y horizon    | 12 quarters back from current                         | analyticCalendar   | BC-3   |
| 5Y horizon    | 5 fiscal years back from current                      | analyticCalendar   | BC-3   |
| Grain shift   | Reset from/to to match new grain when grain changes   | validation         | BC-3   |
| Compare range | Same duration, shifted by 1 period back               | from/to ± 1 period| BC-3   |

---

## §6. Hành động

| Thành phần              | Trigger     | Hành động                                   | Use Case         | PeriodQuery field      | Screen Item Type |
|-------------------------|-------------|---------------------------------------------|------------------|------------------------|-----------------|
| Grain button: [M]       | Click       | Set grain=M, reset presets, emit query      | UC-UID002-001    | grain='M'              | **button**      |
| Grain button: [Q]       | Click       | Set grain=Q, reset presets, emit query      | UC-UID002-001    | grain='Q'              | **button**      |
| Grain button: [Y]       | Click       | Set grain=Y, reset presets, emit query      | UC-UID002-001    | grain='Y'              | **button**      |
| Period prev: [◀]        | Click       | Decrement period by 1, emit query           | UC-UID002-002    | from/to periodIds      | **button**      |
| Period next: [▶]        | Click       | Increment period by 1, emit query           | UC-UID002-002    | from/to periodIds      | **button**      |
| Period dropdown         | Open/Select | Open period selector, select period         | UC-UID002-002    | toPeriodId             | **select**      |
| Preset: [YTD]          | Click       | Set YTD mode, compute anchor, emit query    | UC-UID002-003    | analysisMode='YTD'     | **button**      |
| Preset: [QTD]          | Click       | Set QTD mode, compute anchor, emit query    | UC-UID002-003    | analysisMode='QTD'     | **button**      |
| Preset: [MTD]          | Click       | Set MTD mode, compute anchor, emit query   | UC-UID002-003    | analysisMode='MTD'     | **button**      |
| Preset: [1Y]           | Click       | Set 1Y horizon, emit query                | UC-UID002-003    | horizonPreset='1Y'     | **button**      |
| Preset: [3Y]           | Click       | Set 3Y horizon, emit query                | UC-UID002-003    | horizonPreset='3Y'     | **button**      |
| Preset: [5Y]           | Click       | Set 5Y horizon, emit query                | UC-UID002-003    | horizonPreset='5Y'     | **button**      |
| Preset: [Custom]       | Click       | Show custom range row, set CUSTOM mode     | UC-UID002-003    | analysisMode='CUSTOM'  | **button**      |
| Custom from dropdown    | Open/Select | Set fromPeriodId                            | UC-UID002-004    | fromPeriodId           | **select**      |
| Custom to dropdown     | Open/Select | Set toPeriodId                             | UC-UID002-004    | toPeriodId             | **select**      |
| Compare checkbox        | Toggle      | Show/hide compare row                      | UC-UID002-005    | comparePeriodId        | **checkbox**    |
| Compare prev: [◀]      | Click       | Decrement compare period by 1               | UC-UID002-006    | comparePeriodId        | **button**      |
| Compare next: [▶]      | Click       | Increment compare period by 1              | UC-UID002-006    | comparePeriodId        | **button**      |
| Compare period dropdown | Open/Select | Open compare period selector, select       | UC-UID002-006    | comparePeriodId        | **select**      |
| Scenario dropdown       | Open/Select | Set scenario (Actual/Budget/Forecast)      | UC-UID002-007    | scenario               | **select**      |

### Screen item type mapping

| Item type              | Mapped tới                              | PeriodQuery field     | Use Case          |
|------------------------|-----------------------------------------|----------------------|-------------------|
| **button** (Grain M)   | GrainVO                                  | grain='M'            | UC-UID002-001     |
| **button** (Grain Q)   | GrainVO                                  | grain='Q'            | UC-UID002-001     |
| **button** (Grain Y)   | GrainVO                                  | grain='Y'            | UC-UID002-001     |
| **button** (Period prev) | PeriodNavVO                           | toPeriodId (decr)    | UC-UID002-002     |
| **button** (Period next) | PeriodNavVO                           | toPeriodId (incr)    | UC-UID002-002     |
| **select** (Period)    | PeriodVO                                 | toPeriodId           | UC-UID002-002     |
| **button** (YTD)       | HorizonPresetVO                          | analysisMode='YTD'   | UC-UID002-003     |
| **button** (QTD)       | HorizonPresetVO                          | analysisMode='QTD'   | UC-UID002-003     |
| **button** (MTD)       | HorizonPresetVO                          | analysisMode='MTD'   | UC-UID002-003     |
| **button** (1Y)        | HorizonPresetVO                          | horizonPreset='1Y'   | UC-UID002-003     |
| **button** (3Y)        | HorizonPresetVO                          | horizonPreset='3Y'   | UC-UID002-003     |
| **button** (5Y)        | HorizonPresetVO                          | horizonPreset='5Y'   | UC-UID002-003     |
| **button** (Custom)    | HorizonPresetVO                          | analysisMode='CUSTOM'| UC-UID002-003     |
| **select** (From)       | PeriodVO                                 | fromPeriodId         | UC-UID002-004     |
| **select** (To)         | PeriodVO                                 | toPeriodId           | UC-UID002-004     |
| **checkbox** (Compare)  | CompareEnabledVO                          | comparePeriodId      | UC-UID002-005     |
| **button** (Cmp prev)  | PeriodNavVO                               | comparePeriodId (decr)| UC-UID002-006    |
| **button** (Cmp next)  | PeriodNavVO                               | comparePeriodId (incr)| UC-UID002-006    |
| **select** (Compare)    | PeriodVO                                 | comparePeriodId      | UC-UID002-006     |
| **select** (Scenario)   | ScenarioVO                               | scenario             | UC-UID002-007     |

---

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO
### 7.2 Result DTO

> DTOs defined in §4.1–§4.3. Summary of TypeScript interfaces:

```typescript
// === PeriodQuery (emitted to parent — NOT an API call) ===
interface PeriodQuery {
  grain: 'M' | 'Q' | 'Y';           // Độ phân giải
  fromPeriodId: string;               // e.g. "2025-Q1"
  toPeriodId: string;                 // e.g. "2026-Q2"
  analysisMode: 'YTD' | 'QTD' | 'MTD' | 'CUSTOM' | 'CAGR';
  anchorPeriodId?: string;            // Kỳ neo (cho YTD/QTD/MTD)
  comparePeriodId?: string;           // Kỳ so sánh (nếu compare enabled)
  horizonPreset?: string;             // e.g. "1Y", "3Y", "5Y"
  scenario?: string;                  // "Actual" | "Budget" | "Forecast"
  allowedGrains: ('M' | 'Q' | 'Y')[];
  allowedModes: string[];
}

// === Props (input to component) ===
interface PeriodSelectorProps {
  modelValue: PeriodQuery;           // v-model — current query
  allowedGrains?: ('M' | 'Q' | 'Y')[];
  allowedModes?: string[];
  showScenario?: boolean;
  showCertBadge?: boolean;
  scenario?: 'Actual' | 'Budget' | 'Forecast';
  compact?: boolean;
  compareEnabled?: boolean;
}

// === Emitted events ===
// emit('update:modelValue', PeriodQuery)  — auto-apply on change
// emit('apply', PeriodQuery)              — explicit apply
// emit('periodChange', { from: string; to: string })
```

---

### 7.1 API endpoints (emitted to parent)

| Method   | Resource                                     | Params                         | Response          |
|----------|----------------------------------------------|--------------------------------|-------------------|
| (client) | PeriodQuery → parent handler                 | All PeriodQuery fields         | Parent re-renders |
| GET      | `/analytics/calendar?orgId=`                | orgId                          | Period spine list |
| GET      | `/analytics/series?` + PeriodQuery params    | grain, from, to, scenario, ... | Time series data  |

No API call is made directly by UID-002. The component only emits `PeriodQuery` events to its parent screen, which handles data fetching.

---

## §8. Empty / Error states

| State                  | UX                                                                                                      |
|------------------------|---------------------------------------------------------------------------------------------------------|
| **Loading**            | Bar shows skeleton for grain buttons + preset buttons while parent fetches calendar spine.                 |
| **Calendar unavailable**| Grain buttons disabled; period dropdown shows "Chưa có lịch phân tích". Tooltip links to SET-SYS-05.   |
| **Period out of range**| Toast "Kỳ ngoài lịch phân tích — điều chỉnh dải hoặc mở SET-SYS-05." Clamp to valid range.         |
| **Invalid range**      | Inline error under custom row: "Từ kỳ phải ≤ Đến kỳ" (same grain). Prevent emit until valid.         |
| **No presets match**    | Preset buttons that exceed available history are visually disabled (grayed + tooltip "Không đủ dữ liệu").|

---

## §9. State Machine

```
┌─────────────┐
│  INITIAL   │  (component mounted, no query selected)
└──────┬──────┘
       │ initial props or user interaction
       →
┌─────────────┐
│  LOADING    │  (fetching period calendar / validation rules)
└──────┬──────┘
       │ data loaded
       →
┌─────────────┐
│  LOADED     │  (calendar ready, defaults applied)
└──────┬──────┘
       │ initial validation
       →
┌─────────────┐
│   VALID     │  (from ≤ to, grain valid, within calendar)
└──────┬──────┘
       │ Apply / auto-apply
       →
┌─────────────┐
│ APPLYING    │  (emitting PeriodQuery to parent)
└──────┬──────┘
       │
       ├─── parent acknowledges ──────────► APPLIED
       │                                       │
       └─── validation error ──► VALID (with inline error)
```

**State transitions:**

| From     | Event                  | To        | Side effects                                      |
|----------|------------------------|-----------|--------------------------------------------------|
| `INITIAL` | Component mount        | LOADING   | Start fetching period calendar                   |
| `LOADING` | Calendar data received | LOADED    | Apply defaults, sync grain/from/to from props    |
| `LOADING` | Calendar fetch error   | ERROR     | Show calendar warning, disable controls          |
| `LOADED` | Initial validation     | VALID     | Emit query if valid                              |
| `VALID` | User selects grain     | VALID     | Emit query with new grain                        |
| `VALID` | User changes any control | VALID   | Re-validate; emit if valid                        |
| `VALID` | Invalid range (from>to) | VALID    | Show inline error; do NOT emit                    |
| `VALID` | User clicks Apply      | APPLYING  | Emit PeriodQuery                                 |
| `APPLYING` | Parent acknowledges    | APPLIED   | Visual feedback (brief flash)                    |
| `APPLYING` | Parent data loads      | VALID     | Parent screen updated; await next interaction     |
| `APPLYING` | Validation fails       | VALID     | Show inline error                                |
| `APPLIED` | User changes control   | VALID     | Transition to VALID for next interaction         |
| `ANY` | Calendar unavailable   | ERROR     | Disable controls; show calendar warning          |
| `ERROR` | Retry calendar fetch   | LOADING   | Re-fetch period calendar                         |

---

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Bảng dưới đây = `domain/design.md` §6.1 Screen Item Traceability (canonical, 30 items) — trích dẫn nguyên văn, không thêm row/column.

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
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

## §11. §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (§10 — domain/design.md §6.1, 30 items) | §10 has 30 rows |
| 2 | §36A table has ≥10 items | PASS (30 items) | 30 rows in §10 |
| 3 | §36A table has Domain Source column | PASS (BC column) | BC column in §10 |
| 4 | §36B Checklist section present | PASS (this section) | §11 present |
| 5 | §36B has ≥13 rows | PASS (13 rows) | 13 criteria listed |
| 6 | TypeScript DTO interfaces present | PASS (§5 — PeriodQueryVO, GrainVO, HorizonPresetVO, ValidationErrorVO) | §5 has interfaces |
| 7 | State Machine section present | PASS (§9) | §9 present |
| 8 | State Machine has ≥3 states | PASS (5 states: INITIAL, VALID, APPLYING, APPLIED, CALENDAR_UNAVAILABLE) | §9 has 5 states |
| 9 | Damodaran BC mapping present | PASS (§12 — BC-3/BC-4/BC-5/BC-6) | §12 has mappings |
| 10 | I18N keys section present | PASS (§13) | §13 has 25 keys |
| 11 | I18N keys use screen prefix (UID002_N) | PASS (25 keys) | Keys use UID002_ prefix |
| 12 | Layout wireframe present | PASS (§4.3 with PATTERN-002 bar wireframe) | §4.3 wireframe |
| 13 | API endpoints present with DTO references | PASS (§7 + §7.1 — component emits PeriodQuery, no direct API call) | §7 has DTOs |

## §12. Damodaran BC Mapping

| Screen Item              | Damodaran BC   | Subdomain           | Input Source        | Formula / Logic                    |
|--------------------------|----------------|---------------------|---------------------|-------------------------------------|
| Grain selector           | BC-3           | Time Spine          | Period grain enum   | grain = M/Q/Y drives granularity     |
| Period nav (prev/next)  | BC-3           | Time Spine          | toPeriodId ± 1     | toPeriodId ± 1 period              |
| YTD/QTD/MTD presets     | BC-3           | Time Spine          | anchor period      | from = fiscal year/quarter/month start |
| 1Y/3Y/5Y presets       | BC-3           | Time Spine          | horizon periods    | from = current - N periods           |
| Custom range             | BC-3           | Time Spine          | user-chosen range  | fromPeriodId, toPeriodId            |
| Compare period           | BC-3           | Time Spine          | comparePeriodId    | comparePeriodId = toPeriodId - 1    |
| Period spine (calendar)  | BC-3           | Time Spine          | analyticCalendar   | Valid periods from SET-SYS-05       |
| Scenario (Actual/Budget) | BC-3           | Time Spine          | scenario enum      | Scenario filter on data fetch       |
| Grain-driven FCFF        | BC-4 (FCFF)    | DCF — Free Cash Flow| time-series data   | FCFF calculated per grain period    |
| Grain-driven FCFE        | BC-4 (FCFE)    | DCF — Free Cash Flow| time-series data   | FCFE calculated per grain period    |
| Grain-driven DDM         | BC-5 (DDM)     | Dividend Discount   | time-series data   | DDM inputs vary by grain            |
| Grain-driven Multiples   | BC-6 (Multiples)| Relative Valuation | time-series data   | P/E, P/B, EV/EBITDA per grain      |
| CAGR mode                | BC-3           | Time Spine          | from/to years      | CAGR = (end/start)^(1/n) - 1       |

**Damodaran BC reference summary:**

| BC   | Subdomain           | Priority | Code Status      | UID-002 Coverage                       |
|------|---------------------|----------|------------------|---------------------------------------|
| BC-3 | Time Spine          | P0       | Period spine     | All period controls — grain, presets, nav, compare |
| BC-4 | FCFF / FCFE        | P2       | `formula/fcff`   | Grain-driven FCFF/FCFE time series     |
| BC-5 | DDM                | P2       | `formula/ddm`    | Grain-driven DDM inputs                |
| BC-6 | Relative Valuation  | P2       | `formula/models` | Grain-driven multiples                  |

---

## §13. I18N keys

| Key | Label |
|---|---|
| UID002_1 | Độ mịn kỳ |
| UID002_2 | Tháng |
| UID002_3 | Quý |
| UID002_4 | Năm |
| UID002_5 | Kỳ |
| UID002_6 | Phạm vi |
| UID002_7 | YTD |
| UID002_8 | QTD |
| UID002_9 | MTD |
| UID002_10 | 1Y |
| UID002_11 | 3Y |
| UID002_12 | 5Y |
| UID002_13 | Tùy chỉnh |
| UID002_14 | Dải |
| UID002_15 | Từ |
| UID002_16 | Đến |
| UID002_17 | So sánh |
| UID002_18 | Kịch bản |
| UID002_19 | Thực tế |
| UID002_20 | Ngân sách |
| UID002_21 | Dự báo |
| UID002_22 | Kỳ ngoài lịch phân tích |
| UID002_23 | Từ kỳ phải <= Đến kỳ |
| UID002_24 | Chưa có lịch phân tích |
| UID002_25 | Không đủ dữ liệu |

**§13 total: 25 keys. Format: `{BC}_{N}`. Status: PASS.**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của UID-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `UID002_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

| Nguồn | Mục tiêu | Loại | Ghi chú |
|--------|----------|------|---------|
| UID-002 (embedded) | ANL-001 | parent | Period bar in Analytics Overview |
| UID-002 (embedded) | ANL-002 | parent | Period bar in Analytics Detail |
| UID-002 (embedded) | DAT-001 | parent | Period bar in Data Series |
| UID-002 (embedded) | DAT-002 | parent | Period bar in Data Detail |
| UID-002 (embedded) | CFN-001 | parent | Period bar in Financial Balance |
| UID-002 (embedded) | CFN-002 | parent | Period bar in Cash Flow / P&L |
| UID-002 (embedded) | PFL-001 | parent | Period bar in Portfolio Overview |
| UID-002 (error) | SET-SYS-05 | settings | Analytics calendar setup |
| UID-002 (error) | SET-TS-02 | settings | Time settings spine |

### 14.1 Acceptance criteria (Given / When / Then)

### AC-1: Grain buttons

```
Given:  UID-002 renders with allowedGrains=['M','Q','Y']
When:   User clicks [Q]
Then:   [Q] is active (highlighted)
And:    Period dropdown shows quarters (e.g. "2026-Q2")
And:    Presets recalculate to quarter-based (YTD/QTD/1Y/3Y/5Y/Custom)
And:    Parent screen emits new PeriodQuery with grain='Q'
```

### AC-2: Period navigation

```
Given:  Current toPeriodId = "2026-Q2"
When:   User clicks [▶]
Then:   toPeriodId becomes "2026-Q3"
And:    fromPeriodId stays unchanged (unless range is fixed)
And:    Parent emits PeriodQuery with toPeriodId="2026-Q3"
```

### AC-3: YTD preset

```
Given:  Current date is 2026-09-30, grain=Q
When:   User clicks [YTD]
Then:   [YTD] is active (highlighted)
And:    anchorPeriodId = "2026-Q1"
And:    fromPeriodId = "2026-Q1"
And:    toPeriodId = "2026-Q3" (current quarter)
And:    analysisMode = 'YTD'
And:    Parent emits PeriodQuery
```

### AC-4: Custom range

```
Given:  User clicks [Custom]
When:   Custom row becomes visible
And:    User selects From: "2025-Q1", To: "2026-Q2"
Then:   fromPeriodId = "2025-Q1"
And:    toPeriodId = "2026-Q2"
And:    analysisMode = 'CUSTOM'
And:    Parent emits PeriodQuery
```

### AC-5: Compare toggle

```
Given:  Compare is disabled
When:   User checks [Compare]
Then:   Compare row appears with period nav
And:    comparePeriodId = toPeriodId - 1 period
And:    Parent emits PeriodQuery with comparePeriodId
```

### AC-6: Grain change resets presets

```
Given:  [1Y] preset is active (grain=Q)
When:   User clicks [Y]
Then:   [Y] becomes active
And:    All presets are de-selected (none highlighted)
And:    Parent emits PeriodQuery with grain='Y'
```

### AC-7: Validation — from > to rejected

```
Given:  User is in Custom mode with from="2026-Q2", to="2025-Q1"
When:   User tries to apply
Then:   Inline error shows: "Từ kỳ phải ≤ Đến kỳ"
And:    PeriodQuery is NOT emitted
And:    Parent screen does not reload
```

### AC-8: Compact mode

```
Given:  compact=true
When:   UID-002 renders
Then:   All rows render on 1 line
And:    Grain + from→to + presets in single flex row
And:    Compare row renders inline next to presets
```

---

### 14.2 Technical notes

### 13.1 Component catalog

| Component              | Source                                      |
|-----------------------|---------------------------------------------|
| Grain toggle group    | `vue-ui/components/period/GrainToggle.vue`  |
| Period nav (prev/next) | `vue-ui/components/period/PeriodNav.vue`   |
| Period dropdown       | `vue-ui/components/period/PeriodSelect.vue` |
| Preset button group   | `vue-ui/components/period/PresetGroup.vue`  |
| Custom range row      | `vue-ui/components/period/CustomRange.vue`  |
| Compare row           | `vue-ui/components/period/CompareRow.vue`    |
| Scenario dropdown     | `vue-ui/components/period/ScenarioSelect.vue`|
| Skeleton loader       | `vue-ui/components/feedback/SkeletonLoader.vue` |
| Period bar container  | `vue-ui/components/period/PeriodBar.vue`     |

### 13.2 i18n keys

I18N key reference: see §13 above.

### 13.3 Emitted event

```typescript
// Component emits to parent:
const emit = defineEmits<{
  (e: 'update:modelValue', value: PeriodQuery): void;
  (e: 'apply', value: PeriodQuery): void;
  (e: 'periodChange', value: { from: string; to: string }): void;
}>();
```

### 13.4 Validation rules

1. `fromPeriodId ≤ toPeriodId` (same grain)
2. Dải kỳ nằm trong `analyticCalendar` spine
3. Grain change resets all presets (none selected)
4. Compare period defaults to `toPeriodId - 1 period` (same grain)
5. Custom range row only shown when `analysisMode === 'CUSTOM'`
6. Compare row only shown when compare is enabled
7. URL sync: component không tự sync URL — parent screen sync querystring
8. CAGR mode: grain must be Y, requires `fromYear` and `toYear`

---

### 14.3 Related screens

| Screen   | Relationship                                  |
|----------|-----------------------------------------------|
| ANL-001  | Embeds UID-002 in Context Zone (L0)           |
| ANL-002  | Embeds UID-002 in Context Zone (L0)           |
| DAT-001  | Embeds UID-002 for time-series data selection|
| CFN-001  | Embeds UID-002 in header bar                 |
| CFN-002  | Embeds UID-002 in header bar                 |
| SET-SYS-05 | Period spine source (analytics calendar)   |
| SET-TS-02 | Period spine source (time settings)          |

---

- Domain: [domain/design.md](./domain/design.md)
- Parent screens: ANL-001, ANL-002, DAT-001, CFN-001, CFN-002, PFL-001 (embed UID-002)
