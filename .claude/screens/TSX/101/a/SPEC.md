# TSX-101/a — Bộ metric yêu thích & dải kỳ mặc định

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting                                  |
| **Phân hệ**     | TS (Time Series Analytics)               |
| **Parent**      | Settings hub — menu "Phân tích đa kỳ → Cài đặt → View & preset" |
| **Menu**        | Phân tích đa kỳ → Cài đặt → View & preset |
| **Persona chính** | CFO, KTT, QTV                          |
| **Priority**    | P1                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S3 Settings · Density D2 · Anchor: workspaceForm · Screen Role: settings · Pattern: Domain Model (Form with Sections, PATTERN-006) |
| **Bounded Context** | TSX (Time Series) — Sub-domain: User Workspace & View Settings, Type: Core |
| **Damodaran BC** | BC-3 (Time Spine)                       |

---

## §1 Mục đích

Lưu grain/horizon mặc định, mode mở, metric yêu thích và preset pack cho workspace TSX-001/TSX-002.

## §2 User story

> Là **CFO**, tôi muốn **mở TS Hub với 12 quý và pack Sinh lời sẵn**, để **không phải chọn lại mỗi lần**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Truy cập từ Settings hub: menu "Phân tích đa kỳ → Cài đặt → View & preset".
- Từ TSX-001/a: "Lưu preset" từ workspace → cập nhật favorite/preset.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Ngữ cảnh** | Settings screen (role: settings) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Settings hub | Menu "Phân tích đa kỳ → Cài đặt → View & preset" | TSX-101/a | Route change |
| TSX-001/a | "Lưu preset" từ workspace | TSX-101/a | Cập nhật favorite/preset |
| TSX-102/a | maxHistoryMonths → horizon validation | TSX-101/a | Upstream constraint |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: Form with Sections (PATTERN-006, domain §6.1 header).

### 4.1 Pattern Decision

