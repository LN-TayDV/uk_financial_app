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
| **Pattern**       | SDL-G — Form with Sections (PATTERN-006) |
| **Bounded Context** | Settings (Supporting — Generic) |
| **Damodaran BC**  | BC-3 (Time Spine)            |

---

## 1. Mục đích (1–2 câu)

Đặt kỳ phân tích hiện tại (tháng/quý) và badge trạng thái dữ liệu. Gắn snapshot mọi màn insight — thay đổi kỳ affect tất cả dashboard và CFO screens.

## 2. User story

> Là **KTT**, tôi muốn **chọn Q2/2026 làm kỳ đang xem**, để **HOME và CFO đồng bộ cùng periodId**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện     | Đến tiếp |
|-----------|------------------|----------|
| SYS-101   | Menu → Kỳ PT     | SYS-105  |
| Header app | Đổi kỳ (P1)    | SYS-105  |
| Deep-link  | `/settings/current-period` | SYS-105  |

---

## 4. Bố cục (SDL-G — Form with Sections)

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

### 4.6 Exceptions & ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Kỳ không tồn tại trên spine | Lưu với periodId ngoài PeriodVO[] | Block + periodNotOnSpineError | BR-SYS105-01, BR-SYS105-04 |
| Broadcast sau lưu | PUT thành công | GlobalPeriodChanged → tất cả màn reload | BR-SYS105-02 |
| annualDeadline bỏ trống | Không nhập date | Cho phép — reminder only | BR-SYS105-05 |

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-SYS105-001 | getCurrentPeriodSettings | — | CurrentPeriodSettings | domain §10 (file pending step-5) |
| ALGO-SYS105-002 | saveCurrentPeriodSettings | CurrentPeriodSettings | CurrentPeriodSettings | domain §10 (file pending step-5) |
| ALGO-SYS105-003 | getAvailablePeriods | — | PeriodVO[] | domain §10 (file pending step-5) |
| ALGO-SYS105-004 | getDataReadiness | periodId | DataReadinessVO | domain §10 (file pending step-5) |
| ALGO-SYS105-005 | broadcastPeriodChange | periodId | void | domain §10 (file pending step-5) |

---

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Validation | DTO Field |
|---|---|---|:--:|---|---|
| `currentPeriodDropdown` | Kỳ đang xem | Dropdown | ✓ | Must exist on period spine (BR-SYS105-01) | `CurrentPeriodSettingsDTO.currentPeriodId` |
| `dataReadinessBadge` | Trạng thái DL | Badge | | readonly — từ DAT-001 (BR-SYS105-03) | `DataReadinessDTO.status` |
| `annualDeadlineInput` | Hạn nộp BCTC năm | Date | | Optional — reminder only (BR-SYS105-05) | `CurrentPeriodSettingsDTO.annualDeadline` |

### 5.1 DataStatus enum (domain §4)

| Value | Label VN | Badge color | Notes |
|---|---|---|---|
| `READY` | Có BCTC | green | BCTC available for period |
| `INCOMPLETE` | Thiếu | amber | BCTC incomplete |
| `STALE` | Lỗi thời | red | Data stale |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|---|---|---|---|---|
| **Lưu** | Cập nhật kỳ global + broadcast đến tất cả màn | KTT, QTV | UC-SYS105-002 + UC-SYS105-005 | `CurrentPeriodSaved`, `GlobalPeriodChanged` |
| **Hủy** | Discard | KTT | — | — |
| *(auto)* | Load settings + data readiness | KTT, CFO | UC-SYS105-001, UC-SYS105-004 | `CurrentPeriodLoaded`, `DataReadinessLoaded` |

> **BR-SYS105-02:** Period change → broadcast đến tất cả màn hình (HOME, CFO-*, FORM, CF, APAR, DATA) — reload data cho periodId mới.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO |
|---|---|---|
| GET | `/settings/sys/current-period` | `CurrentPeriodSettingsDTO` |
| PUT | `/settings/sys/current-period` | `UpdateCurrentPeriodSettingsDTO` → DTO |
| GET | `/data/readiness/summary?periodId=` | `DataReadinessDTO` (readonly badge) |
| GET | `/data/periods` | `PeriodDTO[]` (spine) |

### 7.1 Result DTO — `CurrentPeriodSettingsDTO` (CurrentPeriodSettingsVO, domain §4)

```typescript
interface CurrentPeriodSettingsDTO {
    configId: string;          // AR identity (domain §5)
    currentPeriodId: string;   // e.g., "2026-Q2" — must exist on DAT spine (BR-SYS105-01)
    currentPeriodLabel: string; // e.g., "Q2/2026"
    annualDeadline?: string;   // ISO date — optional reminder (BR-SYS105-05)
    updatedAt: string;
    updatedBy: string;
}
```

