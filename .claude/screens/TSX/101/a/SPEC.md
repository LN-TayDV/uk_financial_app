# TSX-101/a — Bộ metric yêu thích & dải kỳ mặc định

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Setting                                                              |
| **Phân hệ**       | TS (Treasury / Phân tích đa kỳ)                                  |
| **Parent**        | Settings hub — menu "Phân tích đa kỳ → Cài đặt → View & preset" |
| **Menu**          | Phân tích đa kỳ → Cài đặt → View & preset                            |
| **Persona chính** | CFO, KTT, QTV                                                        |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | C                                                                    |
| **Bounded Context** | Time Series Analytics (Core — Analysis Service) — Sub-domain: User Workspace & View Settings |
| **Damodaran BC**  | BC-3 (Time Spine) |
| **Screen Type**   | S3 Settings · Density D2 · Anchor: workspaceForm · Screen Role: settings · Pattern: PATTERN-006 (Form with Sections) |
| **Screen mapping** | SET-TS-01 (legacy settings hub) → TSX-101 (view/preset settings) |

---

## 1. Mục đích (1–2 câu)

Lưu grain/horizon mặc định, mode mở, metric yêu thích và preset pack cho workspace TSX-001/TSX-002.

## 2. User story

> Là **CFO**, tôi muốn **mở TS Hub với 12 quý và pack Sinh lời sẵn**, để **không phải chọn lại mỗi lần**.

## 3. Điều kiện vào / Deep-link

| Từ             | Điều kiện | Đến tiếp          |
|----------------|-----------|-------------------|
| Settings hub   | Menu "Phân tích đa kỳ → Cài đặt → View & preset" | TSX-101/a |
| TSX-001/a Lưu view | "Lưu preset" từ workspace | Cập nhật favorite/preset |

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: PATTERN-006 Form with Sections (domain §6.1 header).

### 4.1 Pattern Decision

**Form with Sections** (PATTERN-006) — anchor `workspaceForm`. Transaction Script (form save) per domain §1.
- Section 1 "Mặc định workspace": grain/horizon/openMode dropdowns + favorite metrics multi-select + chips.
- Section 2 "Preset packs": grid (tên gói | chỉ tiêu | mặc định toggle) + create/delete.
- Action bar: Lưu / Hủy / Khôi phục mặc định.
- Old SPEC wireframe had "Preset packs (JSON editor hoặc grid)" — JSON editor dropped; domain §6.1 defines presetPacksGrid (TABLE) only. Old SPEC §11 P0 "Form layout invented" resolved by this canonical §4.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Action bar + create/delete preset | saveBtn, cancelBtn, resetBtn, createPresetPackBtn, deletePresetPackBtn |
| Z-FORM-S1 | Mặc định workspace | defaultGrainDropdown, defaultHorizonBackDropdown, openModeDropdown, favoriteMetricsSelector, favoriteMetricChip |
| Z-FORM-S2 | Preset packs | presetPacksGrid, presetPackName, presetPackMetrics, presetPackDefault |
| Z-FB | Title + validation + loading/saving/saved/error | headerTitle, horizonValidationError, loadingState, savingIndicator, savedIndicator, errorState |

### 4.3 ASCII wireframe