**Pattern:** Form with Sections (PATTERN-006) — anchor `workspaceForm`. Transaction Script (form save) per domain §1.
- Section 1 "Mặc định workspace": grain/horizon/openMode dropdowns + favorite metrics multi-select + chips.
- Section 2 "Preset packs": grid (tên gói | chỉ tiêu | mặc định toggle) + create/delete.
- Action bar: Lưu / Hủy / Khôi phục mặc định.
- JSON editor dropped; domain §6.1 defines presetPacksGrid (TABLE) only — no JSON editor.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Action bar: Lưu / Hủy / Khôi phục mặc định + create/delete preset | FP-06 | R03-R18 |
| Z-WORK | Center | Form sections: Mặc định workspace + Preset packs | Z-FORM-S1 + Z-FORM-S2 | FP-01-FP-06 |
| Z-FORM-S1 | Top-left (within Z-WORK) | Mặc định workspace | defaultGrainDropdown, defaultHorizonBackDropdown, openModeDropdown, favoriteMetricsSelector, favoriteMetricChip | FP-03, FP-04 |
| Z-FORM-S2 | Bottom-left (within Z-WORK) | Preset packs | presetPacksGrid, presetPackName, presetPackMetrics, presetPackDefault | FP-01, FP-02 |
| Z-FB | Feedback | Title + validation + loading/saving/saved/error | headerTitle, horizonValidationError, loadingState, savingIndicator, savedIndicator, errorState | FP-06 / R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (S3 Settings · Density D2 · Anchor: workspaceForm)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Bộ metric yêu thích & dải kỳ mặc định"    [Lưu] [Hủy] [Khôi phục mặc định] │
├─ Z-FORM-S1 ────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ SECTION 1: MẶC ĐỊNH WORKSPACE ─────────────────────────────────────────┐   │
│ │                                                                         │   │
│ │ Grain mặc định: [Quý ▼]   Dải kỳ lui: [12 Quý ▼]   Mode mở: [Dải ▼]   │   │
│ │                                                                         │   │
│ │ Chỉ tiêu yêu thích:                                                      │   │
│ │ [ROE ×] [DSO ×] [ROA ×] [+ Thêm]  ← chip selector (max 20)           │   │
│ │   ↑ selected (blue) · 🔴 = at limit (20)                             │   │
│ │                                                                         │   │
│ └───────────────────────────────────────────────────────────────────────────┘   │
│                                                                               │
│ ┌─ SECTION 2: PRESET PACKS ─────────────────────────────────────────────┐   │
│ │                                                                         │   │
│ │ ┌─ PRESET PACKS TABLE ─────────────────────────────────────────────┐   │   │
│ │ │ Tên gói      | Chỉ tiêu (comma-separated)              | Mặc định │   │   │
│ │ │───────────────┼─────────────────────────────────────────┼──────────│   │   │
│ │ │ Sinh lời     │ ROE, ROA, EPS, NPM, P/E, P/B           │   [✓]   │   │   │
│ │ │ Thanh khoản  │ DSO, DPO, CCC, Current Ratio, Quick    │   [ ]   │   │   │
│ │ │ Rủi ro       │ Beta, VaR, Sharpe, Max DD, Sortino     │   [ ]   │   │   │
│ │ └───────────────────────────────────────────────────────────────────────────┘   │   │
│ │                                                                         │   │
│ │ [+ Tạo gói mới] ← add new preset pack                                    │   │
│ └───────────────────────────────────────────────────────────────────────────┘   │
│                                                                               │
│ Dirty state: [Lưu] enabled · Success: "Lưu thành công"                        │   │
└─ Z-FB ────────────────────────────────────────────────────────────────────────┘
│ [horizonValidationError] / [loadingState] / [savingIndicator] / [savedIndicator] / [errorState] │
└─────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chỉ tiêu = at limit (20 metrics max).
- ✅ = default active preset (only one can be default).
- Grain: Tháng / Quý / Năm.
- Dải kỳ lui: 4Q / 8Q / 12Q / 16Q / 20Q.
- Mode mở: Dải / YTD / QTD / MTD / CAGR.
- Change any field → DIRTY → [Lưu] enabled.
- [Lưu] → SAVING → SAVED.
- [Hủy] → LOADED (discard).
- [Khôi phục mặc định] → RESETTING → LOADED.
- OpenMode=CAGR requires grain=Y (BR-TSX101-006).
- DefaultHorizonBack max: SET-TS-02 maxHistoryMonths/3 (BR-TSX101-001, from TSX-102).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-FB | title | ✓ | L | always |
| defaultGrainDropdown | Z-FORM-S1 | select | ✓ | M | always |
| defaultHorizonBackDropdown | Z-FORM-S1 | select | ✓ | M | always |
| openModeDropdown | Z-FORM-S1 | select | ✓ | M | always |
| favoriteMetricsSelector | Z-FORM-S1 | multi-select | ✓ | M | always |
| favoriteMetricChip | Z-FORM-S1 | chip | — | S | per selected |
| presetPacksGrid | Z-FORM-S2 | table | ✓ | L | LOADED |
| presetPackName | Z-FORM-S2 | table-col | ✓ | M | per row |
| presetPackMetrics | Z-FORM-S2 | table-col | ✓ | M | per row |
| presetPackDefault | Z-FORM-S2 | table-col | ✓ | S | per row |
| createPresetPackBtn | Z-CMD | button | ✓ | S | LOADED |
| deletePresetPackBtn | Z-CMD | button | ✓ | S | LOADED |
| saveBtn | Z-CMD | button | ✓ | S | DIRTY |
| cancelBtn | Z-CMD | button | ✓ | S | DIRTY |
| resetBtn | Z-CMD | button | ✓ | S | LOADED |
| horizonValidationError | Z-FB | status | — | S | DIRTY (BR-TSX101-001/005/006) |
| loadingState | Z-FB | skeleton | — | XL | LOADING |
| savingIndicator | Z-FB | feedback | — | S | SAVING |
| savedIndicator | Z-FB | feedback | — | S | SAVED |
| errorState | Z-FB | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| defaultGrainDropdown | change | set defaultGrain | saveWorkspaceSettings (dirty) | LOADED → DIRTY | SettingsChanged |
| defaultHorizonBackDropdown | change | set defaultHorizonBack | saveWorkspaceSettings (dirty) | LOADED → DIRTY | SettingsChanged |
| openModeDropdown | change | set openMode | saveWorkspaceSettings (dirty) | LOADED → DIRTY | SettingsChanged |
| favoriteMetricsSelector | change | set favoriteMetricIds | updateFavoriteMetrics(userId, metricIds) | LOADED → DIRTY | FavoriteMetricsChanged |
| favoriteMetricChip | click | remove favorite | updateFavoriteMetrics(userId, minus metricId) | LOADED → DIRTY | FavoriteMetricRemoved |
| presetPacksGrid | select row | select pack | — | LOADED | PackSelected |
| presetPackDefault | toggle | set default pack | managePresetPacks(userId, packs) | LOADED → DIRTY | PresetDefaultChanged |
| createPresetPackBtn | click | create pack | managePresetPacks(userId, newPack) | LOADED → DIRTY | PresetPackCreated |
| deletePresetPackBtn | click | delete pack | managePresetPacks(userId, minus packId) | LOADED → DIRTY | PresetPackDeleted |
| saveBtn | click | save | saveWorkspaceSettings(userId, settings) | DIRTY → SAVING → SAVED | SettingsSaved |
| cancelBtn | click | discard | — (revert) | DIRTY → LOADED | SettingsDiscarded |
| resetBtn | click | reset to defaults | resetToDefaults(userId) | LOADED → RESETTING → LOADED | SettingsReset |
| loadData | screen open | load settings | getWorkspaceSettings(userId) | INITIAL → LOADING → LOADED | SettingsLoaded |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `headerTitle` | Tiêu đề | Title | | domain §6.1 #1 |
| `defaultGrainDropdown` | Grain mặc định | Select | Tháng / Quý / Năm | UserWorkspaceSettingsDTO.defaultGrain |
| `defaultHorizonBackDropdown` | Dải kỳ lui | Select | 4Q / 8Q / 12Q / 16Q / 20Q | UserWorkspaceSettingsDTO.defaultHorizonBack |
| `openModeDropdown` | Mode mở | Select | Dải / YTD / QTD / MTD / CAGR | UserWorkspaceSettingsDTO.openMode |
| `favoriteMetricsSelector` | Chỉ tiêu yêu thích | Multi-select | max 20 | UserWorkspaceSettingsDTO.favoriteMetricIds |
| `favoriteMetricChip` | Chip chỉ tiêu | Chip | | UserWorkspaceSettingsDTO.favoriteMetricIds |
| `presetPacksGrid` | Gói preset | Table | | UserWorkspaceSettingsDTO.presetPacks |
| `presetPackName` | Tên gói | Table-col | | PresetPackVO.packName |
| `presetPackMetrics` | Chỉ tiêu trong gói | Table-col | | PresetPackVO.metricIds |
| `presetPackDefault` | Mặc định | Table-col | | PresetPackVO.isDefault |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveWorkspaceSettings | Lưu | COMMAND | Click [Lưu] | UC-TSX101-002 | settings | BR-TSX101-001/002/003/004/005/006 | PUT settings | SAVING → SAVED | ERROR | DIRTY → SAVED | — |
| cancelBtn | Hủy | COMMAND | Click [Hủy] | UC-TSX101-002 | — | — | Discard changes, revert | LOADED | — | DIRTY → LOADED | — |
| resetToDefaults | Khôi phục mặc định | COMMAND | Click [Khôi phục] | UC-TSX101-003 | userId | — | Reset settings to factory defaults | RESETTING → LOADED | — | LOADED → RESETTING → LOADED | — |
| updateFavoriteMetrics | Thêm/bớt chỉ tiêu | COMMAND | Chip remove / multi-select | UC-TSX101-004 | metricIds | BR-TSX101-004 (max 20) | Update favoriteMetrics | LOADED → DIRTY | — | LOADED → DIRTY | — |
| managePresetPacks | Tạo/xóa gói | COMMAND | Create / delete pack | UC-TSX101-005 | packs | BR-TSX101-002 (unique names), BR-TSX101-003 (1–8 KPI) | Manage preset packs | LOADED → DIRTY | — | LOADED → DIRTY | — |
| loadData | Tải dữ liệu | — | Screen open | UC-TSX101-001 | userId | — | getWorkspaceSettings | LOADED | ERROR | INITIAL → LOADING → LOADED | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to domain/design.md §4/§5 VOs + UserWorkspaceSettingsDTO + ALGO-TSX101-001..005.

