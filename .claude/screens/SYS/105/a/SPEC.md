# SYS-105 — Kỳ phân tích & báo cáo

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Kỳ phân tích       |
| **Priority MVP**  | P0                           |
| **Độ chín**     | A                            |
| **Screen Type**   | S3 — Settings Form           |
| **Pattern**       | FB-15 Configuration Workspace (SDL-G — Form with Sections / PATTERN-006) |
| **Bounded Context** | Settings (Supporting — Generic) |
| **Damodaran BC**  | BC-3 (Time Spine)            |

---

## §1 Mục đích (1–2 câu)

Đặt kỳ phân tích hiện tại (tháng/quý) và badge trạng thái dữ liệu. Gắn snapshot mọi màn insight — thay đổi kỳ affect tất cả dashboard và CFO screens.

## §2 User story

> Là **KTT**, tôi muốn **chọn Q2/2026 làm kỳ đang xem**, để **HOME và CFO đồng bộ cùng periodId**.

## §3 Điều kiện vào / Deep-link

| Từ        | Điều kiện     | Đến tiếp |
|-----------|------------------|----------|
| SYS-101   | Menu → Kỳ PT     | SYS-105  |
| Header app | Đổi kỳ (P1)    | SYS-105  |
| Deep-link  | `/settings/current-period` | SYS-105  |

---

## §4 Bố cục (SDL-G — Form with Sections)

### 4.1 Pattern Decision

| Decision | Value | Rationale |
|---|---|---|
| Pattern | SDL-G — Form with Sections (PATTERN-006) | Singleton global settings form, 1 AR (CurrentPeriodSettings), 2 inputs + 1 readonly badge — domain §1 "Transaction Script (form save + global broadcast)" |
| Sections | 1 section (Kỳ & trạng thái) | Form chỉ có dropdown kỳ + date reminder + badge readonly |
| Density | D2 (Settings) | domain §6.1 header |
| Anchor | periodForm | domain §6.1 header |

### 4.2 Zone Allocation

| Zone | Content | Slot |
|---|---|---|
| Z-CMD | Save / Cancel | saveBtn, cancelBtn |
| Z-WORK | Form section: kỳ dropdown (options từ DAT period spine) + hạn nộp BCTC năm (optional date) + data readiness badge (readonly) | currentPeriodDropdown, currentPeriodLabel, periodOption, annualDeadlineInput, annualDeadlineLabel, dataReadinessBadge, dataReadinessReady, dataReadinessIncomplete, dataReadinessStale, completenessPercent |
| Z-FB | period-not-on-spine error, loading skeleton, saved + broadcast indicators, error + retry | periodNotOnSpineError, loadingState, savedIndicator, broadcastIndicator, errorState |

### 4.3 ASCII Wireframe

```
┌─ Kỳ phân tích & báo cáo ────────────────────────────────────────────────┐
│  Kỳ đang xem *: [2026-Q2 ▼]   Trạng thái: [Có BCTC ✓] (readonly)      │
│                                 (badge: Có BCTC/Thiếu/Lỗi thời)         │
│                                 % hoàn thiện: 100%                       │
│  Hạn nộp BCTC năm (nhắc lịch, tuỳ chọn): [__/__/____]                   │
│                                                                          │
│  (lỗi — BR-SYS105-04): ⚠ Kỳ chưa được khởi tạo — nạp DATA hoặc mở     │
│                          SET-TS-02 (TSX-102)                             │
│                                                     [Lưu] [Hủy]          │
│  ✓ Đã lưu kỳ phân tích — đã đồng bộ đến tất cả màn hình (SAVED)         │
│  ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                                    │
└──────────────────────────────────────────────────────────────────────────┘
```


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Period selector | CurrentPeriodSettingsVO.currentPeriodId | Global period; options from DAT period spine (TSX-102) |
| Data readiness badge | DataReadinessVO.status | READY / INCOMPLETE / STALE per domain §4 |
| Annual deadline | CurrentPeriodSettingsVO.annualDeadline | Optional year-end cutoff date |
| Broadcast indicator | GlobalPeriodChanged event | Change broadcasts to all screens (HOME, CFO-*, FORM, CF, APAR, DATA) |
| Period not on spine error | BR-SYS105 | Error if selected period is not on DAT period spine |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Period selector | currentPeriodId | CurrentPeriodSettingsVO.currentPeriodId |
| Readiness badge | dataReadiness.status | DataReadinessVO.status |
| Annual deadline | annualDeadline | CurrentPeriodSettingsVO.annualDeadline |

### 4.4 Slot Sheet