```
┌─ CÀI ĐẶT VIEW & PRESET ───────────────────────────────────────────────────┐
│ §1 MẶC ĐỊNH WORKSPACE                                                      │
│   Grain mặc định: [Quý ▼]   Dải kỳ lùi: [12Q ▼]   Mode mở: [Dải ▼]       │
│   Chỉ tiêu yêu thích: [chọn ▼]  [ROE ×] [DSO ×] [ROA ×]  (tối đa 20)      │
│ §2 PRESET PACKS                                                            │
│   │ Tên gói      │ Chỉ tiêu        │ Mặc định │                            │
│   │ Sinh lời     │ ROE, ROA, EPS    │ [✓]      │                            │
│   │ Thanh khoản  │ DSO, DPO, CCC    │ [ ]      │ [Xóa]                     │
│   [Tạo gói mới]                                                            │
│ [Lưu] [Hủy] [Khôi phục mặc định]          (DIRTY → Lưu available)          │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet (20 slots — domain §6.1)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | headerTitle | DISPLAY | Z-FB |
| 2 | defaultGrainDropdown | SELECT | Z-FORM-S1 |
| 3 | defaultHorizonBackDropdown | SELECT | Z-FORM-S1 |
| 4 | openModeDropdown | SELECT | Z-FORM-S1 |
| 5 | favoriteMetricsSelector | MULTI-SELECT | Z-FORM-S1 |
| 6 | favoriteMetricChip | DISPLAY | Z-FORM-S1 |
| 7 | presetPacksGrid | TABLE | Z-FORM-S2 |
| 8 | presetPackName | TABLE-COL | Z-FORM-S2 |
| 9 | presetPackMetrics | TABLE-COL | Z-FORM-S2 |
| 10 | presetPackDefault | TABLE-COL | Z-FORM-S2 |
| 11 | createPresetPackBtn | COMMAND | Z-CMD |
| 12 | deletePresetPackBtn | COMMAND | Z-CMD |
| 13 | saveBtn | COMMAND | Z-CMD |
| 14 | cancelBtn | COMMAND | Z-CMD |
| 15 | resetBtn | COMMAND | Z-CMD |
| 16 | horizonValidationError | STATUS | Z-FB |
| 17 | loadingState | FEEDBACK | Z-FB |
| 18 | savingIndicator | FEEDBACK | Z-FB |
| 19 | savedIndicator | FEEDBACK | Z-FB |
| 20 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| headerTitle | Page title | ← | Static — "Cài đặt View & Preset" |
| defaultGrainDropdown | UserWorkspaceSettings.defaultGrain | ↕ | DefaultGrainVO 'M'\|'Q'\|'Y' (Q default); change → DIRTY; grain change → horizon recomputed vs TSX-102 max (BR-TSX101-005) |
| defaultHorizonBackDropdown | UserWorkspaceSettings.defaultHorizonBack | ↕ | DefaultHorizonBackVO {value, unit} — 12Q/24M/5Y; ≤ SET-TS-02 (TSX-102) maxHistoryMonths/3 (BR-TSX101-001) |
| openModeDropdown | UserWorkspaceSettings.openMode | ↕ | OpenModeVO RANGE/YTD/QTD/MTD/CAGR (RANGE default); CAGR requires grain=Y (BR-TSX101-006) |
| favoriteMetricsSelector | UserWorkspaceSettings.favoriteMetricIds | ↕ | FavoriteMetricVO[] — max 20 KPI codes (BR-TSX101-004); UC-TSX101-004 |
| favoriteMetricChip | FavoriteMetricVO | ← | chip per selected metric; click → remove (FavoriteMetricRemoved) |
| presetPacksGrid | UserWorkspaceSettings.presetPacks | ← | PresetPackVO[] — UC-TSX101-005 |
| presetPackName | PresetPackVO.packName | ← | unique per user (BR-TSX101-002) |
| presetPackMetrics | PresetPackVO.metricIds | ← | 1..8 KPI codes (BR-TSX101-003) |
| presetPackDefault | PresetPackVO.isDefault | ↕ | toggle → set default pack (auto-load when TS hub opens) |
| createPresetPackBtn | — | → | createPresetPack(packName, metricIds) — PresetPackCreated |
| deletePresetPackBtn | — | → | deletePresetPack(packId) — PresetPackDeleted |
| saveBtn | — | → | PUT /settings/ts/views — WorkspaceSettingsSaved (DIRTY → SAVING → SAVED) |
| cancelBtn | — | → | DiscardChanges — revert to LOADED state |
| resetBtn | — | → | resetToDefaults() — WorkspaceSettingsReset (LOADED → RESETTING → LOADED) |
| horizonValidationError | ValidationErrorVO | ← | warning khi horizon vượt TSX-102 max (BR-TSX101-001/005) |
| loadingState | — | ← | LOADING — GET /settings/ts/views |
| savingIndicator | — | ← | SAVING — PUT in-flight |
| savedIndicator | — | ← | SAVED — brief success indicator |
| errorState | — | ← | ERROR — save/load error + retry |

### 4.6 Exceptions + ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Horizon exceeds max | defaultHorizonBack > TSX-102 maxHistoryMonths/3 | Warning + block save | BR-TSX101-001 |
| Duplicate pack name | presetPacks[].packName trùng | Validation error | BR-TSX101-002 |
| Pack metric count | metricIds ngoài 1..8 | Validation error | BR-TSX101-003 |
| Favorites overflow | favoriteMetrics > 20 | Validation error | BR-TSX101-004 |
| Grain change | defaultGrain thay đổi | Horizon recomputed vs TSX-102 max | BR-TSX101-005 |
| CAGR mode invalid | openMode=CAGR mà grain≠Y | Validation error | BR-TSX101-006 |

| ALGO | Mapping | UC |
|---|---|---|
| ALGO-TSX101-001 | getWorkspaceSettings — userId → UserWorkspaceSettings | UC-TSX101-001 |
| ALGO-TSX101-002 | saveWorkspaceSettings — validates horizon vs TSX-102 max | UC-TSX101-002 |
| ALGO-TSX101-003 | resetToDefaults | UC-TSX101-003 |
| ALGO-TSX101-004 | updateFavoriteMetrics | UC-TSX101-004 |
| ALGO-TSX101-005 | managePresetPacks | UC-TSX101-005 |

> **ALGO index**: ALGO-TSX101-001..005 indexed in domain §10 with file paths `domain/service/ALGO-TSX101-001..005_*.md` — **files DO NOT EXIST** (no domain/service/ directory for TSX-101) — pending step-5.

## 5. Trường & control

| Mã (canonical §36A) | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `defaultGrainDropdown` | Grain mặc định | Dropdown | ✓ | DefaultGrainVO M/Q/Y (Q default) — old SPEC `DefaultGrain` |
| `defaultHorizonBackDropdown` | Dải kỳ lùi mặc định | Dropdown | ✓ | DefaultHorizonBackVO {value, unit} — 12Q/24M/5Y — old SPEC `DefaultHorizonBack` |
| `openModeDropdown` | Mode mở | Dropdown | ✓ | OpenModeVO RANGE/YTD/QTD/MTD/CAGR (RANGE default) — old SPEC `OpenMode` |
| `favoriteMetricsSelector` | Chỉ tiêu yêu thích | Multi-select | | FavoriteMetricVO[] — max 20 (BR-TSX101-004) — old SPEC `FavoriteMetrics[]` |
| `favoriteMetricChip` | Chip metric đã chọn | Chip | | Click → remove — old SPEC (missing) |
| `presetPacksGrid` | Gói preset | Table grid | | PresetPackVO[] — old SPEC `PresetPacks` (JSON editor dropped) |
| `presetPackName` | Tên gói | Table col | | unique (BR-TSX101-002) |
| `presetPackMetrics` | Chỉ tiêu trong gói | Table col | | 1..8 (BR-TSX101-003) |
| `presetPackDefault` | Mặc định | Table col (toggle) | | isDefault |

> Legacy codes → canonical §36A IDs (domain §6.1 SoT): DefaultGrain→defaultGrainDropdown, DefaultHorizonBack→defaultHorizonBackDropdown, OpenMode→openModeDropdown, FavoriteMetrics[]→favoriteMetricsSelector, PresetPacks→presetPacksGrid.

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Lưu** | PUT /settings/ts/views — WorkspaceSettingsSaved | CFO/KTT/QTV | UC-TSX101-002 |
| **Hủy** | Discard changes — revert to LOADED | CFO/KTT/QTV | UC-TSX101-002 (discard) |
| **Khôi phục mặc định** | resetToDefaults — WorkspaceSettingsReset | CFO/KTT/QTV | UC-TSX101-003 |
| **Tạo gói mới** | createPresetPack — PresetPackCreated | CFO/KTT/QTV | UC-TSX101-005 |
| **Xóa gói** | deletePresetPack — PresetPackDeleted | CFO/KTT/QTV | UC-TSX101-005 |
| Metric chip × | removeFavoriteMetric — FavoriteMetricRemoved | CFO/KTT/QTV | UC-TSX101-004 |

Domain Events (domain §2): WorkspaceSettingsLoaded, WorkspaceSettingsSaved, WorkspaceSettingsReset, FavoriteMetricAdded, FavoriteMetricRemoved, PresetPackCreated, PresetPackDeleted.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO
### 7.2 Result DTO

| Method | Resource | DTO |
|---|---|---|
| GET | `/settings/ts/views` | → `UserWorkspaceSettingsDTO` |
| PUT | `/settings/ts/views` | `UpdateWorkspaceSettingsDTO` → `UserWorkspaceSettingsDTO` |

```typescript
// PUT /settings/ts/views
interface UpdateWorkspaceSettingsDTO {
  defaultGrain?: 'M' | 'Q' | 'Y';
  defaultHorizonBack?: {
    value: number;             // e.g. 12 — ≤ TSX-102 maxHistoryMonths/3 (BR-TSX101-001)
    unit: 'Q' | 'M' | 'Y';
  };
  openMode?: 'RANGE' | 'YTD' | 'QTD' | 'MTD' | 'CAGR';   // CAGR requires grain=Y (BR-TSX101-006)
  favoriteMetricIds?: string[];  // max 20 (BR-TSX101-004)
  presetPacks?: PresetPackVO[];  // names unique (BR-TSX101-002), 1..8 codes each (BR-TSX101-003)
}

