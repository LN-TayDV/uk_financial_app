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

### 4.7 ALGO Mapping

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

### 4.7 ALGO Mapping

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