| Slot | Zone | Type | §36A # |
|---|---|---|---|
| headerTitle | Z-TITLE | DISPLAY | #1 |
| currentPeriodDropdown | Z-WORK | SELECT | #2 |
| currentPeriodLabel | Z-WORK | DISPLAY | #3 |
| periodOption | Z-WORK | DISPLAY | #4 |
| dataReadinessBadge | Z-WORK | BADGE | #5 |
| dataReadinessReady | Z-WORK | STATUS | #6 |
| dataReadinessIncomplete | Z-WORK | STATUS | #7 |
| dataReadinessStale | Z-WORK | STATUS | #8 |
| completenessPercent | Z-WORK | DISPLAY | #9 |
| annualDeadlineInput | Z-WORK | INPUT | #10 |
| annualDeadlineLabel | Z-WORK | DISPLAY | #11 |
| periodNotOnSpineError | Z-FB | STATUS | #12 |
| saveBtn | Z-CMD | COMMAND | #13 |
| cancelBtn | Z-CMD | COMMAND | #14 |
| loadingState | Z-FB | FEEDBACK | #15 |
| savedIndicator | Z-FB | FEEDBACK | #16 |
| broadcastIndicator | Z-FB | FEEDBACK | #17 |
| errorState | Z-FB | FEEDBACK | #18 |

### 4.5 Binding Sheet

| Slot | Bind | Source | API |
|---|---|---|---|
| currentPeriodDropdown | `CurrentPeriodSettingsDTO.currentPeriodId` | CurrentPeriodSettings (AR) | GET/PUT `/settings/sys/current-period` |
| periodOption | `PeriodVO[]` (id, label, year, quarter/month, type) | DAT period spine (TSX-102) | GET `/data/periods` |
| dataReadinessBadge | `DataReadinessDTO.status + completenessPercent` | DataReadinessVO | GET `/data/readiness/summary?periodId=` |
| annualDeadlineInput | `CurrentPeriodSettingsDTO.annualDeadline` (ISO date, optional) | AnnualDeadlineVO | GET/PUT `/settings/sys/current-period` |
| saveBtn | `UpdateCurrentPeriodSettingsDTO { currentPeriodId, annualDeadline? }` | — | PUT `/settings/sys/current-period` → broadcast GlobalPeriodChanged |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Damodaran BC | §36A Item | Regulation / Source | Notes |
|---|---|---|---|
| BC-3 (Time Spine) | #2 `currentPeriodDropdown`, #3 `currentPeriodLabel`, #4 `periodOption` | Damodaran — Time Spine (period selection drives all time-series) | currentPeriodId chọn kỳ trên DAT period spine (TSX-102) |
| BC-3 (Time Spine) | #13 `saveBtn` | Damodaran — Time Spine | Lưu kỳ global → GlobalPeriodChanged broadcast (BR-SYS105-02) |
| BC-3 (Time Spine) | #12 `periodNotOnSpineError` | Damodaran — Time Spine | Validation: periodId phải tồn tại trên spine (BR-SYS105-01) |
| Internal policy | #5 `dataReadinessBadge`, #6/#7/#8 states, #9 `completenessPercent` | BR-SYS105-03 | Data readiness badge READY (green) / INCOMPLETE (amber) / STALE (red) — readonly từ DAT-001 |
| Internal policy | #10 `annualDeadlineInput` | BR-SYS105-05 | annualDeadline optional — reminder only, no enforcement |
| Internal policy | #17 `broadcastIndicator` | BR-SYS105-02 | Broadcast confirmation — tất cả màn reload data cho periodId mới |
| Regulation (pending verification) | #10 `annualDeadlineInput` | TT 99/2025/TT-BTC (Điều 3, 15) — **citation precision flagged** | SPEC cũ viện "Điều 3, 15: Chu kỳ báo cáo tài chính năm và thời hạn nộp" + "TT 200/2014/TT-BTC Điều 3: Chu kỳ báo cáo" — TT 200/2014/TT-BTC là Thông tư hệ thống tài khoản kế toán (không phải chu kỳ báo cáo) → misattribution; điều khoản cụ thể của TT 99/2025 chưa xác minh → pending step-5 verification |




---

## §13 I18N Keys

```json
"SYS105_1": "title"
```


### 13.1 Actual keys — `./i18n/vi.json` + `./i18n/en.json` (20 keys, vi/en parity OK)

| Key | vi | en |
|---|---|---|
| screenId | SYS-105 | SYS-105 |
| screenName | SYS-105 — Kỳ phân tích & báo cáo | SYS-105 ⚠ |
| fields.KyHienTai | Kỳ đang xem | Kỳ đang xem ⚠ |
| fields.TrangThaiDuLieuKy | Trạng thái DL | Trạng thái DL ⚠ |
| fields.HanNopBCTCNam | Nhắc lịch nộp | Nhắc lịch nộp ⚠ |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| messages.noData | Không có dữ liệu | No data |
| messages.save | Lưu | Save |
| messages.cancel | Hủy | Cancel |
| messages.delete | Xóa | Delete ⚠ |
| messages.edit | Sửa | Edit ⚠ |
| messages.add | Thêm | Add ⚠ |
| messages.export | Xuất Excel | Export Excel ⚠ |
| messages.refresh | Làm mới | Refresh ⚠ |
| messages.search | Tìm kiếm | Search ⚠ |
| messages.filter | Lọc | Filter ⚠ |
| messages.confirm | Xác nhận | Confirm ⚠ |
| messages.success | Thành công | Success ⚠ |
| messages.required | Bắt buộc | Required ⚠ |
| messages.invalid | Không hợp lệ | Invalid ⚠ |