// GET /settings/ts/views
interface UserWorkspaceSettingsDTO {
  defaultGrain: 'M' | 'Q' | 'Y';       // Q default
  defaultHorizonBack: { value: number; unit: 'Q' | 'M' | 'Y' };
  openMode: 'RANGE' | 'YTD' | 'QTD' | 'MTD' | 'CAGR';   // RANGE default
  favoriteMetricIds: string[];
  presetPacks: PresetPackVO[];
}

interface PresetPackVO {
  packId: string;              // Unique ID
  packName: string;            // e.g. "Sinh lời", "Thanh khoản" — unique per user
  metricIds: string[];         // 1..8 KPI codes
  isDefault: boolean;          // Auto-load when TS hub opens
  createdAt: string;           // domain §4
  updatedAt: string;           // domain §4
}
```

> Old SPEC PresetPackVO missing `createdAt`/`updatedAt` — added per domain §4 SoT.

## 8. Empty / Error states

| State | Trigger | Copy VN | Rule |
|---|---|---|---|
| Chưa lưu (no settings) | User chưa có settings | Dùng system default 8Q RANGE | Entity data source defaults |
| Horizon validation | Horizon vượt TSX-102 max | "Dải kỳ vượt quá giới hạn TSX-102" | BR-TSX101-001 |
| Save error | PUT thất bại | "Đã xảy ra lỗi khi lưu." + retry | — |
| Save success | PUT thành công | "Cài đặt đã được lưu" (brief) | WorkspaceSettingsSaved |
| Loading | GET in-flight | "Đang tải cài đặt..." | — |
| Generic error | Load/other error | "Đã xảy ra lỗi" | i18n messages.error |

## 9. State Machine (domain §7 — 8 states)

| State | Description |
|---|---|
| `INITIAL` | Page loaded, settings not yet fetched |
| `LOADING` | GET settings in-flight |
| `LOADED` | Form displayed with current settings |
| `DIRTY` | User changed a field, save available |
| `SAVING` | PUT settings in-flight |
| `SAVED` | Save confirmed, brief success indicator |
| `ERROR` | Save or load error |
| `RESETTING` | Reset to defaults in progress |

```
INITIAL ──enter──→ LOADING ──success──→ LOADED ──field change──→ DIRTY ──Lưu──→ SAVING ──success──→ SAVED ──→ LOADED
                                  (WorkspaceSettingsLoaded)                          (WorkspaceSettingsSaved)      failure│
                                       failure│                                                         →
                                            →                                                       ERROR ──retry──→ LOADING
                                          ERROR
                     LOADED ──Khôi phục mặc định──→ RESETTING ──success──→ LOADED (WorkspaceSettingsReset)
                     DIRTY ──Hủy──→ LOADED (DiscardChanges)