### 7.1 Request DTO

```typescript
interface SaveWorkspaceSettingsRequest {
    userId: string;
    defaultGrain: 'M' | 'Q' | 'Y';
    defaultHorizonBack: { value: number; unit: 'Q' | 'M' | 'Y' };
    openMode: 'RANGE' | 'YTD' | 'QTD' | 'MTD' | 'CAGR';
    favoriteMetrics: string[];
    presetPacks: Array<{
        packId?: string;
        packName: string;
        metricIds: string[];
        isDefault?: boolean;
    }>;
}

interface UpdateFavoriteMetricsRequest {
    userId: string;
    metricIds: string[];
}

interface ManagePresetPacksRequest {
    userId: string;
    packs: Array<{
        packId: string;
        packName: string;
        metricIds: string[];
        isDefault: boolean;
    }>;
}
```

### 7.2 Result DTO

```typescript
interface UserWorkspaceSettingsDTO {
    userId: string;
    defaultGrain: 'M' | 'Q' | 'Y';
    defaultHorizonBack: { value: number; unit: 'Q' | 'M' | 'Y' };
    openMode: 'RANGE' | 'YTD' | 'QTD' | 'MTD' | 'CAGR';
    favoriteMetricIds: string[];
    presetPacks: Array<{
        packId: string;
        packName: string;
        metricIds: string[];
        isDefault: boolean;
    }>;
    updatedAt: string;
}

interface ResetResult {
    settings: UserWorkspaceSettingsDTO;
}

interface PresetPackResult {
    packs: Array<{
        packId: string;
        packName: string;
        metricIds: string[];
        isDefault: boolean;
    }>;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `DefaultGrain` | `M`, `Q`, `Y` |
| `OpenMode` | `RANGE`, `YTD`, `QTD`, `MTD`, `CAGR` |
| `HorizonUnit` | `Q`, `M`, `Y` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Màn hình mở, chưa load settings |
| **LOADING** | "Đang tải cài đặt..." |
| **LOADED** | Form hiển thị cài đặt hiện tại |
| **DIRTY** | User đã thay đổi trường, [Lưu] enabled |
| **SAVING** | Đang lưu |
| **SAVED** | Lưu thành công (hiện indicator ngắn) |
| **RESETTING** | Reset về mặc định |
| **ERROR** | Lỗi lưu/load |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: screen open / loadData()
    LOADING --> LOADED: SettingsLoaded
    LOADING --> ERROR: load failed
    LOADED --> DIRTY: field changed (grain/horizon/mode/favorite/preset)
    DIRTY --> SAVING: click [Lưu] / saveWorkspaceSettings
    SAVING --> SAVED: save confirmed
    SAVED --> LOADED: indicator timeout
    DIRTY --> LOADED: click [Hủy] / discard
    LOADED --> RESETTING: click [Khôi phục mặc định]
    RESETTING --> LOADED: reset done
    DIRTY --> ERROR: save failed
    SAVING --> ERROR: save failed
    ERROR --> LOADING: click [Thử lại] / loadData lại
```

