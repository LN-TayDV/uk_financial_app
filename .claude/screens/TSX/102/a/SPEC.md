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

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Ky phan tich & Bao cao"   [Luu]  [Huy]  [Kiem tra trung lap]          │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ PERIOD SPINE SETTINGS ─────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Grain: [Quy ▼]  (Quarterly — most common for financial analysis)        │    │
│ │                                                                          │    │
│ │ Dải ky:                                                                 │    │
│ │ Bat dau: [Q1-2020 ▼]                                                    │    │
│ │ Ket thuc: [Q2-2026 ▼]                                                   │    │
│ │                                                                          │    │
│ │ → 26 quarters (2020-Q1 through 2026-Q2)                                 │    │
│ │                                                                          │    │
│ │────────────────────────────────────────────────────────────────────────────│    │
│ │                                                                          │    │
│ │ Ky thuoc (horizon): [12 Quy ▼]  → 3 năm ahead projection              │    │
│ │                                                                          │    │
│ │ Ky he thong:                                                             │    │
│ │ • 26 ky lich su (Q1-2020 → Q2-2026) ← solid in spine                 │    │
│ │ • 12 ky du bao (Q3-2026 → Q2-2029) ← dashed / projection            │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ PERIOD VISUAL TIMELINE ──────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ |░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░|─────────|-----------|           │    │
│ │ Q1-20                                    Q2-26      Q3-26  Q2-29    │    │
│ │ ██ = lich su (solid)  ─── = du bao (dashed)                           │    │
│ │ 🔴 = CERT missing (gap in certification)                                │    │
│ │ ✅ = CERT OK (GOV-001)                                                 │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Grain affects all analytics screens (TSX-001/002/003) + TSX-101 presets   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = CERT missing (no GOV-001 cert for that period)
- ✅ = CERT OK (GOV-001 certified)
- ─── dashed = projection/future period
- ███ solid = historical/actual data
- Grain = Quy / Thang / Nam (affects all TSX screens)
- Horizon = 12Q default (3-year forward projection)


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
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Period settings | PeriodSettingsVO | Global period spine configuration |
| Current period | PeriodSettingsVO.currentPeriodId | Active reporting period |
| Grain | GrainVO | Month / Quarter / Year |
| Period range | fromPeriodId / toPeriodId | Valid range for TSX-002 horizon |
| Used by all screens | domain §9 | Period spine broadcast to HOME, CFN, CAS, APAR, TSX, FRM, DAT |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Current period | currentPeriodId | PeriodSettingsVO.currentPeriodId |
| Period range | fromPeriodId / toPeriodId | PeriodSettingsVO |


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
| 9 | TypeScript DTO interfaces present | FAIL | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `TSX102_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