*(20 keys — count ≥ 15 PASS. ⚠ = defect, see 13.2.)*

### 13.2 Defects flagged (for step-5 i18n generation)

| # | Defect | Impact |
|---|---|---|
| 1 | `en.screenName` = "SYS-105" — untranslated | English UI shows raw screen code |
| 2 | `en.fields.*` values are Vietnamese ("Kỳ đang xem", "Trạng thái DL", "Nhắc lịch nộp") | vi/en parity broken semantically |
| 3 | Field keys là legacy codes (KyHienTai, TrangThaiDuLieuKy, HanNopBCTCNam) — không khớp canonical §36A screen-item IDs (currentPeriodDropdown, dataReadinessBadge, annualDeadlineInput); domain §6.3 không có I18N table cho màn này | I18N key ↔ screen item traceability broken |
| 4 | Thiếu keys cho: period option labels (Q2/2026...), DataStatus labels (Có BCTC/Thiếu/Lỗi thời), completeness % label, `broadcastIndicator` (#17), `savedIndicator` (#16), `errorState` retry (#18), `periodNotOnSpineError` (#12) | 10/18 §36A items không có i18n coverage |
| 5 | 10/15 `messages.*` là boilerplate chung (delete/edit/add/export/refresh/search/filter/confirm/required/invalid) không dùng trên màn form này | Dead keys — màn chỉ cần save/cancel/loading/error/noData |

### 13.3 Planned keys (design SoT — generate in step-5, follow actual file structure)

| Key | vi | en |
|---|---|---|
| screenName | SYS-105 — Kỳ phân tích & báo cáo | SYS-105 — Analysis & Reporting Period |
| fields.currentPeriodDropdown | Kỳ đang xem | Current period |
| fields.dataReadinessBadge | Trạng thái dữ liệu | Data status |
| fields.annualDeadlineInput | Hạn nộp BCTC năm | Annual BCTC deadline |
| status.ready | Có BCTC | BCTC available |
| status.incomplete | Thiếu | Incomplete |
| status.stale | Lỗi thời | Stale |
| messages.completeness | % hoàn thiện | Completeness |
| messages.broadcast | Đã đồng bộ đến tất cả màn hình | Synced to all screens |
| messages.saved | Đã lưu kỳ phân tích | Analysis period saved |
| messages.errorRetry | Đã xảy ra lỗi khi lưu. [Thử lại] | Error saving. [Retry] |
| messages.periodNotOnSpine | Kỳ chưa được khởi tạo — nạp Dữ liệu hoặc mở SET-TS-02 | Period not initialized — load data or open period spine settings |

*(giữ nguyên: screenId, messages.loading/error/noData/save/cancel — 12 planned + 5 kept = 17 keys, thay thế 10 dead boilerplate keys)*

---

## §14 Liên kết

- **Parent:** [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings:** [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền · [SYS-106](../106/a/SPEC.md) — Locale Settings · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §6.1 items, §7 states, §8 service, §9 Data Lineage, §10 ALGO index) · [./entity/design.md](./entity/design.md)
- **Upstream:** [TSX-102](../../TSX/102/a/SPEC.md) — Period spine & horizon hệ thống (nguồn PeriodVO[] cho dropdown; domain gọi là "SET-TS-02") · [DAT-001](../../DAT/001/a/SPEC.md) — Trung tâm & Ma trận sẵn sàng dữ liệu (nguồn DataReadiness readonly badge)
- **Downstream:** [HOM-001](../../HOM/001/a/SPEC.md) — Trung tâm Ra quyết định Tài chính (dashboard consumer của currentPeriodId) · [GOV-001](../../GOV/001/a/SPEC.md) — Chốt kỳ báo cáo (period certification consumer) · CFO-*, FORM, CF, APAR, DATA — tất cả consume currentPeriodId qua GlobalPeriodChanged broadcast (domain §9)
- **Use cases:** `domain/usecase/` chứa UC-SYS-008 (ViewCurrentPeriodSettings) + UC-SYS-009 (UpdateCurrentPeriodSettings) — **stale scope**: mô tả dưới BC "Data Governance — Period Configuration" và bao gồm fiscal year start month (thuộc SYS-101 Doanh nghiệp & chế độ BCTC); canonical cho màn này là UC-SYS105-001..005 theo domain §8.
- **ALGO index:** domain §10 liệt kê ALGO-SYS105-001..005 — **note:** `domain/service/` hiện chứa ALGO-001_get-api-keys.md + ALGO-002_create-api-key.md (API key management — không phải period settings); ALGO files cho SYS-105 pending step-5.

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 2 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `SYS105_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