```

## 10. §36A — Domain Traceability (20 items — mirror domain §6.1)

> Canonical traceability = domain/design.md §6.1 Screen Item Traceability (20 items). §36A mirrors — no new rows, no new columns, no invented items.

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title — Cài đặt View & Preset | — | — | Static | — | — |
| 2 | defaultGrainDropdown | SELECT | DefaultGrainVO — grain mặc định | UserWorkspaceSettingsDTO.defaultGrain | UC-TSX101-002 | LOADED | Change → dirty | BC-3 |
| 3 | defaultHorizonBackDropdown | SELECT | DefaultHorizonBackVO — horizon lùi mặc định | UserWorkspaceSettingsDTO.defaultHorizonBack | UC-TSX101-002 | LOADED | Change → dirty | BC-3 |
| 4 | openModeDropdown | SELECT | OpenModeVO — mode mở mặc định | UserWorkspaceSettingsDTO.openMode | UC-TSX101-002 | LOADED | Change → dirty | BC-3 |
| 5 | favoriteMetricsSelector | MULTI-SELECT | FavoriteMetricVO[] — metric yêu thích | UserWorkspaceSettingsDTO.favoriteMetricIds | UC-TSX101-004 | LOADED | Change → dirty | — |
| 6 | favoriteMetricChip | DISPLAY | FavoriteMetricVO — chip metric đã chọn | UserWorkspaceSettingsDTO.favoriteMetricIds | UC-TSX101-004 | LOADED | Click → remove | — |
| 7 | presetPacksGrid | TABLE | PresetPackVO[] — danh sách gói preset | UserWorkspaceSettingsDTO.presetPacks | UC-TSX101-005 | LOADED | — | — |
| 8 | presetPackName | TABLE-COL | PresetPackVO.packName — tên gói | PresetPackVO.packName | UC-TSX101-005 | LOADED | — | — |
| 9 | presetPackMetrics | TABLE-COL | PresetPackVO.metricIds — metrics trong gói | PresetPackVO.metricIds | UC-TSX101-005 | LOADED | — | — |
| 10 | presetPackDefault | TABLE-COL | PresetPackVO.isDefault — default pack | PresetPackVO.isDefault | UC-TSX101-005 | LOADED | Toggle → set default | — |
| 11 | createPresetPackBtn | COMMAND | CreatePresetPack command — tạo gói mới | — | UC-TSX101-005 | LOADED | Click → create pack | — |
| 12 | deletePresetPackBtn | COMMAND | DeletePresetPack command — xóa gói | — | UC-TSX101-005 | LOADED | Click → delete pack | — |
| 13 | saveBtn | COMMAND | SaveWorkspaceSettings command — lưu | — | UC-TSX101-002 | DIRTY | Click → save | — |
| 14 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-TSX101-002 | DIRTY | Click → discard, revert | — |
| 15 | resetBtn | COMMAND | ResetToDefaults command — khôi phục mặc định | — | UC-TSX101-003 | LOADED | Click → reset | — |
| 16 | horizonValidationError | STATUS | ValidationErrorVO — horizon vượt max | — | UC-TSX101-002 | DIRTY | — (warning if exceeds TSX-102) | BC-3 |
| 17 | loadingState | FEEDBACK | Loading skeleton | — | UC-TSX101-001 | LOADING | — | — |
| 18 | savingIndicator | FEEDBACK | Saving feedback | — | UC-TSX101-002 | SAVING | — | — |
| 19 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-TSX101-002 | SAVED | — | — |
| 20 | errorState | FEEDBACK | ErrorMessageVO — lỗi | — | UC-TSX101-002 | ERROR | — + retry | — |

**Total: 20 screen items (mirror domain §6.1). Target: ≥ 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (settings hub menu + TSX-001 Lưu view) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-CMD/Z-FORM-S1/Z-FORM-S2/Z-FB, 20 slots, binding sheet) |
| 4 | §5 Fields bound to domain | PASS | 9 fields → canonical §36A IDs (legacy mapping documented) |
| 5 | §6 Actions mapped to domain | PASS | 6 actions → UC-TSX101-002/003/004/005 + 7 domain events |
| 6 | §7 API + DTOs defined | PASS | GET/PUT /settings/ts/views + UpdateWorkspaceSettingsDTO + UserWorkspaceSettingsDTO + PresetPackVO (aligned domain §4) |
| 7 | §8 Empty/Error states | PASS | 6 states (incl. system default 8Q RANGE fallback) |
| 8 | §9 State machine | PASS | 8 states mirrored from domain §7 (INITIAL/LOADING/LOADED/DIRTY/SAVING/SAVED/ERROR/RESETTING) |
| 9 | §36A traceability ≥10 items | PASS | 20 items mirrored from domain §6.1 |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-3 ×3 + internal policy ×9 + format row |
| 12 | §13 I18N keys match files | PASS | 21 actual keys + defects flagged |
| 13 | §14 Liên kết verified | PASS | Upstream TSX-102 + downstream TSX-001/002 + domain/entity/i18n/HTML mock; broken old links flagged |
| 14 | Pattern consistency | PASS | PATTERN-006 per domain §6.1 header |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | defaultGrainDropdown #2 | BC-3 Time Spine | DefaultGrainVO M/Q/Y — Q quarterly standard reporting default; grain = time spine resolution |
| 2 | defaultHorizonBackDropdown #3 | BC-3 Time Spine | DefaultHorizonBackVO {value, unit} — 12Q/24M/5Y lookback; ≤ SET-TS-02 (TSX-102) maxHistoryMonths/3 (BR-TSX101-001) |
| 3 | openModeDropdown #4 + horizonValidationError #16 | BC-3 Time Spine | OpenModeVO RANGE/YTD/QTD/MTD/CAGR — period-window open modes; CAGR requires grain=Y (BR-TSX101-006); horizon validation vs TSX-102 (BR-TSX101-001/005) |
| 4 | favoriteMetricsSelector #5 + favoriteMetricChip #6 | Internal policy | FavoriteMetricVO[] — user KPI quick-access, max 20 codes (BR-TSX101-004); add/remove/reorder (UC-TSX101-004) |
| 5 | presetPacksGrid #7 + presetPackName #8 + presetPackMetrics #9 | Internal policy | PresetPackVO[] — saved metric groupings; unique names (BR-TSX101-002), 1..8 KPI codes per pack (BR-TSX101-003) |
| 6 | presetPackDefault #10 | Internal policy | isDefault toggle — auto-load pack when TS hub opens |
| 7 | createPresetPackBtn #11 + deletePresetPackBtn #12 | Internal policy | PresetPack lifecycle — PresetPackCreated/PresetPackDeleted events (UC-TSX101-005) |
| 8 | saveBtn #13 + cancelBtn #14 | Internal policy | Save/discard workspace settings — DIRTY→SAVING→SAVED (UC-TSX101-002, WorkspaceSettingsSaved) |
| 9 | resetBtn #15 | Internal policy | Factory defaults reset — WorkspaceSettingsReset (UC-TSX101-003) |
| 10 | headerTitle #1 | — | Page title anchor |
| 11 | loadingState #17 + savingIndicator #18 + savedIndicator #19 + errorState #20 | — | Async feedback states — LOADING/SAVING/SAVED/ERROR |
| 12 | — (format row) | Internal policy | System default fallback 8Q RANGE khi chưa lưu; PresetPackVO createdAt/updatedAt timestamps |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (21 keys per file)

| Key | vi | en |
|---|---|---|
| screenId | TSX-101 | TSX-101 |
| screenName | TSX-101 — Bộ metric yêu thích & dải kỳ mặc định | TSX-101 |
| fields.DefaultGrain | Grain mặc định | Grain mặc định |
| fields.DefaultHorizonBack | Horizon lùi | Horizon lùi |
| fields.OpenMode | Mode mở | Mode mở |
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
1. **en.json screenName untranslated** — "TSX-101" vs vi "TSX-101 — Bộ metric yêu thích & dải kỳ mặc định".
2. **en.json fields ALL Vietnamese** — DefaultGrain "Grain mặc định", DefaultHorizonBack "Horizon lùi", OpenMode "Mode mở" (untranslated in en.json).
3. **Old SPEC §13 table (25 keys TSX101_1..25) does NOT match actual files** — actual files use nested screenId/screenName/fields×3/messages×16 structure (21 keys); old table was invented.
4. **11 dead boilerplate messages** not used by any §36A item: noData, edit, add, export, refresh, search, filter, confirm, success, required, invalid. (save/cancel/delete ARE used by saveBtn/cancelBtn/deletePresetPackBtn.)
5. **Missing keys for actual §36A items**: headerTitle, grain option labels (Tháng/Quý/Năm), horizon option labels (12Q/24M/5Y), openMode option labels (Dải/YTD/QTD/MTD/CAGR), favoriteMetrics label + chip remove, presetPacks grid columns (tên gói/chỉ tiêu/mặc định), createPresetPackBtn, resetBtn, horizon validation error, saving/saved indicators, save error, default fallback copy.
6. **entity/design.md GrainEnum i18n mojibake** — "Thang"/"Quy"/"Nam" should be "Tháng"/"Quý"/"Năm" (pending entity-layer correction).

**Planned keys (31, design SoT tsx_101_* namespace for step-5):** tsx_101_header_title, tsx_101_default_grain, tsx_101_grain_month, tsx_101_grain_quarter, tsx_101_grain_year, tsx_101_default_horizon_back, tsx_101_horizon_12q, tsx_101_horizon_24m, tsx_101_horizon_5y, tsx_101_open_mode, tsx_101_open_mode_range, tsx_101_open_mode_ytd, tsx_101_open_mode_qtd, tsx_101_open_mode_mtd, tsx_101_open_mode_cagr, tsx_101_favorite_metrics, tsx_101_preset_packs, tsx_101_preset_pack_name, tsx_101_preset_pack_metrics, tsx_101_preset_pack_default, tsx_101_create_preset_pack, tsx_101_delete_preset_pack, tsx_101_save, tsx_101_cancel, tsx_101_reset, tsx_101_horizon_validation_error, tsx_101_loading_settings, tsx_101_saving, tsx_101_saved, tsx_101_save_error, tsx_101_default_fallback.

**§13 total: 21 actual keys + 31 planned = 52 keys (canonical namespace: tsx_101_*).**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của TSX-101A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `TSX101_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Settings hub menu**: Phân tích đa kỳ → Cài đặt → View & preset (legacy SET-TS-01 → TSX-101 per domain §1 screen mapping)
- **Upstream**: [TSX-102/a Period Spine & Horizon](../TSX/102/a/SPEC.md) — maxHistoryMonths → horizon validation (domain §9 lineage; BR-TSX101-001/005)
- **Downstream consumers**: [TSX-001/a Workspace Dashboard](../TSX/001/a/SPEC.md) + [TSX-002/a Ma trận chỉ tiêu × kỳ](../TSX/002/a/SPEC.md) — load UserWorkspaceSettings (favorite metrics, default grain/horizon, preset packs) on open (domain §9 lineage)
- **Domain**: [./domain/design.md](./domain/design.md) — Time Series Analytics, Sub-domain User Workspace & View Settings, §6.1 20 items, UC-TSX101-001..005, BR-TSX101-001..006, §10 ALGO-TSX101-001..005
- **Entity**: [./entity/design.md](./entity/design.md) — UserWorkspaceSettings AR + DefaultGrainVO/DefaultHorizonBackVO/OpenModeVO/FavoriteMetricVO/PresetPackVO + GrainEnum/HorizonBackEnum/OpenModeEnum
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **HTML mock**: [./tsx-101.html](./tsx-101.html)
- **ALGO files pending**: domain §10 indexes domain/service/ALGO-TSX101-001..005_*.md — no domain/service/ directory exists — pending step-5
- **UC stale note**: usecase/ contains UC-TSX-005.md + UC-TSX-006.md (stale — TSX-001's UC IDs); canonical UCs for this screen are UC-TSX101-001..005 (defined in domain §8 service signatures) — pending step-2 UC file backfill
- **LINK-PENDING**: old §14 links — parent `09-phan-he-phan-tich-da-ky.md` (does not exist anywhere in .claude) + `../MAIN-TS-02/` (legacy name, replaced by TSX-002/a)
- **Old §11 review notes resolved**: P0 "Form layout §4 invented" → resolved by canonical §4.1–4.6 (PATTERN-006); P1 "UI editor preset (không JSON thô)" → JSON editor dropped, domain §6.1 presetPacksGrid (TABLE) is canonical