### 7.2 Result DTO — `DataReadinessDTO` (DataReadinessVO, domain §4)

```typescript
interface DataReadinessDTO {
    periodId: string;
    status: DataStatus;       // 'READY' | 'INCOMPLETE' | 'STALE'
    lastUpdated: string;
    completenessPercent?: number;
}
```

### 7.3 Result DTO — `PeriodDTO` (PeriodVO, domain §4)

```typescript
interface PeriodDTO {
    id: string;              // "2026-Q2"
    label: string;          // "Q2/2026"
    year: number;
    quarter?: number;       // 1–4 for quarterly
    month?: number;          // 1–12 for monthly
    type: 'MONTHLY' | 'QUARTERLY';
}
```

### 7.4 Request DTO — `UpdateCurrentPeriodSettingsDTO`

```typescript
interface UpdateCurrentPeriodSettingsDTO {
    currentPeriodId: string;   // phải tồn tại trong PeriodVO[] (BR-SYS105-01)
    annualDeadline?: string;   // ISO date — optional (BR-SYS105-05)
}
```

## 8. Empty / Error

| State | Copy VN | Domain Meaning |
|---|---|---|
| Kỳ chưa có trên spine (BR-SYS105-04) | *"Kỳ chưa được khởi tạo — nạp DATA hoặc mở SET-TS-02"* | Period không tồn tại trên DAT spine |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Save hoặc load thất bại |
| Loading | "Đang tải..." | GET settings + readiness in-flight |
| Saved + broadcast | "Đã lưu kỳ phân tích — đã đồng bộ đến tất cả màn hình" | PUT thành công + GlobalPeriodChanged sent |

## 9. State Machine

> Canonical — mirror `domain/design.md` §7 Domain State (7 states).

```
INITIAL → LOADING → LOADED ⇄ DIRTY → SAVING → SAVED (broadcast sent)
                        ↓                ↓
                      ERROR ← ──────────┘ (retry → LOADING)
```

| State | Description |
|---|---|
| `INITIAL` | Page loaded, settings not yet fetched |
| `LOADING` | GET settings + data readiness in-flight |
| `LOADED` | Form displayed with current period + badge |
| `DIRTY` | User changed selection, save available |
| `SAVING` | PUT settings in-flight |
| `SAVED` | Save confirmed + broadcast sent |
| `ERROR` | Save or load error |

---

## 10. §36A Screen Items

> Canonical mirror of `domain/design.md` §6.1 (18 items).

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Kỳ phân tích & Báo cáo | — | — | Static | — | — |
| 2 | currentPeriodDropdown | SELECT | PeriodVO — kỳ đang xem | CurrentPeriodSettingsDTO.currentPeriodId | UC-SYS105-002 | LOADED | Change → dirty | BC-3 |
| 3 | currentPeriodLabel | DISPLAY | PeriodVO.label — label kỳ hiện tại | CurrentPeriodSettingsDTO.currentPeriodLabel | UC-SYS105-002 | LOADED | — | BC-3 |
| 4 | periodOption | DISPLAY | PeriodVO — option trong dropdown | PeriodVO[] | UC-SYS105-003 | LOADED | — | BC-3 |
| 5 | dataReadinessBadge | BADGE | DataReadinessVO — trạng thái DL | DataReadinessDTO.status | UC-SYS105-004 | LOADED | — | — |
| 6 | dataReadinessReady | STATUS | DataStatus.READY — Có BCTC | DataReadinessDTO.status='READY' | UC-SYS105-004 | LOADED | — (green badge) | — |
| 7 | dataReadinessIncomplete | STATUS | DataStatus.INCOMPLETE — Thiếu | DataReadinessDTO.status='INCOMPLETE' | UC-SYS105-004 | LOADED | — (amber badge) | — |
| 8 | dataReadinessStale | STATUS | DataStatus.STALE — Stale | DataReadinessDTO.status='STALE' | UC-SYS105-004 | LOADED | — (red badge) | — |
| 9 | completenessPercent | DISPLAY | DataReadinessVO — % hoàn thiện | DataReadinessDTO.completenessPercent | UC-SYS105-004 | LOADED | — | — |
| 10 | annualDeadlineInput | INPUT | AnnualDeadlineVO — hạn nộp BCTC năm | CurrentPeriodSettingsDTO.annualDeadline | UC-SYS105-002 | LOADED | Change → dirty | — |
| 11 | annualDeadlineLabel | DISPLAY | AnnualDeadlineVO — nhãn hạn nộp | — | UC-SYS105-002 | LOADED | — | — |
| 12 | periodNotOnSpineError | STATUS | ValidationErrorVO — kỳ không tồn tại | — | UC-SYS105-002 | LOADED | — (shown if period not on spine) | BC-3 |
| 13 | saveBtn | COMMAND | SaveCurrentPeriodSettings command — lưu | — | UC-SYS105-002 | DIRTY | Click → save + broadcast | BC-3 |
| 14 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SYS105-002 | DIRTY | Click → discard | — |
| 15 | loadingState | FEEDBACK | Loading skeleton | — | UC-SYS105-001 | LOADING | — | — |
| 16 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-SYS105-002 | SAVED | — | — |
| 17 | broadcastIndicator | FEEDBACK | BroadcastConfirmationVO — đã gửi đến tất cả màn | — | UC-SYS105-002 | SAVED | — | BC-3 |
| 18 | errorState | FEEDBACK | ErrorMessageVO — lỗi | — | UC-SYS105-002 | ERROR | — + retry | — |