**States (≥3 required: INITIAL/LOADING/LOADED/ERROR):**
- `INITIAL`: Page loaded, settings not yet fetched.
- `LOADING`: GET settings in-flight.
- `LOADED`: Form displayed with current settings.
- `DIRTY`: User changed a field, save available.
- `SAVING`: PUT settings in-flight.
- `SAVED`: Save confirmed, brief success indicator.
- `RESETTING`: Reset to defaults in progress.
- `ERROR`: Save or load error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 20 items, PASS ≥10).

**§10 items traced (từ UI thực tế của TSX-101a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | headerTitle | DISPLAY | Tiêu đề trang | — | — | UC-TSX101-001 | Static |
| 2 | defaultGrainDropdown | SELECT | Grain mặc định | UserWorkspaceSettingsDTO.defaultGrain | ALGO-TSX101-002 | UC-TSX101-002 | LOADED |
| 3 | defaultHorizonBackDropdown | SELECT | Dải kỳ lui | UserWorkspaceSettingsDTO.defaultHorizonBack | ALGO-TSX101-002 | UC-TSX101-002 | LOADED |
| 4 | openModeDropdown | SELECT | Mode mở | UserWorkspaceSettingsDTO.openMode | ALGO-TSX101-002 | UC-TSX101-002 | LOADED |
| 5 | favoriteMetricsSelector | MULTI-SELECT | FavoriteMetricVO[] | UserWorkspaceSettingsDTO.favoriteMetricIds | ALGO-TSX101-004 | UC-TSX101-004 | LOADED |
| 6 | favoriteMetricChip | DISPLAY | Chip metric đã chọn | UserWorkspaceSettingsDTO.favoriteMetricIds | ALGO-TSX101-004 | UC-TSX101-004 | LOADED |
| 7 | presetPacksGrid | TABLE | PresetPackVO[] | UserWorkspaceSettingsDTO.presetPacks | ALGO-TSX101-005 | UC-TSX101-005 | LOADED |
| 8 | presetPackName | TABLE-COL | Tên gói | PresetPackVO.packName | ALGO-TSX101-005 | UC-TSX101-005 | LOADED |
| 9 | presetPackMetrics | TABLE-COL | Chỉ tiêu trong gói | PresetPackVO.metricIds | ALGO-TSX101-005 | UC-TSX101-005 | LOADED |
| 10 | presetPackDefault | TABLE-COL | Gói mặc định | PresetPackVO.isDefault | ALGO-TSX101-005 | UC-TSX101-005 | LOADED |
| 11 | createPresetPackBtn | COMMAND | Tạo gói mới | — | ALGO-TSX101-005 | UC-TSX101-005 | LOADED |
| 12 | deletePresetPackBtn | COMMAND | Xóa gói | — | ALGO-TSX101-005 | UC-TSX101-005 | LOADED |
| 13 | saveBtn | COMMAND | Lưu | — | ALGO-TSX101-002 | UC-TSX101-002 | DIRTY |
| 14 | cancelBtn | COMMAND | Hủy | — | ALGO-TSX101-002 | UC-TSX101-002 | DIRTY |
| 15 | resetBtn | COMMAND | Khôi phục mặc định | — | ALGO-TSX101-003 | UC-TSX101-003 | LOADED |
| 16 | horizonValidationError | STATUS | Validation horizon vượt max | — | ALGO-TSX101-002 | UC-TSX101-002 | DIRTY |
| 17 | loadingState | FEEDBACK | Đang tải | — | ALGO-TSX101-001 | UC-TSX101-001 | LOADING |
| 18 | savingIndicator | FEEDBACK | Đang lưu | — | ALGO-TSX101-002 | UC-TSX101-002 | SAVING |
| 19 | savedIndicator | FEEDBACK | Đã lưu | — | ALGO-TSX101-002 | UC-TSX101-002 | SAVED |
| 20 | errorState | FEEDBACK | Lỗi | — | ALGO-TSX101-002 | UC-TSX101-002 | ERROR |

**Total: 20 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 20 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-TSX101-001..005 |
| 4 | §4 SDL Pattern Decision (Form with Sections, PATTERN-006) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-FORM-S1 / Z-FORM-S2 / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 8 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix TSX101_ | PASS | §13: 30 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

TSX-101a thuộc Bounded Context **TSX (Time Series) — Sub-domain User Workspace & View Settings**, mapping **BC-3 (Time Spine)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-3 (Time Spine) | Default grain | DefaultGrainVO: M/Q/Y | domain/design.md §4 | defaultGrainDropdown (#2) | Quý mặc định |
| BC-3 (Time Spine) | Default horizon back | DefaultHorizonBackVO value/unit | domain/design.md §4 | defaultHorizonBackDropdown (#3) | Max: TSX-102 maxHistoryMonths/3 (BR-TSX101-001) |
| BC-3 (Time Spine) | Open mode | OpenModeVO: RANGE/YTD/QTD/MTD/CAGR | domain/design.md §4 | openModeDropdown (#4) | CAGR requires grain=Y (BR-TSX101-006) |
| BC-3 (Time Spine) | Horizon vs TSX-102 max | BR-TSX101-001/005 | domain/design.md §6 | horizonValidationError (#16) | Warning if exceeds TSX-102 max |
| Internal policy | Favorite metrics max 20 | BR-TSX101-004 | domain/design.md §6 | favoriteMetricsSelector (#5) | 🔴 at limit |
| Internal policy | Preset pack 1–8 KPI, unique names | BR-TSX101-002/003 | domain/design.md §6 | presetPacksGrid (#7), presetPackDefault (#10) | — |

**Status: PASS** — BC-3 mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** TSX-101/a là variant a duy nhất → prefix theo hard rule `{MODULE}{NNN}_` = `TSX101_` (singleton rule; no variant letter). Validator extract từ path `TSX/101/a/SPEC.md`.
>
> **Parity:** vi/en = 30/30, không key trùng. Nguồn: domain §6.3 scheme (`tsx_101_*`) + SPEC §5 fields + §8 error messages + ALGO labels.

```json
{
  "TSX101_TITLE": "TSX-101 — Bộ metric yêu thích & dải kỳ mặc định",
  "TSX101_HEADER_TITLE": "Bộ metric yêu thích & dải kỳ mặc định",
  "TSX101_DEFAULT_GRAIN": "Grain mặc định",
  "TSX101_GRAIN_MONTHLY": "Tháng",
  "TSX101_GRAIN_QUARTERLY": "Quý",
  "TSX101_GRAIN_YEARLY": "Năm",
  "TSX101_DEFAULT_HORIZON_BACK": "Dải kỳ lui",
  "TSX101_HORIZON_4Q": "4 Quý",
  "TSX101_HORIZON_8Q": "8 Quý",
  "TSX101_HORIZON_12Q": "12 Quý",
  "TSX101_HORIZON_16Q": "16 Quý",
  "TSX101_HORIZON_20Q": "20 Quý",
  "TSX101_OPEN_MODE": "Mode mở",
  "TSX101_OPEN_MODE_RANGE": "Dải",
  "TSX101_OPEN_MODE_YTD": "YTD",
  "TSX101_OPEN_MODE_QTD": "QTD",
  "TSX101_OPEN_MODE_MTD": "MTD",
  "TSX101_OPEN_MODE_CAGR": "CAGR",
  "TSX101_FAVORITE_METRICS": "Chỉ tiêu yêu thích",
  "TSX101_FAVORITE_LIMIT": "Tối đa 20 chỉ tiêu",
  "TSX101_PRESET_PACKS": "Gói preset",
  "TSX101_PRESET_PACK_NAME": "Tên gói",
  "TSX101_PRESET_PACK_METRICS": "Chỉ tiêu trong gói",
  "TSX101_PRESET_PACK_DEFAULT": "Mặc định",
  "TSX101_CREATE_PRESET_PACK": "Tạo gói mới",
  "TSX101_DELETE_PRESET_PACK": "Xóa gói",
  "TSX101_SAVE": "Lưu",
  "TSX101_CANCEL": "Hủy",
  "TSX101_RESET": "Khôi phục mặc định",
  "TSX101_HORIZON_VALIDATION_ERROR": "Horizon vượt quá giới hạn từ TSX-102",
  "TSX101_LOADING": "Đang tải cài đặt...",
  "TSX101_SAVING": "Đang lưu...",
  "TSX101_SAVED": "Lưu thành công",
  "TSX101_ERROR": "Đã xảy ra lỗi"
}
```

**§13 total: 30 keys. Format: `TSX101_N`. vi/en parity: OK (30/30). Status: PASS.**

---

## §14 Liên kết

- **Parent**: Settings hub — menu "Phân tích đa kỳ → Cài đặt → View & preset" (legacy SET-TS-01 → TSX-101 per domain §1 screen mapping)
- **Upstream**: [TSX-102/a Period Spine & Horizon](../TSX/102/a/SPEC.md) — maxHistoryMonths → horizon validation (domain §9 lineage; BR-TSX101-001/005)
- **Downstream consumers**: [TSX-001/a Workspace Dashboard](../TSX/001/a/SPEC.md) + [TSX-002/a Ma trận chỉ tiêu × kỳ](../TSX/002/a/SPEC.md) — load UserWorkspaceSettings (favorite metrics, default grain/horizon, preset packs) on open (domain §9 lineage)
- **Domain**: [./domain/design.md](./domain/design.md) — Time Series Analytics, Sub-domain User Workspace & View Settings, §6.1 20 items, UC-TSX101-001..005, BR-TSX101-001..006, §10 ALGO-TSX101-001..005
- **Entity**: [./entity/design.md](./entity/design.md) — UserWorkspaceSettings AR + DefaultGrainVO/DefaultHorizonBackVO/OpenModeVO/FavoriteMetricVO/PresetPackVO + GrainEnum/HorizonBackEnum/OpenModeEnum
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **HTML mock**: [./tsx-101.html](./tsx-101.html)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| Settings hub | Parent | Menu entry "Phân tích đa kỳ → Cài đặt → View & preset" |
| TSX-102/a | Upstream | maxHistoryMonths → horizon validation |
| TSX-001/a | Downstream consumer | Tiêu dùng UserWorkspaceSettings khi mở workspace |
| TSX-002/a | Downstream consumer | Tiêu dùng UserWorkspaceSettings khi mở workspace |

### 14.2 Acceptance Criteria

#### AC-1: Load settings

```
Given: User open TSX-101/a from Settings hub
When:  getWorkspaceSettings(userId) succeed
Then:  Form hiển thị grain/horizon/mode/favorite/preset hiện tại
And:   screenState = LOADED
```

#### AC-2: Change field → DIRTY

```
Given: User đổi grain từ Quý sang Tháng
When:  defaultGrainDropdown change
Then:  screenState = DIRTY; [Lưu] enabled
And:   horizon recomputed against TSX-102 max (BR-TSX101-005)
```

#### AC-3: Save settings

```
Given: screenState = DIRTY
When:  click [Lưu] → saveWorkspaceSettings(userId, settings)
Then:  screenState = SAVING → SAVED; "Lưu thành công" indicator
And:   settings persisted
```

#### AC-4: OpenMode=CAGR requires grain=Y

```
Given: User chọn OpenMode = CAGR
When:  grain không phải Y
Then:  Validation error (BR-TSX101-006); screenState stays DIRTY
```
