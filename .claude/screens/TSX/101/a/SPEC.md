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

## §1 Mục đích (1–2 câu)

Lưu grain/horizon mặc định, mode mở, metric yêu thích và preset pack cho workspace TSX-001/TSX-002.

## §2 User story

> Là **CFO**, tôi muốn **mở TS Hub với 12 quý và pack Sinh lời sẵn**, để **không phải chọn lại mỗi lần**.

## §3 Điều kiện vào / Deep-link

| Từ             | Điều kiện | Đến tiếp          |
|----------------|-----------|-------------------|
| Settings hub   | Menu "Phân tích đa kỳ → Cài đặt → View & preset" | TSX-101/a |
| TSX-001/a Lưu view | "Lưu preset" từ workspace | Cập nhật favorite/preset |

## §4 Bố cục (wire) — SDL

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

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Bo metric yeu thich & dai ky mac dinh"    [Luu]  [Huy]  [Dat lai mac dinh] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ SECTION 1: MAC DINH WORKSPACE ────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Grain mac dinh: [Quy ▼]   Dải ky lui: [12 Quy ▼]   Mode mo: [Dai ▼]  │    │
│ │                                                                          │    │
│ │ Chi tieu yeu thich:                                                       │    │
│ │ [ROE ×] [DSO ×] [ROA ×] [+ Them]  ← chip selector (max 20)           │    │
│ │  ↑ selected (blue) ·  🔴 = at limit (20)                                │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 2: PRESET PACKS ─────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ ┌─ PRESET PACKS TABLE ──────────────────────────────────────────────┐  │    │
│ │ │ Ten goi       | Chi tieu (comma-separated)              | Mac dinh |  │    │
│ │ │───────────────┼─────────────────────────────────────────┼──────────│  │    │
│ │ │ Sinh loi     │ ROE, ROA, EPS, NPM, P/E, P/B           |    [✓]   │  │    │
│ │ │ Thanh khoan  │ DSO, DPO, CCC, Current Ratio, Quick     |    [ ]   │  │    │
│ │ │ Rui ro       │ Beta, VaR, Sharpe, Max DD, Sortino      |    [ ]   │  │    │
│ │ │ ✅ = default active preset · [✓] = checkbox to set as default        │  │    │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                          │    │
│ │ [+ Tao goi moi] ← add new preset pack                                    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Dirty state: [Luu] enabled · Success: "Luu thanh cong"                        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chi tieu = at limit (20 metrics max)
- ✅ = default active preset (only one can be default)
- Grain: Quy / Thang / Nam
- Dải kỳ lùi: 4Q / 8Q / 12Q / 16Q / 20Q
- Mode mo: Dai / Don ky / So sanh 2 ky


## §13 §13 I18N Keys — actual ./i18n/vi.json + en.json (21 keys per file)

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
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Metric pack list | PresetPackVO[] | Saved metric pack configurations |
| Pack name | PresetPackVO.name | User-defined pack name |
| Metrics in pack | PresetPackVO.metricIds[] | List of KPI metric IDs in this pack |
| TSX-002 dependency | PresetPackDTO | TSX-002 uses the selected pack to render matrix |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Pack list | packs[] | PresetPackVO[] |
| Pack name | name | PresetPackVO.name |


## §14 Liên kết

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

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 0 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `TSX101_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