**Total: 18 screen items. Target: >= 10. Status: PASS.**

---

## 11. §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích (1–2 câu) | PASS | §1: kỳ phân tích hiện tại + badge trạng thái + global broadcast |
| 2 | §2 User story (Actor + hành động + giá trị) | PASS | §2: KTT + chọn Q2/2026 + HOME/CFO đồng bộ periodId |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 menu + header app + `/settings/current-period` |
| 4 | §4 SDL pattern + zones + wireframe + slot/binding sheet | PASS | §4.1–4.6 SDL-G canonical |
| 5 | §5 Trường & control (DTO mapping + enum) | PASS | §5: 3 fields, BR-SYS105-01/03/05 + §5.1 DataStatus enum |
| 6 | §6 Hành động (Use Case IDs) | PASS | §6: UC-SYS105-001..005 + domain events |
| 7 | §7 API + DTO definitions | PASS | §7.1–7.4: CurrentPeriodSettingsDTO, DataReadinessDTO, PeriodDTO, UpdateCurrentPeriodSettingsDTO |
| 8 | §8 Empty / Error states | PASS | §8: 4 states (period not on spine BR-SYS105-04, error, loading, saved+broadcast) |
| 9 | §9 State Machine (canonical domain §7) | PASS | §9: 7 states INITIAL→…→SAVED(broadcast)/ERROR |
| 10 | §10 §36A traceability (mirror domain §6.1) | PASS | §10: 18 items, all DTO/UC/state filled |
| 11 | §11 §36B Canonical Checklist | PASS | This section (14 rows) |
| 12 | §12 §36D Damodaran BC Mapping (≥5 rows, real §36A items) | PASS | §12: 7 rows (BC-3 ×4 + internal policy ×3) |
| 13 | §13 I18N keys (≥15, vi/en parity) | PASS | §13: 20 actual keys side-by-side; defects + planned keys flagged |
| 14 | §14 Liên kết (parent/siblings/entity/upstream/downstream) | PASS | §14: parent SYS-101 + 5 siblings + entity + TSX-102/DAT-001 upstream + HOM-001/GOV-001 downstream |

**Checklist: 14 PASS / 0 FAIL**

---

## 12. §36D Damodaran BC Mapping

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

## 13. I18N Keys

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

## 14. Liên kết

- **Parent:** [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings:** [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền · [SYS-106](../106/a/SPEC.md) — Locale Settings · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §6.1 items, §7 states, §8 service, §9 Data Lineage, §10 ALGO index) · [./entity/design.md](./entity/design.md)
- **Upstream:** [TSX-102](../../TSX/102/a/SPEC.md) — Period spine & horizon hệ thống (nguồn PeriodVO[] cho dropdown; domain gọi là "SET-TS-02") · [DAT-001](../../DAT/001/a/SPEC.md) — Trung tâm & Ma trận sẵn sàng dữ liệu (nguồn DataReadiness readonly badge)
- **Downstream:** [HOM-001](../../HOM/001/a/SPEC.md) — Trung tâm Ra quyết định Tài chính (dashboard consumer của currentPeriodId) · [GOV-001](../../GOV/001/a/SPEC.md) — Chốt kỳ báo cáo (period certification consumer) · CFO-*, FORM, CF, APAR, DATA — tất cả consume currentPeriodId qua GlobalPeriodChanged broadcast (domain §9)
- **Use cases:** `domain/usecase/` chứa UC-SYS-008 (ViewCurrentPeriodSettings) + UC-SYS-009 (UpdateCurrentPeriodSettings) — **stale scope**: mô tả dưới BC "Data Governance — Period Configuration" và bao gồm fiscal year start month (thuộc SYS-101 Doanh nghiệp & chế độ BCTC); canonical cho màn này là UC-SYS105-001..005 theo domain §8.
- **ALGO index:** domain §10 liệt kê ALGO-SYS105-001..005 — **note:** `domain/service/` hiện chứa ALGO-001_get-api-keys.md + ALGO-002_create-api-key.md (API key management — không phải period settings); ALGO files cho SYS-105 pending step-5.
